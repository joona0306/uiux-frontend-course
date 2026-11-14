// ===== Step 3. 상품 카드 목록 — Tailwind 반응형 grid =====
// 데이터는 src/data/products.ts 를 바로 import 해요. (Day 14와 같은 방법 — 오늘은 fetch 없이)
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';

function HomePage() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">전체 상품 {products.length}개</h2>
      {/* 모바일 1칸 → 640px 이상 2칸 → 1024px 이상 4칸 (모바일 우선) */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}

export default HomePage;
