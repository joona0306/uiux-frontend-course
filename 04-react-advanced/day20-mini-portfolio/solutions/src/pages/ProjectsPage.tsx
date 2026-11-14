// /projects — 프로젝트 목록 + 도전 과제 ① 태그로 거르기
import { useState } from 'react';
import { projects } from '../data/projects.ts';
import ProjectCard from '../components/ProjectCard.tsx';

// 도전 ①. 모든 프로젝트의 태그를 겹치지 않게 모아요. (페이지 밖에서 한 번만 계산)
const allTags = ['전체'];
projects.forEach((project) => {
  project.tags.forEach((tag) => {
    if (!allTags.includes(tag)) {
      allTags.push(tag);
    }
  });
});

function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState('전체');

  // Day 16 카테고리 필터와 같은 모양. tags가 배열이라 includes로 "들어 있나?"를 물어요.
  const visibleProjects = projects.filter(
    (project) => selectedTag === '전체' || project.tags.includes(selectedTag),
  );

  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2 text-gray-500">지금까지 작업한 프로젝트 {projects.length}개</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
              selectedTag === tag
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-300 bg-white hover:bg-gray-100'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* 모바일: 세로로 쌓기 → md(768px) 이상: 가로로 나란히 */}
      <ul className="mt-8 flex flex-col gap-6 md:flex-row">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </section>
  );
}

export default ProjectsPage;
