// Day 22 기본 과제 — 상세 페이지 다듬기
// 옆에 열어 두고, TODO 자리를 보고 내 app/projects/[slug]/page.tsx 의 같은 자리에 코드를 추가하세요. (덮어쓰면 내가 바꾼 내용이 사라져요)
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
// TODO 2-1. "목록으로" 링크를 만들 거예요. 이 줄 바로 아래에 Link 를 불러오는 import 줄을 쓰세요.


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
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article>
      {/* TODO 2-2. 여기(사진 위)에 /projects 로 가는 Link 를 넣으세요. 글자: ← 목록으로 */}
      {/*   내 파일의 사진 className 앞에도 mt-4 를 더하면 링크와 사진 사이에 간격이 생겨요. */}
      {/*   className="text-sm text-zinc-500 hover:text-zinc-900" 를 주면 작은 회색 링크가 돼요. */}

      <Image
        src={project.thumbnail}
        alt={project.title}
        width={600}
        height={400}
        className="mt-4 w-full rounded-xl bg-zinc-200"
      />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>

      {/* TODO 1. project.tags 배열을 map 으로 돌려 태그를 하나씩 <li> 로 보여 주세요. */}
      {/*   - 바깥은 <ul className="mt-3 flex gap-2">                                      */}
      {/*   - 각 태그는 <li key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700"> */}
      {/*   project.tags 는 string[] 이라 tag 의 타입은 따로 안 적어도 돼요(추론).            */}

      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <p className="mt-6 leading-7">{project.description}</p>
    </article>
  );
}
