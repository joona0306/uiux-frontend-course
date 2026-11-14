// 서버 컴포넌트: 데이터를 불러와 카드 목록을 완성해서 보내요.
// TODO 4-2. 태그 거르기를 위해, 아래 <ul> ... </ul> 덩어리를 components/ProjectList.tsx 로 옮기고
//   이 자리에는 <ProjectList projects={projects} /> 한 줄만 남기세요. (import 도 바꾸기)
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
            >
              {/* public/images 의 사진(문자열 주소)이라 width·height 가 꼭 필요해요 (원본 600×400) */}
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
