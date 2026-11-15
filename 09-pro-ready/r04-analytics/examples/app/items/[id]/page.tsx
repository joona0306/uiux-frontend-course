import Image from 'next/image';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import Button from '@/components/Button';
import VisitGuideButton from '@/components/VisitGuideButton';
// ===== R03 Step 3. 초안을 넣고 빌드로 확인하기 =====
import ShareButton from '@/components/ShareButton';
import { items } from '@/data/items';

// 빌드할 때 미리 만들 상세 페이지 목록: /items/1, /items/2 ...
// 주소의 [id] 는 항상 문자열이라 String() 으로 바꿔 줍니다.
export function generateStaticParams() {
  return items.map((item) => ({ id: String(item.id) }));
}

// 상세 페이지 ( /items/1 처럼 [id] 자리에 아무 값이나 올 수 있음 )
// PageProps<'/items/[id]'> — 이 주소의 페이지가 받는 값의 타입 (Day 22)
export default async function ItemDetailPage(props: PageProps<'/items/[id]'>) {
  // Next.js 16 에서는 params 를 await 으로 꺼냅니다.
  const { id } = await props.params;
  const item = items.find((entry) => String(entry.id) === id);

  // 없는 번호로 들어오면 404 화면을 보여 줍니다.
  // notFound() 다음 줄부터 TS는 item 이 "있다"고 알아요(좁히기).
  if (!item) {
    notFound();
  }

  return (
    <article className="flex flex-col gap-md">
      <Image
        src={item.image}
        alt={item.title}
        width={800}
        height={450}
        // R02 Step 4 — 상세 페이지 첫 화면의 큰 사진
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 992px, 100vw"
        className="w-full rounded-lg object-cover"
      />
      <p className="text-caption font-bold text-primary">{item.category}</p>
      <h1 className="text-heading font-bold">{item.title}</h1>
      <p className="text-body text-text">{item.description}</p>
      {/* R01 Step 7 — 서버 컴포넌트 안에 클라이언트 컴포넌트를 한 조각만 넣어요 */}
      <div className="flex flex-wrap gap-sm">
        <AddToCartButton itemId={item.id} />
        <VisitGuideButton placeName={item.title} />
        <ShareButton />
        <Button href="/items" variant="secondary">
          목록으로
        </Button>
      </div>
    </article>
  );
}
