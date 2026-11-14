import type { Metadata } from 'next';
import Card from '@/components/Card';
import { items } from '@/data/items';

export const metadata: Metadata = {
  title: '목록 | 팀 프로젝트',
};

// 목록 페이지 ( /items )
// data/items.ts 의 배열을 map 으로 돌려 카드 여러 장을 그립니다.
export default function ItemsPage() {
  return (
    <section>
      <h1 className="mb-lg text-heading font-bold">목록</h1>
      <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Card
              href={`/items/${item.id}`}
              image={item.image}
              title={item.title}
              description={item.summary}
              tag={item.category}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
