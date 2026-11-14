// 프로젝트 1개 = 카드 1개. props로 project 하나를 받아요.
import type { Project } from '../types.ts';

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  // TODO 4. 카드를 만드세요.
  //   - <li> 안에 Link(to = /projects/슬러그) → 그 안에 썸네일(img), 제목(title), 한 줄 소개(summary), 태그 목록(tags)
  //   - 태그는 배열이라 map 으로 작은 둥근 배지(li)를 여러 개 그려요. key는 tag 글자 자체를 써도 돼요.
  //   - 카드에 마우스를 올리면 살짝 떠오르게 (Day 19 Step 5)
  return <li>{project.title}</li>;
}

export default ProjectCard;
