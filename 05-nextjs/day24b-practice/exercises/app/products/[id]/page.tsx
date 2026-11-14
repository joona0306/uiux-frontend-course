// 폴더 이름 [id] → /products/1, /products/2 ... 가 모두 이 파일로 와요. (Day 22 [slug] 와 같은 원리)
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProducts } from '@/lib/products';
import { formatPrice } from '@/lib/utils';

// params 의 값은 늘 "글자"라서, 미리 만들 목록도 글자로 돌려줘요 (String)
export async function generateStaticParams(): Promise<{ id: string }[]> {
  const products = await getProducts();
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata(
  props: PageProps<'/products/[id]'>
): Promise<Metadata> {
  const { id } = await props.params;
  const products = await getProducts();
  const product = products.find((item) => item.id === Number(id));
  if (!product) {
    notFound();
  }
  return {
    title: product.name,
    description: `${product.category} · ${formatPrice(product.price)}`,
  };
}

export default async function ProductDetailPage(props: PageProps<'/products/[id]'>) {
  const { id } = await props.params;
  const products = await getProducts();
  // 주소의 id 는 글자 '3', 데이터의 id 는 숫자 3 → Number() (Day 17과 같아요)
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }

  // TODO 4-1. 같은 카테고리이면서 지금 상품이 아닌 것만 sameCategory 로 계산하세요. (filter, 조건 두 개를 &&)

  // TODO 4-2. 아래 <section className="detail"> 덩어리 다음에 "같은 ○○ 상품" 목록을 보여 주세요.
  //   - 여러 덩어리를 돌려주려면 return 안을 <> ... </> 로 감싸요
  //   - 제목: <h2 className="result-count">같은 {product.category} 상품</h2>
  //   - 목록: <ul className="product-list"> + ProductCard (import 도 맨 위에)
  return (
    <section className="detail">
      <Image
        className="detail-image"
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
      />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1 className="detail-name">{product.name}</h1>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <Link className="back-link" href="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}
