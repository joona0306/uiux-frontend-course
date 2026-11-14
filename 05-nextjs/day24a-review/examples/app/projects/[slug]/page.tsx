// ===== Step 4. 상세 페이지 — await params와 notFound =====
// 폴더 이름 [slug] → /projects/아무거나 가 모두 이 파일로 와요.
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects } from '@/data/projects';
// ===== Step 5. 클라이언트 컴포넌트 — 좋아요 버튼 =====
import LikeButton from '@/components/LikeButton';

// npm run build 때 이 slug 들로 상세 페이지를 미리 만들어 둬요 (● SSG)
export function generateStaticParams(): { slug: string }[] {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// 탭 제목도 데이터로 — 본문과 같은 방법(await params → find → notFound)
export async function generateMetadata(
  props: PageProps<'/projects/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage(props: PageProps<'/projects/[slug]'>) {
  // params 는 Promise → await 로 꺼내요 (Next.js 15부터)
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  // notFound() 뒤로는 project 가 undefined 일 수 없어요 (좁히기)
  if (!project) {
    notFound();
  }

  return (
    <article>
      <Image
        src={project.thumbnail}
        alt={project.title}
        width={600}
        height={400}
        className="w-full rounded-xl bg-zinc-200"
      />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <p className="mt-6 leading-7">{project.description}</p>
      {/* ===== Step 5. 클라이언트 컴포넌트 — 좋아요 버튼 ===== */}
      {/* 서버 → 클라이언트로는 글자·숫자·참거짓 같은 값만 넘겨요 (함수는 못 넘겨요) */}
      <LikeButton title={project.title} />
    </article>
  );
}
