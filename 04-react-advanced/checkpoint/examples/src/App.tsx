// React 점검 워밍업 완성본 — 프로젝트 카드 + 좋아요 개수 (20분)
import { useState } from 'react';
import { projects } from './data/projects.ts';
import ProjectCard from './components/ProjectCard.tsx';

function App() {
  // ===== Step 2. 좋아요를 App 으로 끌어올리기 =====
  // 카드(누르기)와 요약(개수)이 함께 쓰니 공통 부모 App 이 가져요. slug 를 모아 두는 배열이에요.
  const [likedSlugs, setLikedSlugs] = useState<string[]>([]);

  function handleToggleLike(slug: string) {
    if (likedSlugs.includes(slug)) {
      setLikedSlugs(likedSlugs.filter((likedSlug) => likedSlug !== slug));
    } else {
      setLikedSlugs([...likedSlugs, slug]);
    }
  }

  return (
    <div className="page">
      <h1>My Projects</h1>
      {/* ===== Step 2. 좋아요를 App 으로 끌어올리기 ===== */}
      <p className="summary">
        프로젝트 {projects.length}개 · 좋아요 {likedSlugs.length}개
      </p>
      {/* ===== Step 1. 프로젝트 카드 목록 ===== */}
      <ul className="project-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            liked={likedSlugs.includes(project.slug)}
            onToggleLike={handleToggleLike}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
