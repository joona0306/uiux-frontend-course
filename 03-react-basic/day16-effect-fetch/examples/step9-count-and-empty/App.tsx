// ===== Step 9. 결과 개수와 빈 화면 메시지 =====
// 개수는 거른 결과(visibleProducts)로 세고, "없어요" 문구는 로딩·오류가 아닐 때 0개면 보여 줘요.
import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard.tsx';
import type { Category, Product } from './types.ts';

type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  if (!response.ok) {
    throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
  }
  const data: Product[] = await response.json();
  return data;
}

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const data = await fetchProducts();
        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(message);
        if (!ignore) {
          setError('상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    document.title = searchText === '' ? 'MY SHOP' : `"${searchText}" 검색 중 — MY SHOP`;
  }, [searchText]);

  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    return matchCategory && matchSearch;
  });

  let countText = `${visibleProducts.length}개 상품`;
  if (isLoading) {
    countText = '불러오는 중...';
  } else if (error !== '') {
    countText = error;
  }

  const showEmpty = !isLoading && error === '' && visibleProducts.length === 0;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <input
          className="search"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </header>

      <nav className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <p className="result-count">{countText}</p>

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default App;
