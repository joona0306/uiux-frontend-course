// ===== Step 6. 불러오는 중 화면 — loading.tsx =====
// 같은 폴더의 page.tsx 가 준비되는 동안 이 화면을 먼저 보여 줘요. (Next.js 가 page 를 Suspense 로 감싸 줘요)
export default function Loading() {
  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>
      <p className="result-count">검색하는 중...</p>
    </>
  );
}
