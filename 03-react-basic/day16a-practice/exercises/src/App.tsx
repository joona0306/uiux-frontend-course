// React 실습(Day 16a) 기본 과제 — 따라 치기(Step 1~8)를 마친 상태에서 시작해요.
// TODO 주석은 지우지 말고, 그 아래 빈 줄에 코드를 쳐요. 번호 순서대로 하세요.
import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard.tsx';
import { formatPrice } from './utils.ts';
import type { Category, Product } from './types.ts';
import './practice.css';

type CategoryFilter = '전체' | Category;

// 장바구니 항목 하나의 모양 — "몇 번 상품(id)을 몇 개(quantity)"
type CartItem = {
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
  // 담은 상품 = { id, quantity } 객체들의 배열. 카드(담기)와 머리 영역(요약)이 함께 쓰니 App 에 둬요.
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

  // 이미 담긴 상품이면 quantity 만 1 올린 새 객체(map), 처음이면 맨 끝에 새로 추가([...])
  function handleAddToCart(id: number) {
    const found = cart.find((item) => item.id === id);
    if (found) {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { id, quantity: 1 }]);
    }
  }

  // TODO 1. 빼기 함수 handleRemoveFromCart(id: number) 를 만드세요.
  //   - cart 에서 그 id 를 찾고(find), 없으면 return
  //   - quantity 가 1 이면 그 상품을 아예 빼기 (filter)
  //   - 아니면 quantity 만 1 줄인 새 객체로 (map) — handleAddToCart 와 거꾸로예요


  // TODO 4-1. 비우기 함수 handleClearCart() 를 만드세요. (cart 를 빈 배열로)


  // 이 상품을 몇 개 담았는지 — 없으면 0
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

  // sort 는 원래 배열을 바꿔 버려요. [...] 로 복사한 다음 정렬해요.
  let sortedProducts = visibleProducts;
  if (sortOrder === 'low') {
    sortedProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    sortedProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  // 담은 개수와 금액은 cart 로 계산할 수 있으니 state 로 만들지 않아요.
  let cartCount = 0;
  let cartTotal = 0;
  for (const item of cart) {
    const product = products.find((p) => p.id === item.id);
    cartCount += item.quantity;
    if (product) {
      cartTotal += product.price * item.quantity;
    }
  }

  // TODO 5. 장바구니 문구 cartText 를 만드세요. (let + if, Day 16 countText 와 같은 방법)
  //   - 담은 게 없으면(cartCount 가 0): '🛒 비어 있어요'
  //   - 있으면: `🛒 ${cartCount}개 · ${formatPrice(cartTotal)}`
  //   그다음 아래 <p className="cart-summary"> 안을 {cartText} 하나로 바꾸세요.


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
        {/* TODO 4-2. 아래 <p> 를 <div className="cart-box"> 로 감싸고, <p> 바로 아래에 비우기 버튼을 넣으세요.
            <button className="clear-btn" type="button">비우기</button>
            누르면 handleClearCart, 담은 게 없으면 누를 수 없게(disabled={...}) 하세요. */}
        <p className="cart-summary">
          🛒 {cartCount}개 · {formatPrice(cartTotal)}
        </p>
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
            // TODO 2. 빼기 함수를 onRemoveFromCart 라는 이름으로 내려 주세요.
          />
        ))}
      </ul>

      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default App;
