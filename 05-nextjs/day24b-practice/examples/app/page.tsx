// 주소 "/" — 서버 컴포넌트에서 데이터를 읽어 클라이언트 컴포넌트(ProductBrowser)에 넘겨요. (Day 23)
import { getProducts } from '@/lib/products';
import ProductBrowser from '@/components/ProductBrowser';

export default async function HomePage() {
  const products = await getProducts();

  return <ProductBrowser products={products} />;
}
