// ===== Step 1. 프로젝트 데이터 넣기 =====
// data/projects.ts 는 Day 20과 같은 공통 데이터 파일(docs/shared/projects.ts)을 복사하고,
// 맨 위 import 줄의 './types' 만 '@/types' 로 고쳤어요. 타입 파일 types.ts 는 프로젝트 맨 위에 복사해 뒀어요.

// ===== Step 2. 목록 페이지에 카드 그리기 =====
import Link from 'next/link';
import { projects } from '@/data/projects';
// ===== Step 8. 목록 카드에도 이미지 넣기 =====
import Image from 'next/image';
// ===== Step 10. 페이지마다 제목 달기 =====
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
};

// ===== Step 13. 고른 태그를 주소(URL)에 담기 =====
// 태그 목록 — projects 의 모든 tags 를 한 줄로 펴고(flatMap), 겹치는 건 한 번만(Set)
const allTags = [...new Set(projects.flatMap((project) => project.tags))];

// PageProps<'/projects'> → 이 페이지가 받는 값. searchParams(주소의 ? 뒤)도 params 처럼 Promise 예요
export default async function ProjectsPage(props: PageProps<'/projects'>) {
  const { tag } = await props.searchParams; // /projects?tag=모바일 → tag 는 '모바일'
  // tag 의 타입은 string | string[] | undefined → 글자일 때만 쓰도록 좁혀요
  const selectedTag = typeof tag === 'string' ? tag : undefined;
  const visibleProjects = selectedTag
    ? projects.filter((project) => project.tags.includes(selectedTag))
    : projects;

  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <nav className="mt-6 flex flex-wrap gap-2 text-sm">
        <Link
          href="/projects"
          className={selectedTag ? 'rounded-full bg-white px-3 py-1' : 'rounded-full bg-blue-600 px-3 py-1 text-white'}
        >
          전체
        </Link>
        {allTags.map((name) => (
          <Link
            key={name}
            href={{ pathname: '/projects', query: { tag: name } }}
            className={name === selectedTag ? 'rounded-full bg-blue-600 px-3 py-1 text-white' : 'rounded-full bg-white px-3 py-1'}
          >
            {name}
          </Link>
        ))}
      </nav>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <li key={project.slug}>
            {/* 카드 전체를 Link 로 감싸서 어디를 눌러도 상세로 가요 */}
            <Link
              href={`/projects/${project.slug}`}
              className="block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
            >
              {/* Step 8 */}
              <Image
                src={project.thumbnail}
                alt={project.title}
                width={600}
                height={400}
                className="h-40 w-full bg-zinc-200 object-cover"
              />
              <div className="p-4">
                <h2 className="font-bold">{project.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{project.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
