import type { Metadata } from 'next';
import CategoryFilter from '@/components/CategoryFilter';
import { items } from '@/data/items';

export const metadata: Metadata = {
  title: '목록 | 팀 프로젝트',
};

// 목록 페이지 ( /items ) — 서버 컴포넌트 그대로.
// 데이터는 여기(서버)에서 읽고, 고르기(state)가 필요한 부분만 CategoryFilter(클라이언트)에 넘겨요. (Day 23 과 같은 모양)
export default function ItemsPage() {
  return (
    <section>
      <h1 className="mb-lg text-heading font-bold">목록</h1>
      {/* R03 도전 과제 — 카테고리 필터 */}
      <CategoryFilter items={items} />
    </section>
  );
}
