// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
// 질문: "Next.js 프로젝트 상세 페이지를 만들어 줘. 사진·제목·요약을 보여 주고 좋아요 버튼도 달아 줘"
// (이 폴더의 page.tsx 와 LikeButtonDraft.tsx 는 짝이에요. 같은 폴더에 함께 복사해요.)
import Image from 'next/image';
import { projects } from '@/data/projects';
import LikeButtonDraft from './LikeButtonDraft';

export default function DraftDetailPage(props: any) {
  const project = projects.find((item) => item.slug === props.params.slug);

  return (
    <article>
      <Image src={project.thumbnail} alt={project.title} className="w-full rounded-xl" />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <LikeButtonDraft title={project.title} />
    </article>
  );
}
