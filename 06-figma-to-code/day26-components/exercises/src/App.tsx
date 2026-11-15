// TODO 6 에서 아래 두 줄의 맨 앞 // 를 지워요. (아직 안 쓰는 import 는 TypeScript 가 빨간 줄을 그어서 꺼 두었어요.)
// import { projects } from './data/projects.ts';
// import ProjectCard from './components/ProjectCard.tsx';

function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface p-md md:px-lg">
        <h1 className="text-title font-bold">나의 프로젝트</h1>
      </header>

      <main className="mx-auto max-w-6xl gap-md p-md lg:p-lg">
        {/* TODO 6. 맨 위 두 줄의 // 를 지우고, projects 를 map 으로 돌려 ProjectCard 를 그리세요.
            key 는 project.slug, props 는 title·summary·tags·thumbnail 네 개 */}

      </main>
      {/* TODO 7. 위 <main> 의 className 끝에 반응형 격자 클래스를 더하세요.
          모바일 프레임 1열 → md(768px 이상) 2열 → lg(1024px 이상) 3열
          힌트: grid grid-cols-1 sm:grid-cols-? lg:grid-cols-? (Step 8과 같은 기준: 640px 이상 2열) */}
    </div>
  );
}

export default App;
