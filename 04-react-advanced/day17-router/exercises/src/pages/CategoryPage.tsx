// Day 17 기본 과제 — 카테고리 페이지
// 주소가 /category/상의 이면 "상의" 상품만 모아 보여 주는 페이지예요.
// TODO 아래 빈 줄에 코드를 쳐 보세요. 하나 채울 때마다 저장하고 브라우저를 확인하세요.
import { useParams, Link } from 'react-router';
import ProductCard from '../components/ProductCard.tsx';
import type { Product } from '../types.ts';

// App이 내려 주는 props의 모양 — 상세 페이지보다 두 개(isLoading, error)가 적어요.
type CategoryPageProps = {
  products: Product[];
  onToggleLike: (id: number) => void;
};

function CategoryPage({ products, onToggleLike }: CategoryPageProps) {
  // TODO 2. useParams()로 주소의 name 값을 꺼내세요.
  //   예) 주소가 /category/신발 → name은 '신발'
  //   VS Code에서 name 위에 마우스를 올리면 타입이 string | undefined 로 보여요.


  // TODO 3. products 중에서 category가 name과 같은 상품만 골라 categoryProducts 변수에 넣으세요.
  //   힌트: filter. category는 원래 문자열이라 Number()가 필요 없어요.


  // TODO 4. categoryProducts가 0개면 아래 화면을 return 하세요. (if 문)
  //   <section className="page">
  //     <h2>그런 카테고리는 없어요</h2>
  //     <Link to="/">← 전체 상품 보기</Link>
  //   </section>
  //   (참고) /category/신발 에서 새로고침하면, 데이터를 받기 전 아주 잠깐 이 화면이 보일 수 있어요.
  //   아직 products가 빈 배열이라 그래요. 정상이에요. (더 하고 싶다면 Step 12처럼 isLoading을 받아 먼저 검사)


  return (
    <>
      {/* TODO 5. 제목을 "신발 상품 2개" 처럼 보여 주세요.
          className="result-count" 인 p 태그를 쓰면 목록 화면과 같은 모양이 돼요. */}


      {/* TODO 6. ul.product-list 안에 categoryProducts를 map으로 ProductCard로 그리세요.
          key, product, onToggleLike 세 가지를 넘겨요. (ProductListPage.tsx 참고) */}

    </>
  );
}

export default CategoryPage;
