// 신청 페이지 — 연습용 자리 표시. 이 파일은 문제 없어요.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '판매자 신청 | 동네 플리마켓',
};

export default function ApplyPage() {
  return (
    <section className="flex flex-col gap-md">
      <h1 className="text-heading font-bold">판매자 신청</h1>
      <p className="text-body">신청서는 다음 주에 열려요.</p>
    </section>
  );
}
