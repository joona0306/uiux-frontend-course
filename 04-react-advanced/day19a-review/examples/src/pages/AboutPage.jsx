// ===== Step 2. 라우트와 레이아웃 =====
import { Link } from 'react-router';

function AboutPage() {
  return (
    <section>
      <h2 className="mb-4 text-3xl font-bold">MY SHOP 소개</h2>
      <p className="mb-6 text-gray-600">매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
      <Link className="text-blue-600 hover:underline" to="/">
        상품 보러 가기 →
      </Link>
    </section>
  );
}

export default AboutPage;
