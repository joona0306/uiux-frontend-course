// React 복습 ② 기본 과제 — 찜 목록 페이지 (/likes)
// 오늘 따라 치기(Step 1~6)를 마친 카탈로그에서 시작해요.
// TODO 주석은 지우지 말고, 그 아래 빈 줄에 코드를 쳐요. 번호 순서대로 하세요.
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProductDetailPage from './pages/ProductDetailPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
// TODO 2-1. LikesPage 를 import 하세요. (파일은 src/pages/LikesPage.tsx 에 준비돼 있어요)

function App() {
  // TODO 1-1. 찜한 상품 id 를 담는 likedIds state 를 만드세요. 처음 값은 빈 배열이라 타입을 꼭 적어요: useState<number[]>([]) (useState import 도 맨 위에)


  // TODO 1-2. handleToggleLike(id: number) 를 만드세요.
  //   likedIds 에 id 가 있으면(includes) 빼고(filter), 없으면 맨 끝에 더해요([...]).


  return (
    <Routes>
      {/* TODO 2-2. Layout 에 likedCount={찜 개수} 를 넘기세요. */}
      <Route element={<Layout />}>
        {/* TODO 2-3. HomePage 에 likedIds 와 onToggleLike 를 넘기세요. */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        {/* TODO 2-4. path="/likes" 에 LikesPage 를 연결하세요. (likedIds, onToggleLike 도 넘기기) */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
