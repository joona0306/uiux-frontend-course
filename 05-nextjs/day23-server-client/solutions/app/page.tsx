// ===== Step 3. 페이지에 상품 목록 그리기 =====
// page.tsx 는 기본이 "서버 컴포넌트" → async 를 붙이고 await 로 데이터를 기다릴 수 있어요.
import { getProducts } from '@/lib/products';
// ===== Step 7. 페이지와 필터 연결하기 =====
import ProductBrowser from '@/components/ProductBrowser';

export default async function HomePage() {
  const products = await getProducts(); // Promise<Product[]> 를 await → products 는 Product[] (추론)

  // 서버 컴포넌트의 console.log 는 터미널(npm run dev 를 켠 곳)에 찍혀요
  console.log('상품 개수:', products.length);

  // Step 7: 데이터는 서버에서 읽고, 클릭·입력이 필요한 화면은 클라이언트 컴포넌트에 props 로 넘겨요
  return <ProductBrowser products={products} />;
}
