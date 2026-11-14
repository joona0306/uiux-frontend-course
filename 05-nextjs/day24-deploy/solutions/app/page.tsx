// ===== Step 1. 브랜드 색을 테마로 등록하기 =====
// text-blue-600 → text-brand : 색을 바꾸고 싶으면 globals.css 한 곳만 고치면 돼요.
// app/page.tsx → 주소 "/" (홈) 에 보이는 화면
export default function HomePage() {
  return (
    <section>
      <p className="text-sm font-bold text-brand">UIUX DESIGNER</p>
      <h1 className="mt-2 text-4xl font-bold">안녕하세요, 민지입니다.</h1>
      <p className="mt-4 text-zinc-600">
        사용자의 불편을 찾아 화면으로 해결하는 디자이너입니다.
      </p>
    </section>
  );
}
