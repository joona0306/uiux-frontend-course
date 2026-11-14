import { Link } from 'react-router';
// ===== Step 2. 첫 CSS Module 만들기 =====
// .module.css 파일을 import 하면 { page: '_page_...', productName: '_productName_...' } 같은 객체가 와요.
import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <section className={styles.page}>
      <h2>MY SHOP 소개</h2>
      <p>매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
      {/* ===== Step 1. 전역 CSS 이름 충돌 겪어 보기 ===== */}
      {/* 처음엔 className="product-name" 이었어요. 목록 카드의 상품 이름까지 빨갛게 변했죠. */}
      <p>
        이번 주 추천 상품: <span className={styles.productName}>린넨 셔츠</span>
      </p>
      <Link to="/">상품 보러 가기 →</Link>
    </section>
  );
}

export default AboutPage;
