// Day 17 기본 과제 정답 — 카테고리 페이지
import { useParams, Link } from 'react-router';
import ProductCard from '../components/ProductCard.tsx';
import type { Product } from '../types.ts';

type CategoryPageProps = {
  products: Product[];
  onToggleLike: (id: number) => void;
};

function CategoryPage({ products, onToggleLike }: CategoryPageProps) {
  // TODO 2. 주소 /category/:name 의 name 자리 값을 꺼내요. 타입은 string | undefined.
  //   주소에는 한글이 %EC%83%81... 처럼 바뀌어 들어가지만, useParams는 '상의'로 되돌려 줘요.
  const { name } = useParams<'name'>();

  // TODO 3. category는 문자열, name도 문자열(또는 undefined) → 그대로 === 로 비교해요.
  //   name이 undefined면 어떤 상품과도 같지 않으니 0개가 돼요.
  const categoryProducts = products.filter((product) => product.category === name);

  // TODO 4. 맞는 상품이 하나도 없으면 안내 화면을 먼저 return 해요.
  //   (주의) 데이터를 아직 불러오는 중일 때도 0개라서 잠깐 이 화면이 보일 수 있어요.
  //   Step 12처럼 isLoading을 props로 받아 먼저 검사하면 더 좋아요.
  if (categoryProducts.length === 0) {
    return (
      <section className="page">
        <h2>그런 카테고리는 없어요</h2>
        <Link to="/">← 전체 상품 보기</Link>
      </section>
    );
  }

  return (
    <>
      {/* TODO 5. 목록 화면과 같은 class를 쓰면 CSS를 새로 안 써도 돼요 */}
      <p className="result-count">
        {name} 상품 {categoryProducts.length}개
      </p>

      {/* TODO 6. ProductCard를 다시 쓰니 카드 모양·하트·상세 링크가 모두 그대로 동작해요 */}
      <ul className="product-list">
        {categoryProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onToggleLike={onToggleLike}
          />
        ))}
      </ul>
    </>
  );
}

export default CategoryPage;
