// globals.css 에는 Day 08·16에서 쓴 상품 앱 CSS(product-app.css)를 그대로 넣었어요.
import './globals.css';
// ===== Step 1. 상품 상세 페이지 만들기 =====
import './shop.css';

export const metadata = {
  // ===== Step 3. 상세 메타데이터와 미리 만들기 =====
  // %s 자리에 각 페이지의 title 이 들어가요 (Day 22 Step 10)
  title: {
    default: 'MY SHOP',
    template: '%s | MY SHOP',
  },
  description: 'Next.js로 다시 만든 상품 카드 목록 앱',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
