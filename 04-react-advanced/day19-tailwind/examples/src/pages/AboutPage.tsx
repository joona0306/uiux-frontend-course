import { Link } from 'react-router';
// Day 18에서 만든 CSS Module은 그대로 써요. CSS Module과 Tailwind는 한 프로젝트에서 함께 쓸 수 있어요.
import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <section className={styles.page}>
      {/* ===== Step 2. Tailwind 불러오고 첫 클래스 써 보기 ===== */}
      <h2 className="mb-4 text-3xl font-bold text-blue-600">MY SHOP 소개</h2>
      <p>매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
      <p>
        이번 주 추천 상품: <span className={styles.productName}>린넨 셔츠</span>
      </p>
      <Link to="/">상품 보러 가기 →</Link>
    </section>
  );
}

export default AboutPage;
