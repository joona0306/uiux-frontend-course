// 데이터는 src/data/products.ts 를 바로 import 해요.
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';

// TODO 5-5. App 이 넘겨주는 likedIds, onToggleLike 를 props 로 받고, (type HomePageProps 도 만들어요: likedIds: number[]; onToggleLike: (id: number) => void;)
//   아래 <ProductCard> 에 liked={이 상품이 likedIds 에 있는지} 와 onToggleLike 를 넘기세요. (힌트: includes)
function HomePage() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">전체 상품 {products.length}개</h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}

export default HomePage;
