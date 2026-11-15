import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import Button from '@/components/Button';
import ImageZoomButton from '@/components/ImageZoomButton';
import Tabs from '@/components/Tabs';
import VisitGuideButton from '@/components/VisitGuideButton';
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
      {/* 기본 과제 — 사진을 누르면 크게 보기 모달 */}
      <ImageZoomButton image={item.image} title={item.title} />
      <p className="text-caption font-bold text-primary">{item.category}</p>
      <h1 className="text-heading font-bold">{item.title}</h1>
      {/* 도전 과제 — 소개 / 방문 팁 탭 */}
      <Tabs
        tabs={[
          { id: 'intro', label: '소개', content: item.description },
          { id: 'tip', label: '방문 팁', content: '평일 오전이 가장 한산해요.' },
        ]}
      />
      {/* Step 7 — 서버 컴포넌트 안에 클라이언트 컴포넌트를 한 조각만 넣어요 */}
      <div className="flex flex-wrap gap-sm">
        <AddToCartButton itemId={item.id} />
        <VisitGuideButton placeName={item.title} />
        <Button href="/items" variant="secondary">
          목록으로
        </Button>
      </div>
    </article>
  );
}
