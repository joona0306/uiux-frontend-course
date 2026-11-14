// ===== Step 7. ProductCard 컴포넌트 가져오기 =====
// Day 14 에서 만든 ProductCard 와 utils.js 를 가져와 카드 모양을 완성해요.
import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard.jsx';

const categories = ['전체', '상의', '하의', '신발', '가방'];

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
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}

export default App;
