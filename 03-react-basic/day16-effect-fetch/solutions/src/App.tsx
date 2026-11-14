// Day 16 정답 — Day 08 상품 카드 목록 앱을 React 로 (기본 과제 + 도전 과제)
// Day 08 main.js 와 이름을 맞췄어요: products, searchText, selectedCategory, visibleProducts, toggleLike → handleToggleLike
import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard.tsx';
import type { Category, Product } from './types.ts';
import './App.css';

// '전체' 버튼까지 들어가는 카테고리 값 — Category(상의·하의·신발·가방) 또는 '전체'
type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

// 상품 목록을 가져오는 일만 하는 함수. Promise<Product[]> = "나중에 Product 배열을 줄게"
async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  // fetch 는 404 같은 실패에도 오류를 던지지 않아요. ok 를 직접 확인해야 해요(Day 07·08).
  if (!response.ok) {
    throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
  }
  // 타입 이름표는 "검사"가 아니라 "약속"이에요. 서버가 다른 모양을 보내도 TypeScript 는 모르고 지나가요.
  const data: Product[] = await response.json();
  return data;
}

function App() {
  // TODO 1. Day 08 의 "상태 변수(let)" = React 의 state. 화면을 바꾸는 값만 state 로 둬요.
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
  const [products, setProducts] = useState<Product[]>([]); // 빈 배열로 시작하니 타입을 꼭 적어요
  const [isLoading, setIsLoading] = useState(true); // 처음엔 불러오는 중
  const [error, setError] = useState('');
  // 도전 과제 state
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');

  // TODO 2. Day 08 은 파일 끝에서 loadProducts() 를 한 번 불렀죠.
  //   React 에서는 "화면에 나타난 뒤 한 번" = useEffect(..., [])
  useEffect(() => {
    // 개발 모드(StrictMode)에서는 effect 가 두 번 실행돼요.
    // 정리 함수에서 ignore 를 true 로 바꿔, 먼저 실행된 쪽의 늦은 응답은 무시해요. (react.dev 권장 방식)
    let ignore = false;

    async function loadProducts() {
      try {
        const data = await fetchProducts();
        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err); // err 는 unknown — Error 인지 확인한 뒤 message
        console.error(message); // 개발자용 자세한 내용은 콘솔에
        if (!ignore) {
          setError('상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'); // 사용자용 문구는 화면에
        }
      } finally {
        // 성공해도 실패해도 "불러오는 중"은 끝내야 하니 finally 에서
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

  // 탭 제목(document.title)은 React 바깥 세상 → searchText 가 바뀔 때마다 effect 로 맞추기
  useEffect(() => {
    document.title = searchText === '' ? 'MY SHOP' : `"${searchText}" 검색 중 — MY SHOP`;
  }, [searchText]);

  // TODO 6. Day 08 Step 9 의 toggleLike 와 같은 모양. 다른 점은 render() 대신 setProducts 하나뿐!
  function handleToggleLike(id: number) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product
      )
    );
  }

  // TODO 3. Day 08 의 getVisibleProducts() — state 가 아니라 그릴 때마다 계산하는 값
  //   검색어는 입력창 state 에는 그대로 두고(빈칸도 칠 수 있게), 거를 때만 trim()
  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    const matchLiked = !onlyLiked || product.liked; // 도전 과제: 좋아요만 보기
    return matchCategory && matchSearch && matchLiked;
  });

  // 도전 과제: 정렬 — sort 는 원래 배열을 바꾸니 [...] 로 복사한 뒤 정렬
  let sortedProducts = visibleProducts;
  if (sortOrder === 'low') {
    sortedProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    sortedProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  // TODO 4. 좋아요 개수도 계산값
  const likedCount = products.filter((product) => product.liked).length;

  // TODO 4. 문구가 세 갈래라 삼항을 겹치는 대신 변수 + if 로 (react.dev 조건부 렌더링 문서의 방법)
  let countText = `${visibleProducts.length}개 상품 · 좋아요 ${likedCount}개`;
  if (isLoading) {
    countText = '불러오는 중...';
  } else if (error !== '') {
    countText = error;
  }

  // TODO 7. 불러오는 중이나 오류일 때 "조건에 맞는 상품이 없어요"가 뜨면 이상하니 함께 확인
  const showEmpty = !isLoading && error === '' && visibleProducts.length === 0;

  const firstLiked: Product | null = products.find((product) => product.liked) ?? null;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        {/* TODO 5. 제어 컴포넌트 — Day 08 의 addEventListener('input') 대신 onChange */}
        <input
          className="search"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </header>

      <nav className="filters">
        {/* TODO 5. Day 08 은 render() 안에서 classList.toggle 로 버튼 모양을 바꿨죠.
            여기서는 "고른 카테고리와 같으면 is-active" 규칙만 써 두면 돼요. */}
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

        {/* 도전 과제: 좋아요만 보기 토글 */}
        <button
          className={onlyLiked ? 'filter-btn is-active' : 'filter-btn'}
          type="button"
          onClick={() => setOnlyLiked(!onlyLiked)}
        >
          ♥ 좋아요만
        </button>

        {/* 도전 과제: 정렬 — select 도 value + onChange 로 제어 */}
        <select
          className="sort-select"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">기본 순</option>
          <option value="low">낮은 가격 순</option>
          <option value="high">높은 가격 순</option>
        </select>
      </nav>

      <p className="result-count">{countText}</p>
      <p className="result-count">♥ 처음 좋아요한 상품: {firstLiked?.name ?? '아직 없어요'}</p>

      <ul className="product-list">
        {/* TODO 6. Day 08 의 innerHTML = '' + append(...cards) 가 이 세 줄로 — 바뀐 카드만 React 가 고쳐요 */}
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} onToggleLike={handleToggleLike} />
        ))}
      </ul>

      {/* TODO 7. Day 08 의 emptyMessage.hidden = ... 대신 && */}
      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default App;
