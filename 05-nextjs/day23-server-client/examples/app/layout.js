// ===== Step 1. 상품 데이터·CSS·사진 넣기 =====
// globals.css 에는 Day 08·16에서 쓴 상품 앱 CSS(product-app.css)를 그대로 넣었어요.
import './globals.css';

export const metadata = {
  title: 'MY SHOP',
  description: 'Next.js로 다시 만든 상품 카드 목록 앱',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
