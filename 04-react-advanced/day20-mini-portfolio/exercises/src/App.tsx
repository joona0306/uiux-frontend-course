// Day 20 시작 파일 — 설치(Step 1)와 데이터 넣기(Step 2)까지 되어 있어요.
// TODO 1~9를 순서대로 채우면 포트폴리오 사이트가 완성돼요. 막히면 README의 단계별 힌트를 보세요.
// TODO 3. 맨 위에 import { Routes, Route } from 'react-router'; 줄을 추가하세요. (아래 Routes·Route를 쓰려면 필요해요)
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProjectsPage from './pages/ProjectsPage.tsx';
import ProjectDetailPage from './pages/ProjectDetailPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import Layout from './components/Layout.tsx';

function App() {
  // TODO 3. (TODO 2의 Layout을 먼저 끝내고 오세요)
  //   <Routes> 안에 Layout 라우트(path 없음)를 두고, 그 안에 5개의 Route를 만드세요.
  //   /                → HomePage
  //   /about           → AboutPage
  //   /projects        → ProjectsPage
  //   /projects/:slug  → ProjectDetailPage
  //   *                → NotFoundPage
  //   아래 임시 return 은 지우고 그 자리에 쓰세요.
  return (
    <>
      <Layout />
      <HomePage />
    </>
  );
}

export default App;
