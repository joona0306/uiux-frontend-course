// ===== Step 4. 우리 가게 404 페이지 =====
// notFound() 를 부른 곳(없는 상품)과, 어떤 폴더와도 안 맞는 주소에서 보여요.
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>
      <section className="page">
        <h2>찾으시는 페이지가 없어요</h2>
        <p>주소를 다시 확인하거나 상품 목록에서 골라 보세요.</p>
        <Link className="back-link" href="/">
          ← 상품 목록으로
        </Link>
      </section>
    </>
  );
}
