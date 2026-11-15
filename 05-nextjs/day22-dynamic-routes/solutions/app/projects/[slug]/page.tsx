// Day 22 기본 과제(TODO 1, 2) + 도전 과제(이전/다음 링크) 정답
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import type { Project } from '@/types';
// TODO 1-1. Link 는 쓰는 파일마다 import 해야 해요.
import Link from 'next/link';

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

  // 도전 과제: find 대신 findIndex 로 "몇 번째인지"를 먼저 구하면
  // 지금 프로젝트와 이전·다음 프로젝트를 모두 꺼낼 수 있어요.
  const index = projects.findIndex((item) => item.slug === slug);

  // 못 찾으면 findIndex 는 -1 을 돌려줘요.
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  // 배열 밖 번호를 꺼내면 undefined → 타입에도 "없을 수 있음"을 적어 둬요
  const prevProject: Project | undefined = projects[index - 1]; // 첫 번째면 projects[-1] → undefined
  const nextProject: Project | undefined = projects[index + 1]; // 마지막이면 배열 밖 → undefined

  return (
    <article>
      {/* TODO 1-2. 사이트 안 이동이므로 Link. 사진보다 위에 둬야 바로 눈에 띄어요. */}
      <Link href="/projects" className="text-sm text-zinc-500 hover:text-zinc-900">
        ← 목록으로
      </Link>
      <Image
        src={project.thumbnail}
        alt={project.title}
        width={600}
        height={400}
        className="mt-4 w-full rounded-xl bg-zinc-200"
      />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>

      {/* TODO 2. 배열 → 목록은 map. 태그 글자는 겹치지 않으니 key 로 그대로 써요. */}
      {/* project.tags 는 string[] 라서 tag 는 string 으로 추론돼요 */}
      <ul className="mt-3 flex gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">
            {tag}
          </li>
        ))}
      </ul>

      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <p className="mt-6 leading-7">{project.description}</p>

      {/* 도전 과제: undefined 이면 && 뒤를 그리지 않아요 (조건부 렌더링) */}
      <nav className="mt-12 flex justify-between border-t border-zinc-200 pt-6 text-sm">
        <div>
          {prevProject && (
            <Link href={`/projects/${prevProject.slug}`} className="hover:text-blue-600">
              ← 이전 프로젝트 {prevProject.title}
            </Link>
          )}
        </div>
        <div>
          {nextProject && (
            <Link href={`/projects/${nextProject.slug}`} className="hover:text-blue-600">
              다음 프로젝트 → {nextProject.title}
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
