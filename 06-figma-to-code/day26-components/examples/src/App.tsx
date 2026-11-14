import { useState } from 'react';
import products from './data/products.json';
import Button from './components/Button.tsx';
import ProductCard from './components/ProductCard.tsx';

function App() {
  // ===== Step 9. 담기 버튼 동작 붙이기 =====
  // 장바구니에 담은 상품의 id 를 모아 두는 배열
  // 빈 배열로 시작하면 무엇이 들어갈지 몰라서, <number[]>(숫자 배열)라고 적어 줘요.
  const [cartIds, setCartIds] = useState<number[]>([]);

  function addToCart(id: number) {
    setCartIds([...cartIds, id]);
  }

  return (
    // ===== Step 1. 토큰과 Tailwind 준비하기 =====
    // 바깥 틀(min-h-screen, max-w-6xl …)은 Step 1에서 만들었어요.
    <div className="min-h-screen">
      {/* ===== Step 8. 반응형 격자 — 프레임 두 개를 코드 하나로 ===== */}
      {/* list-mobile 프레임: 세로로 쌓기 / md(768px) 이상(list-tablet·list-desktop): 가로로, 양 끝 정렬 */}
      <header className="flex flex-col gap-xs border-b border-border bg-surface p-md md:flex-row md:items-center md:justify-between md:px-lg">
        <h1 className="text-title font-bold">MY SHOP</h1>
        <p className="text-body text-text-muted">장바구니 {cartIds.length}개</p>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-lg p-md lg:p-lg">
        {/* ===== Step 2. Button 뼈대 — Text 속성은 children으로 ===== */}
        {/* 버튼 견본 — Figma 의 컴포넌트 세트처럼 모든 경우를 한눈에 */}
        <section className="flex flex-wrap items-center gap-sm">
          <Button>기본 버튼</Button>
          {/* ===== Step 3. variant prop — Variant 속성 옮기기 ===== */}
          <Button variant="secondary">보조 버튼</Button>
          {/* ===== Step 4. size prop 더하기 ===== */}
          <Button size="sm">작은 버튼</Button>
          <Button variant="secondary" size="sm">작은 보조 버튼</Button>
          {/* ===== Step 5. disabled prop — 상태 속성 옮기기 ===== */}
          <Button disabled>못 누르는 버튼</Button>
        </section>

        {/* ===== Step 7. 데이터로 카드 여러 장 그리기 ===== */}
        {/* ===== Step 8. 반응형 격자 — 프레임 두 개를 코드 하나로 ===== */}
        {/* 1열(list-mobile) → 2열(sm, 640px 이상) → 3열(lg, 1024px 이상, list-desktop) */}
        <section className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-lg">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              category={product.category}
              name={product.name}
              price={product.price}
              image={product.image}
              added={cartIds.includes(product.id)}
              onAdd={() => addToCart(product.id)}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
