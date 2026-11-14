// Day 21 기본 과제 정답 — Contact 페이지
// app/contact/page.tsx 에 두었기 때문에 주소는 "/contact" 가 돼요. (폴더 이름 = 주소)

// TODO 1. page.tsx 는 반드시 컴포넌트 하나를 export default 해야 화면에 나와요.
export default function ContactPage() {
  return (
    // TODO 2. 다른 페이지와 같은 제목 스타일을 써서 사이트 전체의 일관성을 지켜요.
    <section>
      <h1 className="text-3xl font-bold">Contact</h1>
      {/* TODO 3. 연락처처럼 같은 종류가 나열되면 목록(ul/li)으로 */}
      <ul className="mt-6 space-y-2 text-zinc-700">
        <li>이메일: minji@example.com</li>
        <li>인스타그램: @minji.design</li>
      </ul>
    </section>
  );
}
