import { useState } from 'react';
import { projects } from './data/projects.js';
import Button from './components/Button.jsx';
import ProjectCard from './components/ProjectCard.jsx';

function App() {
  // 도전 과제 ① 이미지 보이기/숨기기를 화면에서 바꿔 보는 state
  const [showImage, setShowImage] = useState(true);

  return (
    <div className="min-h-screen">
      {/* items-start: 세로로 쌓일 때 버튼이 가로로 늘어나지 않게(Hug) — Day 25의 stretch 함정 */}
      <header className="flex flex-col items-start gap-xs border-b border-border bg-surface p-md md:flex-row md:items-center md:justify-between md:px-lg">
        <h1 className="text-title font-bold">나의 프로젝트</h1>
        <Button variant="secondary" size="sm" onClick={() => setShowImage(!showImage)}>
          {showImage ? '이미지 숨기기' : '이미지 보이기'}
        </Button>
      </header>

      {/* TODO 7. 모바일 1열 → md 2열 → lg 3열 */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-md p-md md:grid-cols-2 lg:grid-cols-3 lg:p-lg">
        {/* TODO 6. key 는 겹치지 않는 값(slug)으로 */}
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            summary={project.summary}
            tags={project.tags}
            thumbnail={project.thumbnail}
            showImage={showImage}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
