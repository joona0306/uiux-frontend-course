// Day 14 정답 — 상품 카드 목록 (기본 과제) + 카테고리별 보기 (도전 과제)
import { useState } from 'react';
import products from './data/products.json';
import ProductCard from './components/ProductCard.jsx';
import CategorySections from './components/CategorySections.jsx';
import './App.css';

function App() {
  // TODO 5. 켜기/끄기 두 가지 상태 → 참/거짓 state
  const [onlyCheap, setOnlyCheap] = useState(false);

  // TODO 5. 보여 줄 목록은 state 로 따로 만들지 않고 "계산"해요.
  //   onlyCheap 이 false 면 !onlyCheap 이 true 라서 모든 상품이 통과해요.
  const visibleProducts = products.filter((product) => !onlyCheap || product.price <= 50000);

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>

      <nav className="filters">
        {/* TODO 5. 토글은 !onlyCheap, 모양은 state 에 따라 className 고르기 */}
        <button
          className={onlyCheap ? 'filter-btn is-active' : 'filter-btn'}
          type="button"
          onClick={() => setOnlyCheap(!onlyCheap)}
        >
          5만 원 이하만
        </button>
      </nav>

      {/* TODO 6. 개수도 계산값 — 거르는 조건이 바뀌면 저절로 맞춰져요 */}
      <p className="result-count">{visibleProducts.length}개 상품</p>

      <ul className="product-list">
        {/* TODO 4. key 는 map 의 바깥 태그(여기서는 ProductCard)에. 상품마다 다른 id 가 가장 좋아요 */}
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      {/* TODO 6. 0개일 때만 — 비교식(=== 0)이라 항상 true/false */}
      {visibleProducts.length === 0 && <p className="empty">조건에 맞는 상품이 없어요.</p>}

      {/* ===== 도전 과제: 카테고리별 보기 ===== */}
      <CategorySections />
    </>
  );
}

export default App;
