import ProductBrowser from '@/components/ProductBrowser';
import products from '@/data/products.json';

// 홈 ( / ) — 서버 컴포넌트. 데이터만 읽어서 넘기고, 검색·필터·좋아요(state)는 ProductBrowser 가 맡아요. (Day 23)
export default function HomePage() {
  return (
    <section className="flex flex-col gap-lg">
      <div className="flex flex-col gap-xs">
        <h1 className="text-heading font-bold">이번 주 추천 상품</h1>
        <p className="text-body text-text">상의·하의·신발·가방 8가지를 골라 보세요.</p>
      </div>
      <ProductBrowser products={products} />
    </section>
  );
}
