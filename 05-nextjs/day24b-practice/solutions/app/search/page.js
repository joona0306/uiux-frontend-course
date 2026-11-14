// 검색 결과 페이지 정답 — 기본 과제(카테고리·결과 문구) + 도전 과제(정렬·탭 제목)
import Link from 'next/link';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import SearchForm from '@/components/SearchForm';

// 도전 과제: 검색어에 따라 탭 제목이 바뀌도록 고정 metadata 대신 함수로 (Day 22 generateMetadata 와 같은 모양)
export async function generateMetadata({ searchParams }) {
  const { q = '' } = await searchParams;
  const keyword = q.trim();
  return {
    title: keyword === '' ? '검색' : `"${keyword}" 검색`,
  };
}

export default async function SearchPage({ searchParams }) {
  // TODO 2. 주소에 없으면 기본값 — 카테고리는 '전체', 정렬은 'default'
  const { q = '', category = '전체', sort = 'default' } = await searchParams;
  const keyword = q.trim();

  const products = await getProducts();
  const results = products.filter((product) => {
    const matchSearch = product.name.includes(keyword);
    const matchCategory = category === '전체' || product.category === category;
    return matchSearch && matchCategory;
  });

  // 도전 과제: 정렬 — 복사([...])한 다음 sort (Day 16a)
  let sortedResults = results;
  if (sort === 'low') {
    sortedResults = [...results].sort((a, b) => a.price - b.price);
  } else if (sort === 'high') {
    sortedResults = [...results].sort((a, b) => b.price - a.price);
  }

  // TODO 3. 결과 문구 — 검색어·카테고리에 따라
  let countText = `${results.length}개 상품`;
  if (keyword !== '') {
    countText = `"${keyword}" 검색 결과 ${results.length}개`;
  }
  if (category !== '전체') {
    countText = `${category} · ${countText}`;
  }

  return (
    <>
      <header className="header">
        <h1>
          <Link className="card-link" href="/">
            MY SHOP
          </Link>
        </h1>
        <SearchForm defaultValue={q} defaultCategory={category} defaultSort={sort} />
      </header>

      <p className="result-count">{countText}</p>

      <ul className="product-list">
        {sortedResults.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      {results.length === 0 && <p className="empty">검색 결과가 없어요. 다른 이름으로 찾아보세요.</p>}
    </>
  );
}
