// 주소 /search?q=셔츠 의 ?q=셔츠 부분이 searchParams 예요. params 처럼 Promise 라서 await 로 꺼내요.
import Link from 'next/link';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import SearchForm from '@/components/SearchForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '검색',
};

// 주소 값(string | string[] | undefined)에서 글자 하나만 꺼내고, 아니면 기본값을 돌려줘요 (Day 22 Step 13 의 typeof 좁히기)
function pickOne(value: string | string[] | undefined, fallback: string) {
  return typeof value === 'string' ? value : fallback;
}

export default async function SearchPage(props: PageProps<'/search'>) {
  const params = await props.searchParams;
  // ?q= 가 없으면 undefined → 기본값 '' 로
  const q = pickOne(params.q, '');
  // TODO 2-1. category 도 꺼내세요. 없으면 기본값 '전체'. (위 q 와 같은 모양: pickOne(params.category, '전체'))
  const keyword = q.trim();

  const products = await getProducts();
  // TODO 2-2. 이름 조건(matchSearch)과 카테고리 조건(matchCategory)을 && 로 함께 적용하세요.
  //   카테고리 조건: '전체' 면 모두, 아니면 product.category 가 같은 것만
  const results = products.filter((product) => product.name.includes(keyword));

  return (
    <>
      <header className="header">
        <h1>
          <Link className="card-link" href="/">
            MY SHOP
          </Link>
        </h1>
        {/* TODO 2-3. SearchForm 에 defaultCategory={category} 도 넘기세요. */}
        <SearchForm defaultValue={q} />
      </header>

      {/* TODO 3. 결과 문구를 return 위에서 let countText + if 로 만들어 바꾸세요.
          - 기본: `${results.length}개 상품`
          - 검색어가 있으면: `"${keyword}" 검색 결과 ${results.length}개`
          - 카테고리가 '전체' 가 아니면 앞에 `${category} · ` 를 붙이기 (예: 신발 · "캔버스" 검색 결과 1개) */}
      <p className="result-count">
        {keyword === '' ? `전체 ${results.length}개 상품` : `"${keyword}" 검색 결과 ${results.length}개`}
      </p>

      <ul className="product-list">
        {results.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      {results.length === 0 && <p className="empty">검색 결과가 없어요. 다른 이름으로 찾아보세요.</p>}
    </>
  );
}
