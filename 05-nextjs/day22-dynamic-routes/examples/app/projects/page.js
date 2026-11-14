// ===== Step 1. 프로젝트 데이터 넣기 =====
// data/projects.js 는 Day 20과 같은 공통 데이터 파일을 그대로 복사해 넣었어요. (직접 고치지 않아요)

// ===== Step 2. 목록 페이지에 카드 그리기 =====
import Link from 'next/link';
import { projects } from '@/data/projects';
// ===== Step 8. 목록 카드에도 이미지 넣기 =====
import Image from 'next/image';

// ===== Step 10. 페이지마다 제목 달기 =====
export const metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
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
