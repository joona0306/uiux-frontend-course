// React 복습 ② 기본 과제 + 도전 과제 정답 — 찜 목록 페이지
import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProductDetailPage from './pages/ProductDetailPage.tsx';
import LikesPage from './pages/LikesPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

function App() {
  // TODO 1. 찜한 상품 id 목록. 머리글(개수)·목록·상세·찜 페이지가 모두 쓰니 공통 부모 App 에 둬요.
  const [likedIds, setLikedIds] = useState<number[]>([]);

  // TODO 1. 있으면 빼고(filter), 없으면 더하기([...]) — 늘 새 배열로
  function handleToggleLike(id: number) {
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((likedId) => likedId !== id));
    } else {
      setLikedIds([...likedIds, id]);
    }
  }

  return (
    <Routes>
      {/* TODO 2. Layout 도 찜 개수를 알아야 하니 props 로 넘겨요. 개수는 계산값(length) */}
      <Route element={<Layout likedCount={likedIds.length} />}>
        <Route path="/" element={<HomePage likedIds={likedIds} onToggleLike={handleToggleLike} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/products/:id"
          element={<ProductDetailPage likedIds={likedIds} onToggleLike={handleToggleLike} />}
        />
        {/* TODO 2. 새 주소 /likes */}
        <Route path="/likes" element={<LikesPage likedIds={likedIds} onToggleLike={handleToggleLike} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
