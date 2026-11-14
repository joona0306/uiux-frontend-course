// ===== Step 3. products.json 불러오기 =====
// public/products.json 은 주소 /products.json 으로 열려요(Vite 의 public 폴더 규칙).
// ignore — 화면에서 사라진 뒤 늦게 도착한 응답은 무시하려는 표시(react.dev 권장 정리 방법).
import { useEffect, useState } from 'react';

function App() {
  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      const response = await fetch('/products.json');
      const data = await response.json();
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
