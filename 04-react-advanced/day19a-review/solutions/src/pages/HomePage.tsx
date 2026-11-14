// 목록 페이지 정답
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';

type HomePageProps = {
  likedIds: number[];
  onToggleLike: (id: number) => void;
};

function HomePage({ likedIds, onToggleLike }: HomePageProps) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">전체 상품 {products.length}개</h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          // TODO 5. 이 상품이 찜 목록에 들어 있는지(includes)를 참/거짓으로 넘겨요
          <ProductCard
            key={product.id}
            product={product}
            liked={likedIds.includes(product.id)}
            onToggleLike={onToggleLike}
          />
        ))}
      </ul>
    </section>
  );
}

export default HomePage;
