// ===== Step 2. 레이아웃과 지금 메뉴 표시 =====
// 주소 "/" 의 화면. 클릭해서 바뀌는 게 없으니 서버 컴포넌트예요.
import Link from 'next/link';

export default function HomePage() {
  return (
    <section>
      <p className="text-sm font-bold text-blue-600">NEXT.JS REVIEW</p>
      <h1 className="mt-2 text-4xl font-bold">Day 21~24 다시 보기</h1>
      <Link href="/projects" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        프로젝트 보기
      </Link>
    </section>
  );
}
