// 어떤 Route와도 맞지 않는 주소(예: /hello)로 오면 이 페이지가 보여요.
import { Link } from 'react-router';
// TODO 5. 상세 페이지의 .page와 이름이 같지만, 파일이 다르니 서로 다른 class가 돼요.
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <section className={styles.page}>
      <h2>404 — 페이지를 찾을 수 없어요</h2>
      <p>주소를 다시 확인해 주세요.</p>
      <Link to="/">홈으로 가기</Link>
    </section>
  );
}

export default NotFoundPage;
