// ===== Step 4. 상세 페이지 — useParams와 Number =====
// 주소가 /products/3 이면 useParams() 가 { id: '3' } 을 돌려줘요. 값은 항상 "문자열"이에요.
import { useParams, Link } from 'react-router';
import products from '../data/products.json';
import PriceTag from '../components/PriceTag.jsx';

function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section>
        <h2 className="mb-2 text-2xl font-bold">상품을 찾을 수 없어요</h2>
        <p className="mb-4 text-gray-600">{id}번 상품은 없어요.</p>
        <Link className="text-blue-600 hover:underline" to="/">
          ← 목록으로
        </Link>
      </section>
    );
  }

  return (
    // 모바일 세로 → 768px(md) 이상 가로
    <section className="flex flex-col gap-8 md:flex-row">
      <img className="w-full max-w-100 rounded-xl bg-gray-200" src={product.image} alt={product.name} />
      <div className="flex flex-col items-start gap-3">
        <span className="text-xs text-gray-500">{product.category}</span>
        <h2 className="text-[28px] font-bold">{product.name}</h2>
        <PriceTag price={product.price} />
        <Link className="text-gray-500 hover:underline" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
