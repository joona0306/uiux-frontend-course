// Day 19 기본 과제 정답 — TODO 7
import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="px-6 py-10 text-center">
      {/* Preflight가 h2의 크기·굵기를 지웠으니 직접 정해 줘요 */}
      <h2 className="mb-2 text-2xl font-bold">404 — 페이지를 찾을 수 없어요</h2>
      <p>주소를 다시 확인해 주세요.</p>
      <Link className="text-blue-600 hover:underline" to="/">
        홈으로 가기
      </Link>
    </section>
  );
}

export default NotFoundPage;
