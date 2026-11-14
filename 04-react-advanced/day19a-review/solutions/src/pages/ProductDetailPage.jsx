// 상세 페이지 정답 — 도전 과제: 상세에서도 찜하기 + 같은 카테고리의 다른 상품
import { useParams, Link } from 'react-router';
import products from '../data/products.json';
import PriceTag from '../components/PriceTag.jsx';
import LikeButton from '../components/LikeButton.jsx';
import ProductCard from '../components/ProductCard.jsx';

function ProductDetailPage({ likedIds, onToggleLike }) {
  const { id } = useParams();
  // 주소의 id 는 문자열 → 숫자로 바꿔 비교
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

  // 도전 과제: 같은 카테고리이면서 "지금 상품이 아닌" 것
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  return (
    <>
      <section className="flex flex-col gap-8 md:flex-row">
        <img className="w-full max-w-100 rounded-xl bg-gray-200" src={product.image} alt={product.name} />
        <div className="flex flex-col items-start gap-3">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h2 className="text-[28px] font-bold">{product.name}</h2>
          <PriceTag price={product.price} />
          <LikeButton liked={likedIds.includes(product.id)} onToggle={() => onToggleLike(product.id)} />
          <Link className="text-gray-500 hover:underline" to="/">
            ← 목록으로
          </Link>
        </div>
      </section>

      {sameCategory.length > 0 && (
        <section className="mt-12">
          <h3 className="mb-4 text-lg font-bold">같은 {product.category} 상품</h3>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sameCategory.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                liked={likedIds.includes(item.id)}
                onToggleLike={onToggleLike}
              />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default ProductDetailPage;
