// 찜 목록 페이지 정답 (/likes)
import { Link } from 'react-router';
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';

type LikesPageProps = {
  likedIds: number[];
  onToggleLike: (id: number) => void;
};

function LikesPage({ likedIds, onToggleLike }: LikesPageProps) {
  // TODO 6-1. 전체 상품 중 찜한 것만 — 계산값
  const likedProducts = products.filter((product) => likedIds.includes(product.id));

  // TODO 6-2. 하나도 없으면 안내 화면을 먼저 돌려주고 끝 (Day 17 상세 페이지의 "못 찾았을 때"와 같은 모양)
  if (likedProducts.length === 0) {
    return (
      <section className="py-10 text-center">
        <p className="mb-4 text-gray-600">아직 찜한 상품이 없어요.</p>
        <Link className="text-blue-600 hover:underline" to="/">
          상품 보러 가기 →
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">찜한 상품 {likedProducts.length}개</h2>
      {/* TODO 6-3. 목록 페이지와 같은 반응형 grid */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {likedProducts.map((product) => (
          <ProductCard key={product.id} product={product} liked={true} onToggleLike={onToggleLike} />
        ))}
      </ul>
    </section>
  );
}

export default LikesPage;
