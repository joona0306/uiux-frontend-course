// ===== Step 2. 프로젝트 데이터 넣기 =====
// export const projects 로 내보냈으니 { } 로 이름을 맞춰 가져와요. (Day 07)
import { projects } from '../data/projects.ts';
import ProjectCard from '../components/ProjectCard.tsx';

// ===== Step 4. 프로젝트 목록 페이지 만들기 =====
function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2 text-gray-500">지금까지 작업한 프로젝트 {projects.length}개</p>

      {/* ===== Step 8. 404 페이지와 반응형 다듬기 ===== */}
      {/* 모바일: 세로로 쌓기 → md(768px) 이상: 가로로 나란히 */}
      <ul className="mt-8 flex flex-col gap-6 md:flex-row">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </section>
  );
}

export default ProjectsPage;
