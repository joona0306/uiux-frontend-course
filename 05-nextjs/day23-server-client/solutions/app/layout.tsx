// ===== Step 1. 상품 데이터·CSS·사진 넣기 =====
// globals.css 에는 Day 08·16에서 쓴 상품 앱 CSS(product-app.css)를 그대로 넣었어요.
import type { Metadata } from 'next';
import './globals.css';
// ===== Step 9. 헤더에 찜 개수 보여 주기 =====
import { getProducts } from '@/lib/products';
import WishProvider from '@/context/WishProvider';

export const metadata: Metadata = {
  title: 'MY SHOP',
  description: 'Next.js로 다시 만든 상품 카드 목록 앱',
};

// layout 도 서버 컴포넌트라서 async/await 를 쓸 수 있어요.
export default async function RootLayout({ children }: LayoutProps<'/'>) {
  // 서버에서 읽은 데이터로 "처음 찜 목록(number[])"을 만들어 Provider 에 넘겨요
  const products = await getProducts();
  const initialWishIds = products.filter((product) => product.liked).map((product) => product.id);

  return (
    <html lang="ko">
      <body>
        {/* Provider 는 {children} 만 감싸요. layout 은 서버 컴포넌트로 그대로 두고, 감싸는 부분만 클라이언트예요 */}
        <WishProvider initialWishIds={initialWishIds}>{children}</WishProvider>
      </body>
    </html>
  );
}
