// Day 20 정답 예시 — 기본 가이드(Step 1~8) + 도전 과제 2개(태그 필터, 다른 프로젝트)
// 이름·소개 글은 예시예요. 여러분 것으로 바꿔 쓰세요.
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProjectsPage from './pages/ProjectsPage.tsx';
import ProjectDetailPage from './pages/ProjectDetailPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

function App() {
  // ===== Step 3. 라우트와 레이아웃 뼈대 만들기 =====
  // 데이터(projects.ts)는 각 페이지가 직접 import 해서 써요. 그래서 App은 주소 연결만 해요.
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
