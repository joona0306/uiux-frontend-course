// 폴더 이름 [slug] → /projects/아무거나 주소가 모두 이 파일로 와요.
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';

// "이런 slug 들이 있어요" 를 알려 주면 npm run build 때 상세 페이지를 미리 만들어 둬요.
export function generateStaticParams(): { slug: string }[] {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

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
  // params 는 바로 쓸 수 없고 await 로 꺼내요
  const { slug } = await props.params;

  // 주소의 slug 와 같은 slug 를 가진 프로젝트 하나 찾기 (Project | undefined)
  const project = projects.find((item) => item.slug === slug);

  // 못 찾으면(undefined) 404 화면을 보여 주고 여기서 멈춰요 → 아래에서 project 는 Project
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
    </article>
  );
}
