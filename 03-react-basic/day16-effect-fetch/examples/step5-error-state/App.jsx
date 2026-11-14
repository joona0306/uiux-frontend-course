// ===== Step 5. 오류 상태 보여 주기 =====
// try 안에서 문제가 생기면 catch 로, 성공하든 실패하든 finally 에서 로딩을 끝내요.
// 오류 문구는 Day 08 과 같아요.
import { useEffect, useState } from 'react';

function App() {
  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const response = await fetch('/products.json');
        if (!response.ok) {
          throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
        }
        const data = await response.json();
        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        console.error(err);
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
      <p className="result-count">{countText}</p>
    </>
  );
}

export default App;
