// 어떤 Route와도 맞지 않는 주소(예: /hello)로 오면 이 페이지가 보여요.
import { Link } from 'react-router';

function NotFoundPage() {
  return (
    // TODO 7. 404 페이지를 Tailwind로
    //   section: 위아래 40px, 좌우 24px, 가운데 정렬 글자
    //   h2     : 24px, 굵게, 아래 여백 8px
    //   Link   : 파란 글자(blue-600), 마우스를 올리면 밑줄
    <section className="page">
      <h2>404 — 페이지를 찾을 수 없어요</h2>
      <p>주소를 다시 확인해 주세요.</p>
      <Link to="/">홈으로 가기</Link>
    </section>
  );
}

export default NotFoundPage;
