import Image from 'next/image';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import Button from '@/components/Button';
import { items } from '@/data/items';

// 빌드할 때 미리 만들 상세 페이지 목록: /items/1, /items/2 ...
// 주소의 [id] 는 항상 문자열이라 String() 으로 바꿔 줍니다.
export function generateStaticParams() {
  return items.map((item) => ({ id: String(item.id) }));
}

// 상세 페이지 ( /items/1 처럼 [id] 자리에 아무 값이나 올 수 있음 )
// PageProps<'/items/[id]'> : 이 주소의 페이지가 받는 props 타입 (Next.js 가 만들어 줌, Day 22)
export default async function ItemDetailPage(props: PageProps<'/items/[id]'>) {
  // Next.js 16 에서는 params 를 await 으로 꺼냅니다. id 는 문자열(string)이에요.
  const { id } = await props.params;
  const item = items.find((entry) => String(entry.id) === id);

  // 없는 번호로 들어오면 404 화면을 보여 줍니다.
  // notFound() 는 여기서 멈추기 때문에, 이 아래에서 TypeScript 는 item 이 꼭 있다고 알아요.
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
        className="w-full rounded-lg object-cover"
      />
      <p className="text-caption font-bold text-primary">{item.category}</p>
      <h1 className="text-heading font-bold">{item.title}</h1>
      <p className="text-body text-text">{item.description}</p>
      <div className="flex gap-sm">
        <AddToCartButton itemId={item.id} />
        <Button href="/items" variant="secondary">
          목록으로
        </Button>
      </div>
    </article>
  );
}
