// Day 14 기본 과제 — 상품 카드 목록
import { useState } from 'react';
import products from './data/products.json';
import ProductCard from './components/ProductCard.jsx';
import './App.css';

function App() {
  // TODO 5. "5만 원 이하만 보기" 를 켜고 끌 state 를 만드세요. 이름은 onlyCheap / setOnlyCheap, 처음 값 false.


  // TODO 5 (이어서). onlyCheap 이 참이면 가격 50,000원 이하인 상품만, 거짓이면 전부 남도록 거르세요.
  //   지금은 products 를 그대로 넣어 두었어요. filter 로 바꿔 보세요.
  //   힌트: products.filter((product) => !onlyCheap || product.price <= 50000)
  const visibleProducts = products;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>

      <nav className="filters">
        {/* TODO 5 (이어서). 버튼을 누르면 onlyCheap 이 반대로 바뀌게 onClick 을 붙이고,
            onlyCheap 이 참일 때는 className 이 'filter-btn is-active' 가 되게 하세요. */}
        <button className="filter-btn" type="button">
          5만 원 이하만
        </button>
      </nav>

      {/* TODO 6. visibleProducts 의 개수로 "8개 상품" 처럼 보여 주세요. (지금은 0 으로 고정돼 있어요) */}
      <p className="result-count">0개 상품</p>

      <ul className="product-list">
        {/* TODO 4. visibleProducts 를 map 으로 돌려 상품마다 <ProductCard /> 를 그리세요.
            key 는 product.id, 상품 정보는 product={product} 로 넘겨요. */}

      </ul>

      {/* TODO 6 (이어서). visibleProducts 가 0개일 때만 <p className="empty">조건에 맞는 상품이 없어요.</p> 가 보이게 하세요. */}
    </>
  );
}

export default App;
