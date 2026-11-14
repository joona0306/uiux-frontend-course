// ===== Step 8. 404 페이지와 반응형 다듬기 =====
import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="py-10 text-center">
      <h1 className="text-2xl font-bold">404 — 페이지를 찾을 수 없어요</h1>
      <Link className="mt-4 inline-block text-blue-600 hover:underline" to="/">
        Home으로 가기
      </Link>
    </section>
  );
}

export default NotFoundPage;
