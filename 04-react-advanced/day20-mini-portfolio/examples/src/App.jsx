// Day 20 최소 완성본 — 기능이 모두 동작하는 "뼈대 + 기본 스타일" 버전이에요.
// 더 꾸민 예시는 solutions/ 에 있어요.
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  // ===== Step 3. 라우트와 레이아웃 뼈대 만들기 =====
  // 데이터(projects.js)는 각 페이지가 직접 import 해서 써요. 그래서 App은 주소 연결만 해요.
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        {/* ===== Step 8. 404 페이지와 반응형 다듬기 ===== */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
