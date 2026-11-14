// ===== Step 10. 페이지마다 제목 달기 =====
// layout.tsx 의 template('%s | 민지의 포트폴리오') 의 %s 자리에 'About' 이 들어가요.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
};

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
    </section>
  );
}
