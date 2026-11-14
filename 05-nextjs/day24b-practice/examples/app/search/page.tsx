// ===== Step 5. 검색 결과 페이지 — searchParams =====
// 주소 /search?q=셔츠 의 ?q=셔츠 부분이 searchParams 예요. params 처럼 Promise 라서 await 로 꺼내요.
import Link from 'next/link';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import SearchForm from '@/components/SearchForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '검색',
};

export default async function SearchPage(props: PageProps<'/search'>) {
  // props.searchParams 도 Promise 예요. q 의 타입은 string | string[] | undefined
  const { q: rawQ } = await props.searchParams;
  // ?q= 가 없거나(undefined) 여러 번 있으면(string[]) 빈 글자 '' 로 — Day 22 Step 13 의 typeof 좁히기
  const q = typeof rawQ === 'string' ? rawQ : '';
  const keyword = q.trim();

  const products = await getProducts();
  const results = products.filter((product) => product.name.includes(keyword));

  return (
    <>
      <header className="header">
        <h1>
          <Link className="card-link" href="/">
            MY SHOP
          </Link>
        </h1>
        <SearchForm defaultValue={q} />
      </header>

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
