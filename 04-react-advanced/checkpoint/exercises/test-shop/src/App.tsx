// React 점검 코딩 문제 — MY SHOP 점검판
// 이 앱에는 버그가 8개 숨어 있어요. 문제지(exercises/coding-test.md)를 보고 찾아 고치세요.
import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProductDetailPage from './pages/ProductDetailPage.tsx';

function App() {
  // 찜한 상품 id 목록
  const [likedIds, setLikedIds] = useState<number[]>([]);

  function handleToggleLike(id: number) {
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((likedId) => likedId !== id));
    } else {
      likedIds.push(id);
      setLikedIds(likedIds);
    }
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage likedIds={likedIds} onToggleLike={handleToggleLike} />} />
        <Route path="/about" element={AboutPage} />
        <Route
          path="/products/:id"
          element={<ProductDetailPage likedIds={likedIds} onToggleLike={handleToggleLike} />}
        />
        {/* 기능 2. 여기에 404 Route 를 추가하세요. (NotFoundPage 파일도 직접 만들어요) */}
      </Route>
    </Routes>
  );
}

export default App;
