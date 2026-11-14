// Day 22 기본 과제(TODO 3, 4) 정답 — 홈의 "대표 작업" 카드
import Link from 'next/link';
// TODO 3. 데이터 파일 하나를 여러 페이지가 같이 불러 써요. 고칠 곳이 한 군데라 편해요.
import { projects } from '@/data/projects';

export default function HomePage() {
  // TODO 4-1. 배열의 첫 번째는 [0]
  const featured = projects[0];

  return (
    <section>
      <p className="text-sm font-bold text-blue-600">UIUX DESIGNER</p>
      <h1 className="mt-2 text-4xl font-bold">안녕하세요, 민지입니다.</h1>
      <p className="mt-4 text-zinc-600">
        사용자의 불편을 찾아 화면으로 해결하는 디자이너입니다.
      </p>

      <h2 className="mt-12 text-xl font-bold">대표 작업</h2>
      {/* TODO 4-2. 상세 주소는 목록 페이지와 같은 규칙: /projects/ + slug */}
      <Link
        href={`/projects/${featured.slug}`}
        className="mt-4 block rounded-xl bg-white p-6 shadow-sm hover:shadow-md"
      >
        <h3 className="font-bold">{featured.title}</h3>
        <p className="mt-1 text-sm text-zinc-600">{featured.summary}</p>
      </Link>
    </section>
  );
}
