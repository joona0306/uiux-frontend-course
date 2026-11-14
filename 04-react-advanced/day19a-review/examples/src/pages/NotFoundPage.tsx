// ===== Step 6. 404 페이지 =====
// 위의 어떤 Route 와도 맞지 않는 주소(예: /hello, /products/3/abc)로 오면 이 페이지가 보여요.
import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="py-10 text-center">
      <p className="text-6xl font-bold text-gray-300">404</p>
      <h2 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h2>
      <Link
        className="mt-6 inline-block rounded-full bg-gray-900 px-5 py-2 text-white hover:bg-gray-700"
        to="/"
      >
        홈으로 가기
      </Link>
    </section>
  );
}

export default NotFoundPage;
