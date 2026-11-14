// ===== Step 4. Routes와 Route로 주소 연결하기 =====
// ===== Step 5. Link로 페이지 이동하기 =====
import { Link } from 'react-router';

function AboutPage() {
  return (
    <section className="page">
      <h2>MY SHOP 소개</h2>
      <p>매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
      {/* a 태그 대신 Link: 페이지를 새로 받지 않고 화면만 바꿔요 */}
      <Link to="/">상품 보러 가기 →</Link>
    </section>
  );
}

export default AboutPage;
