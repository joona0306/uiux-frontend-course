// AI 초안을 고친 정답 — 고친 줄마다 "고침 n" 표시를 달았어요. (정답.md 의 표와 같은 번호)
// (page.tsx 와 LikeButtonDraft.tsx 는 짝이에요. 같은 폴더 app/draft/[slug]/ 에 함께 복사해요.)
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import LikeButtonDraft from './LikeButtonDraft';

// 고침 1: any 대신 PageProps, 그리고 async 함수 + await props.params (params 는 Promise)
export default async function DraftDetailPage(props: PageProps<'/draft/[slug]'>) {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  // 고침 2: find 는 못 찾으면 undefined — 쓰기 전에 notFound() 로 걸러요 (이후 project 는 Project 로 좁혀져요)
  if (!project) {
    notFound();
  }

  return (
    <article>
      {/* 고침 4: next/image 는 width·height 가 꼭 필요해요 */}
      <Image
        src={project.thumbnail}
        alt={project.title}
        width={600}
        height={400}
        className="w-full rounded-xl"
      />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <LikeButtonDraft title={project.title} />
    </article>
  );
}
