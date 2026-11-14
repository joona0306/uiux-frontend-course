// Day 21 기본 과제 정답 — About 페이지
// TODO 5-1. Link 를 쓰려면 파일마다 맨 위에서 불러와야 해요.
import Link from 'next/link';

export default function AboutPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">About</h1>
      <p className="mt-4 text-zinc-600">
        시각디자인을 공부했고, 지금은 UIUX 과정에서 코드를 배우고 있어요.
      </p>
      <ul className="mt-6 list-disc pl-5 text-zinc-700">
        <li>Figma로 화면 설계하기</li>
        <li>HTML·CSS·JavaScript</li>
        <li>React와 Next.js</li>
      </ul>
      {/* TODO 5-2. Link 에도 className 을 줄 수 있어요. 메뉴뿐 아니라 본문 속 링크도 Link */}
      <Link href="/contact" className="mt-8 inline-block text-blue-600 underline">
        함께 일하고 싶다면 연락 주세요 →
      </Link>
    </section>
  );
}
