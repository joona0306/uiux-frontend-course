// (Day 21에서 만든 파일 — 오늘은 바뀌지 않았어요)
// app/page.tsx → 주소 "/" (홈) 에 보이는 화면
export default function HomePage() {
  return (
    <section>
      <p className="text-sm font-bold text-blue-600">UIUX DESIGNER</p>
      <h1 className="mt-2 text-4xl font-bold">안녕하세요, 민지입니다.</h1>
      <p className="mt-4 text-zinc-600">
        사용자의 불편을 찾아 화면으로 해결하는 디자이너입니다.
      </p>
    </section>
  );
}
