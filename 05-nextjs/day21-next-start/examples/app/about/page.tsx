// ===== Step 3. About 페이지 만들기 =====
// app/about/page.tsx → 주소 "/about"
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
