// ===== Step 4. 상세 페이지 — useParams와 Number =====
// 주소가 /products/3 이면 useParams() 가 { id: '3' } 을 돌려줘요. 값은 항상 "문자열"이에요.
import { useParams, Link } from 'react-router';
import { products } from '../data/products.ts';
import PriceTag from '../components/PriceTag.tsx';
import { useCartStore } from '../store/cartStore.ts';

function ProductDetailPage() {
  const { id } = useParams<'id'>();
  // ===== Step 7. Zustand로 같은 장바구니 만들어 보기 =====
  const addToCart = useCartStore((state) => state.addToCart);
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
        <button
          className="cursor-pointer rounded-full bg-gray-900 px-4.5 py-2.5 text-sm text-white hover:bg-gray-700"
          type="button"
          onClick={() => addToCart(product.id)}
        >
          장바구니 담기
        </button>
        <Link className="text-gray-500 hover:underline" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
