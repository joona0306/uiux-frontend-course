// React 실습(Day 16a) 따라 치기 완성본 — Day 16 my-shop 에 정렬·가격 범위·장바구니 담기를 더했어요.
// 막히면 README 의 Step 번호와 같은 주석을 찾아 한 줄씩 비교하세요.
import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard.tsx';
// ===== Step 4. 가격 범위 슬라이더 만들기 =====
import { formatPrice } from './utils.ts';
import type { Category, Product } from './types.ts';
// ===== Step 1. 연습용 브랜치와 스타일 파일 만들기 =====
import './practice.css';

type CategoryFilter = '전체' | Category;

// ===== Step 6. 장바구니 state와 담기 함수 =====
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
  // ===== Step 2. 정렬 select 만들기 =====
  const [sortOrder, setSortOrder] = useState('default');
  // ===== Step 4. 가격 범위 슬라이더 만들기 =====
  const [maxPrice, setMaxPrice] = useState(100000);
  // ===== Step 6. 장바구니 state와 담기 함수 =====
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

  // ===== Step 6. 장바구니 state와 담기 함수 =====
  // 이미 담긴 상품이면 quantity 만 1 올린 새 객체(map), 처음이면 맨 끝에 새로 추가([...])
  function handleAddToCart(id: number) {
    const found = cart.find((item) => item.id === id);
    if (found) {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { id, quantity: 1 }]);
    }
  }

  // ===== Step 7. 카드에 담기 버튼 =====
  // 이 상품을 몇 개 담았는지 — 없으면 0
  function getQuantity(id: number) {
    const cartItem = cart.find((item) => item.id === id);
    return cartItem ? cartItem.quantity : 0;
  }

  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    // ===== Step 5. 가격 조건 더하기 =====
    const matchPrice = product.price <= maxPrice;
    return matchCategory && matchSearch && matchPrice;
  });

  // ===== Step 3. 정렬된 목록 그리기 =====
  // sort 는 원래 배열을 바꿔 버려요. [...] 로 복사한 다음 정렬해요.
  let sortedProducts = visibleProducts;
  if (sortOrder === 'low') {
    sortedProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    sortedProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  // ===== Step 8. 머리 영역에 장바구니 요약 =====
  // 담은 개수와 금액은 cart 로 계산할 수 있으니 state 로 만들지 않아요.
  // find 는 못 찾으면 undefined 를 돌려줘요(Product | undefined). if (product) 로 확인한 뒤에 price 를 써요.
  let cartCount = 0;
  let cartTotal = 0;
  for (const item of cart) {
    const product = products.find((p) => p.id === item.id);
    cartCount += item.quantity;
    if (product) {
      cartTotal += product.price * item.quantity;
    }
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
        {/* ===== Step 8. 머리 영역에 장바구니 요약 ===== */}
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
        {/* ===== Step 2. 정렬 select 만들기 ===== */}
        <select
          className="sort-select"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">기본 순</option>
          <option value="low">낮은 가격 순</option>
          <option value="high">높은 가격 순</option>
        </select>

        {/* ===== Step 4. 가격 범위 슬라이더 만들기 ===== */}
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
        {/* ===== Step 3. 정렬된 목록 그리기 ===== */}
        {/* ===== Step 7. 카드에 담기 버튼 ===== */}
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={getQuantity(product.id)}
            onToggleLike={handleToggleLike}
            onAddToCart={handleAddToCart}
          />
        ))}
      </ul>

      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default App;
