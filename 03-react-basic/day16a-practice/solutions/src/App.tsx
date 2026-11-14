// React 실습(Day 16a) 기본 과제 + 도전 과제 정답
// 따라 치기(정렬·가격 범위·담기)에 빼기·비우기·요약 문구(기본)와 장바구니 패널·무료 배송 안내(도전)를 더했어요.
import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard.tsx';
import CartPanel from './components/CartPanel.tsx';
import { formatPrice } from './utils.ts';
import type { Category, Product } from './types.ts';
import './practice.css';

type CategoryFilter = '전체' | Category;

// 장바구니 항목 하나의 모양 — "몇 번 상품(id)을 몇 개(quantity)"
export type CartItem = {
  id: number;
  quantity: number;
};

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  if (!response.ok) {
    throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
  }
  const data: Product[] = await response.json();
  return data;
}

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [maxPrice, setMaxPrice] = useState(100000);
  // 담은 상품 = { id, quantity } 배열. 카드·머리 영역·장바구니 패널이 함께 쓰니 공통 부모 App 에.
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const data = await fetchProducts();
        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err); // err 는 unknown — Error 인지 확인한 뒤 message
        console.error(message);
        if (!ignore) {
          setError('상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    document.title = searchText === '' ? 'MY SHOP' : `"${searchText}" 검색 중 — MY SHOP`;
  }, [searchText]);

  function handleToggleLike(id: number) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product
      )
    );
  }

  function handleAddToCart(id: number) {
    const found = cart.find((item) => item.id === id);
    if (found) {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { id, quantity: 1 }]);
    }
  }

  // TODO 1. 빼기 — 1개 남았으면 아예 빼고(filter), 아니면 quantity 만 1 줄인 새 객체(map)
  function handleRemoveFromCart(id: number) {
    const found = cart.find((item) => item.id === id);
    if (!found) {
      return; // 담지 않은 상품이면 할 일이 없어요
    }
    if (found.quantity === 1) {
      setCart(cart.filter((item) => item.id !== id));
    } else {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item)));
    }
  }

  // TODO 4. 비우기 — 빈 배열로 바꾸면 끝
  function handleClearCart() {
    setCart([]);
  }

  function getQuantity(id: number) {
    const cartItem = cart.find((item) => item.id === id);
    return cartItem ? cartItem.quantity : 0;
  }

  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    const matchPrice = product.price <= maxPrice;
    return matchCategory && matchSearch && matchPrice;
  });

  let sortedProducts = visibleProducts;
  if (sortOrder === 'low') {
    sortedProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    sortedProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  let cartCount = 0;
  let cartTotal = 0;
  for (const item of cart) {
    const product = products.find((p) => p.id === item.id);
    cartCount += item.quantity;
    if (product) {
      cartTotal += product.price * item.quantity;
    }
  }

  // TODO 5. 문구가 두 갈래 — 비었을 때와 담았을 때
  let cartText = `🛒 ${cartCount}개 · ${formatPrice(cartTotal)}`;
  if (cartCount === 0) {
    cartText = '🛒 비어 있어요';
  }

  let countText = `${visibleProducts.length}개 상품`;
  if (isLoading) {
    countText = '불러오는 중...';
  } else if (error !== '') {
    countText = error;
  }

  const showEmpty = !isLoading && error === '' && visibleProducts.length === 0;

  const firstLiked: Product | null = products.find((product) => product.liked) ?? null;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <div className="cart-box">
          <p className="cart-summary">{cartText}</p>
          {/* TODO 4. 담은 게 없으면 누를 수 없게 disabled */}
          <button
            className="clear-btn"
            type="button"
            disabled={cartCount === 0}
            onClick={handleClearCart}
          >
            비우기
          </button>
        </div>
        <input
          className="search"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </header>

      <nav className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <div className="options">
        <select
          className="sort-select"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">기본 순</option>
          <option value="low">낮은 가격 순</option>
          <option value="high">높은 가격 순</option>
        </select>

        <label className="price-range">
          최대 {formatPrice(maxPrice)}
          <input
            type="range"
            min="20000"
            max="100000"
            step="10000"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
          />
        </label>
      </div>

      {/* 도전 과제: 장바구니 패널 — 담은 게 있을 때만 */}
      {cartCount > 0 && <CartPanel cart={cart} products={products} total={cartTotal} />}

      <p className="result-count">{countText}</p>
      <p className="result-count">♥ 처음 좋아요한 상품: {firstLiked?.name ?? '아직 없어요'}</p>

      <ul className="product-list">
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={getQuantity(product.id)}
            onToggleLike={handleToggleLike}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
          />
        ))}
      </ul>

      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default App;
