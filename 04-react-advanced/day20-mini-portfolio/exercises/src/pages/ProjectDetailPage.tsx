// /projects/:slug — 프로젝트 상세 페이지
import { projects } from '../data/projects.ts';

function ProjectDetailPage() {
  // TODO 6. useParams()로 slug를 꺼내고, projects 에서 slug가 같은 프로젝트를 find 하세요.
  //   - 못 찾으면 "프로젝트를 찾을 수 없어요" + 목록으로 가는 Link
  //   - 찾으면 제목, 소개(summary), 태그, 큰 썸네일, 설명(description), "← 프로젝트 목록" 링크
  //   - 힌트: slug는 글자라서 Day 17처럼 Number()가 필요 없어요.
  return <p>TODO 6: 상세 페이지 (프로젝트 {projects.length}개 중 하나)</p>;
}

export default ProjectDetailPage;
