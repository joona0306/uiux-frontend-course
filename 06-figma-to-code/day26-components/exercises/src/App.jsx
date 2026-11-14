import { projects } from './data/projects.js';
import ProjectCard from './components/ProjectCard.jsx';

function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface p-md md:px-lg">
        <h1 className="text-title font-bold">나의 프로젝트</h1>
      </header>

      <main className="mx-auto max-w-6xl gap-md p-md lg:p-lg">
        {/* TODO 6. projects 를 map 으로 돌려 ProjectCard 를 그리세요.
            key 는 project.slug, props 는 title·summary·tags·thumbnail 네 개 */}

      </main>
      {/* TODO 7. 위 <main> 의 className 끝에 반응형 격자 클래스를 더하세요.
          모바일 프레임 1열 → md(768px 이상) 2열 → lg(1024px 이상) 3열
          힌트: grid grid-cols-1 md:grid-cols-? lg:grid-cols-? */}
    </div>
  );
}

export default App;
