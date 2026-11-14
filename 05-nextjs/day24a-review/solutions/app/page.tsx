// 주소 "/" 의 화면. 클릭해서 바뀌는 게 없으니 서버 컴포넌트예요.
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';

export default function HomePage() {
  // TODO 3. 첫 번째 프로젝트를 대표 작업으로
  const featured = projects[0];

  return (
    <section>
      <p className="text-sm font-bold text-blue-600">NEXT.JS REVIEW</p>
      <h1 className="mt-2 text-4xl font-bold">Day 21~24 다시 보기</h1>
      <Link href="/projects" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        프로젝트 보기
      </Link>

      {/* TODO 3. 대표 작업 카드 — 상세로 연결 */}
      <h2 className="mt-12 text-xl font-bold">대표 작업</h2>
      <Link
        href={`/projects/${featured.slug}`}
        className="mt-4 block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
      >
        <Image
          src={featured.thumbnail}
          alt={featured.title}
          width={600}
          height={400}
          className="h-48 w-full bg-zinc-200 object-cover"
        />
        <p className="p-4 font-bold">{featured.title}</p>
      </Link>
    </section>
  );
}
