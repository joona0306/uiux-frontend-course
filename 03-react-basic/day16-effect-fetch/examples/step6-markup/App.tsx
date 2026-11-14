// ===== Step 6. 화면 뼈대 옮기기 =====
// docs/shared/product-app-markup.html 을 JSX 로 옮겼어요. (class → className, <input> → <input />)
// 아직 카드는 이름만, 버튼은 눌러도 아무 일 없어요.
import { useEffect, useState } from 'react';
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

  let countText = `${products.length}개 상품`;
  if (isLoading) {
    countText = '불러오는 중...';
  } else if (error !== '') {
    countText = error;
  }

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
          <button key={category} className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>

      <p className="result-count">{countText}</p>

      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product-card">
            {product.name}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
