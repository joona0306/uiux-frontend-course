// TODO 4-1. 태그로 거르는 프로젝트 목록 — 클릭에 반응하니 클라이언트 컴포넌트예요.
//   ① 맨 위 코드 줄에 'use client'; 를 쓰고, useState·Link·Image 를 import 하세요.
//   ② props 로 projects 를 받아요. 받는 값의 모양도 적어요:
//      type ProjectListProps = { projects: Project[] };  (Project 는 import type { Project } from '@/types')
//      function ProjectList({ projects }: ProjectListProps)
//   ③ selectedTag state (처음 '전체' — 글자라서 타입은 추론돼요)
//   ④ 버튼 목록 tags = ['전체'] + 모든 프로젝트의 태그 (for...of 두 번)
//   ⑤ visibleProjects = 전체면 모두, 아니면 project.tags.includes(selectedTag) 인 것
//   ⑥ 버튼 줄(고른 버튼은 'border-zinc-900 bg-zinc-900 text-white') + `${개수}개 프로젝트` + 카드 목록
//      카드 목록은 app/projects/page.tsx 의 <ul> 덩어리를 옮겨 와서 projects.map → visibleProjects.map 으로

export default function ProjectList() {
  return null; // ← 다 채운 뒤 이 줄을 지우세요
}
