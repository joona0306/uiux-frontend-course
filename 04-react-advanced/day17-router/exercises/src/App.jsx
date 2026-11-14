// Day 17 기본 과제 — 카테고리 페이지 만들기
// 이 프로젝트는 오늘 따라 치기를 끝낸 상태예요. TODO 1~7을 순서대로 채워 보세요.
// TODO 1은 이 파일, TODO 2~6은 pages/CategoryPage.jsx, TODO 7은 pages/ProductDetailPage.jsx 에 있어요.
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import ProductListPage from './pages/ProductListPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
// TODO 1-가. 이 줄 아래에 CategoryPage를 import 하세요. (경로: './pages/CategoryPage.jsx')

import './App.css';

function App() {
  // ===== Step 3. 목록 화면을 페이지 컴포넌트로 옮기기 =====
  // 상품 데이터·불러오기 상태는 여러 페이지가 함께 쓰니까 App(부모)에 남겨요. (Day 15 state 끌어올리기)
  // 검색어·카테고리 state는 목록 페이지에서만 쓰니까 ProductListPage로 옮겼어요.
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

  function handleToggleLike(id) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product
      )
    );
  }

  // ===== Step 4. Routes와 Route로 주소 연결하기 =====
  // ===== Step 6. 공통 레이아웃과 Outlet =====
  // ===== Step 8. 동적 경로와 useParams =====
  // ===== Step 11. 404 페이지 만들기 =====
  // ===== Step 12. 상세 페이지에도 불러오는 중 표시하기 =====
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
        {/* TODO 1-나. 이 줄 아래에 /category/:name 주소의 Route를 추가하세요.
            CategoryPage에는 products와 onToggleLike를 props로 넘겨요.
            힌트: 바로 위 /products/:id Route와 모양이 거의 같아요. */}

        {/* *는 "위의 어떤 주소와도 안 맞으면"이에요. 그래서 맨 아래에 둬요 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
