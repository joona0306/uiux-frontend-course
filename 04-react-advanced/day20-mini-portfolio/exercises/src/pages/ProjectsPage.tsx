// /projects — 프로젝트 목록 페이지
import { projects } from '../data/projects.ts';
import ProjectCard from '../components/ProjectCard.tsx';

function ProjectsPage() {
  // TODO 5. 제목(Projects), 프로젝트 개수, 그리고 projects를 map 해서 ProjectCard 목록을 그리세요.
  //   - key 는 project.slug (겹치지 않는 값)
  //   - 모바일: 세로로 쌓기 → md 이상: 가로로 나란히 (Day 19 Step 7)
  return (
    <section>
      <h1>Projects</h1>
      <p>프로젝트 데이터 {projects.length}개가 준비되어 있어요.</p>
      <ul>
        <ProjectCard project={projects[0]} />
      </ul>
    </section>
  );
}

export default ProjectsPage;
