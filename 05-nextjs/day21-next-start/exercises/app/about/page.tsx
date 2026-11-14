// Day 21 기본 과제 — About 페이지에서 Contact로 가는 링크
// 덮어쓰지 말고 옆에 열어 두세요. TODO 5-1, 5-2 자리를 보고 내 app/about/page.tsx 의 같은 자리에 코드를 추가해요.

// TODO 5-1. 맨 위(이 줄 바로 아래)에 Link 를 불러오는 import 줄을 쓰세요.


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
      {/* TODO 5-2. 여기에 /contact 로 가는 Link 를 넣으세요. 글자: 함께 일하고 싶다면 연락 주세요 → */}
      {/*   className="mt-8 inline-block text-blue-600 underline" 를 주면 링크처럼 보여요. */}

    </section>
  );
}
