// App.tsx — 기본 과제에서는 TODO 6만 여기서 해요.
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import ProductListPage from './pages/ProductListPage.tsx';
import ProductDetailPage from './pages/ProductDetailPage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
// TODO 6. 상세·404 페이지를 모두 바꿨다면 정리하세요. 꼭 이 순서로!
//   ① 바로 아래 import './App.css'; 줄을 먼저 지우기 (파일부터 지우면 화면에 import 오류 창이 떠요)
//   ② 탐색기에서 src/App.css 파일 지우기
//   ③ src/index.css 맨 아래의 .product-category 규칙 지우기
import './App.css';
import type { Product } from './types.ts';

async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  if (!response.ok) {
    throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
  }
  const data: Product[] = await response.json();
  return data;
}

function App() {
  // 상품 데이터·불러오기 상태는 여러 페이지가 함께 쓰니까 App(부모)에 남겨요. (Day 15 state 끌어올리기)
  // 검색어·카테고리 state는 목록 페이지에서만 쓰니까 ProductListPage로 옮겼어요.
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

  function handleToggleLike(id: number) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product
      )
    );
  }

  return (
    <Routes>
      {/* path가 없는 Route = 주소는 안 바꾸고 화면 틀(Layout)만 씌워요 */}
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <ProductListPage
              products={products}
              isLoading={isLoading}
              error={error}
              onToggleLike={handleToggleLike}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/products/:id"
          element={
            <ProductDetailPage
              products={products}
              isLoading={isLoading}
              error={error}
              onToggleLike={handleToggleLike}
            />
          }
        />
        {/* *는 "위의 어떤 주소와도 안 맞으면"이에요. 그래서 맨 아래에 둬요 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
