// ===== Step 4. 로딩 상태 보여 주기 =====
// isLoading 은 true 로 시작 → 다 불러오면 false. 그동안 '불러오는 중...' (Day 08 과 같은 문구)
import { useEffect, useState } from 'react';
import type { Product } from './types.ts';

async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  const data: Product[] = await response.json();
  return data;
}

function App() {
  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      const data = await fetchProducts();
      if (!ignore) {
        setProducts(data);
        setIsLoading(false);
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
      <p className="result-count">{isLoading ? '불러오는 중...' : `${products.length}개 상품`}</p>
    </>
  );
}

export default App;
