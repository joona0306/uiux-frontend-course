// globals.css 에는 Day 08·16에서 쓴 상품 앱 CSS(product-app.css)를 그대로 넣었어요.
import type { Metadata } from 'next';
import './globals.css';
// Day 23 에서 만든 찜 목록(Context). 모든 페이지가 같은 찜 목록을 봐요.
import { getProducts } from '@/lib/products';
import WishProvider from '@/context/WishProvider';
// ===== Step 1. 상품 상세 페이지 만들기 =====
import './shop.css';

export const metadata: Metadata = {
  // ===== Step 3. 상세 메타데이터와 미리 만들기 =====
  // %s 자리에 각 페이지의 title 이 들어가요 (Day 22 Step 10)
  title: {
    default: 'MY SHOP',
    template: '%s | MY SHOP',
  },
  description: 'Next.js로 다시 만든 상품 카드 목록 앱',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const products = await getProducts();
  const initialWishIds = products.filter((product) => product.liked).map((product) => product.id);

  return (
    <html lang="ko">
      <body>
        <WishProvider initialWishIds={initialWishIds}>{children}</WishProvider>
      </body>
    </html>
  );
}
