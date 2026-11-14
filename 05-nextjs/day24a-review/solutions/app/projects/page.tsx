// TODO 4 정답 — 페이지(서버)는 데이터를 읽어 넘기기만, 거르기는 ProjectList(클라이언트)가
import { projects } from '@/data/projects';
import ProjectList from '@/components/ProjectList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      {/* 배열·객체·글자는 서버 → 클라이언트로 넘길 수 있어요 */}
      <ProjectList projects={projects} />
    </section>
  );
}
