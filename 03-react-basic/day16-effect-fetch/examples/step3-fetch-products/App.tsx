// ===== Step 3. products.json 불러오기 =====
// public/products.json 은 주소 /products.json 으로 열려요(Vite 의 public 폴더 규칙).
// useState<Product[]>([]) — 빈 배열로 시작하니 "Product 들의 배열"이라고 꼭 적어요.
// ignore — 화면에서 사라진 뒤 늦게 도착한 응답은 무시하려는 표시(react.dev 권장 정리 방법).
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

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      const data = await fetchProducts();
      if (!ignore) {
        setProducts(data);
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
      <p className="result-count">{products.length}개 상품</p>
    </>
  );
}

export default App;
