// React 복습 ② 작은 실습 완성본 — MY SHOP 카탈로그 (Router + Tailwind + CSS Module)
// ===== Step 2. 라우트와 레이아웃 =====
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
// ===== Step 4. 상세 페이지 — useParams와 Number =====
import ProductDetailPage from './pages/ProductDetailPage.jsx';
// ===== Step 6. 404 페이지 =====
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <Routes>
      {/* ===== Step 2. 라우트와 레이아웃 ===== */}
      {/* path 가 없는 Route = 주소는 그대로, 안쪽 페이지들에 Layout 틀만 씌워요 */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* ===== Step 4. 상세 페이지 — useParams와 Number ===== */}
        <Route path="/products/:id" element={<ProductDetailPage />} />
        {/* ===== Step 6. 404 페이지 ===== */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
