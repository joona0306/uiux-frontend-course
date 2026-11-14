// Day 22 기본 과제 — 홈에 "대표 작업" 카드 넣기
// 옆에 열어 두고, TODO 자리를 보고 내 app/page.tsx 의 같은 자리에 코드를 추가하세요. (덮어쓰면 내가 바꾼 내용이 사라져요)
import Link from 'next/link';
// TODO 3. data/projects.ts 에서 projects 를 불러오는 import 줄을 쓰세요.
//   힌트: app/projects/page.tsx 의 import 줄과 똑같아요.


export default function HomePage() {
  // TODO 4-1. projects 배열의 첫 번째 프로젝트를 featured 라는 이름의 상수에 담으세요.


  return (
    <section>
      <p className="text-sm font-bold text-blue-600">UIUX DESIGNER</p>
      <h1 className="mt-2 text-4xl font-bold">안녕하세요, 민지입니다.</h1>
      <p className="mt-4 text-zinc-600">
        사용자의 불편을 찾아 화면으로 해결하는 디자이너입니다.
      </p>

      <h2 className="mt-12 text-xl font-bold">대표 작업</h2>
      {/* TODO 4-2. featured 의 상세 페이지(/projects/슬러그)로 가는 Link 를 만들고, */}
      {/*   안에 featured.title 과 featured.summary 를 보여 주세요.                     */}
      {/*   Link 의 className 예) "mt-4 block rounded-xl bg-white p-6 shadow-sm hover:shadow-md" */}

    </section>
  );
}
