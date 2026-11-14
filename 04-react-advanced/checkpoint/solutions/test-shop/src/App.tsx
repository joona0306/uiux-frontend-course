// React 점검 코딩 문제 정답 — 버그 8개를 고치고 기능 2개를 더한 상태
import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProductDetailPage from './pages/ProductDetailPage.tsx';
// 기능 2. 404 페이지
import NotFoundPage from './pages/NotFoundPage.tsx';

function App() {
  // 찜한 상품 id 목록 — 목록·상세가 함께 쓰니 공통 부모 App 에
  const [likedIds, setLikedIds] = useState<number[]>([]);

  // 버그 5 고침: push 로 원래 배열을 고치면 같은 배열이라 다시 그리지 않아요 → 늘 새 배열로
  function handleToggleLike(id: number) {
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((likedId) => likedId !== id));
    } else {
      setLikedIds([...likedIds, id]);
    }
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage likedIds={likedIds} onToggleLike={handleToggleLike} />} />
        {/* 버그 7 고침: element 에는 컴포넌트 이름이 아니라 그려 낸 JSX(<AboutPage />) */}
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/products/:id"
          element={<ProductDetailPage likedIds={likedIds} onToggleLike={handleToggleLike} />}
        />
        {/* 기능 2. 어떤 주소와도 안 맞으면 — 맨 아래 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
