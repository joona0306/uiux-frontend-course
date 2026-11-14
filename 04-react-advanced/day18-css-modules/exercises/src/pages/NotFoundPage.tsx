// 어떤 Route와도 맞지 않는 주소(예: /hello)로 오면 이 페이지가 보여요.
import { Link } from 'react-router';
// TODO 5. NotFoundPage.module.css 파일을 새로 만들어 .page { padding: 40px 24px; text-align: center; } 를 넣고,
//   여기서 import 해서 section의 className을 styles.page 로 바꾸세요.


function NotFoundPage() {
  return (
    <section className="page">
      <h2>404 — 페이지를 찾을 수 없어요</h2>
      <p>주소를 다시 확인해 주세요.</p>
      <Link to="/">홈으로 가기</Link>
    </section>
  );
}

export default NotFoundPage;
