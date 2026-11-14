// 찜 목록 페이지 (/likes)
import { Link } from 'react-router';
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';
import type { Product } from '../types.ts';

type LikesPageProps = {
  likedIds: number[];
  onToggleLike: (id: number) => void;
};

function LikesPage({ likedIds, onToggleLike }: LikesPageProps) {
  // TODO 6-1. products 중 likedIds 에 들어 있는 것만 남긴 likedProducts 를 계산하세요. (filter + includes)
  const likedProducts: Product[] = []; // ← 이 줄을 지우고 계산하세요


  // TODO 6-2. likedProducts 가 0개면 아래 모양을 먼저 return 하세요.
  //   <section className="py-10 text-center">
  //     <p className="mb-4 text-gray-600">아직 찜한 상품이 없어요.</p>
  //     <Link className="text-blue-600 hover:underline" to="/">상품 보러 가기 →</Link>
  //   </section>


  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">찜한 상품 {likedProducts.length}개</h2>
      {/* TODO 6-3. 목록 페이지와 같은 반응형 grid(<ul className="...">)로 ProductCard 를 그리세요.
          찜 페이지의 카드는 모두 찜한 것이니 liked={true}, onToggleLike 도 넘겨요. */}
    </section>
  );
}

export default LikesPage;
