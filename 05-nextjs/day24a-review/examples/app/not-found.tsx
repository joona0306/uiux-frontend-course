// ===== Step 6. 404 페이지와 빌드 확인 =====
// notFound() 를 부른 곳, 그리고 어떤 폴더와도 안 맞는 주소에서 이 화면이 보여요. (layout 안쪽이라 헤더는 그대로)
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-zinc-300">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        홈으로 가기
      </Link>
    </section>
  );
}
