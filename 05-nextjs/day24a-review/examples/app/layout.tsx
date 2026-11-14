// ===== Step 2. 레이아웃과 지금 메뉴 표시 =====
// 모든 페이지를 감싸는 틀. {children} 자리에 지금 주소의 page.tsx 가 들어와요.
import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';

// title.template 의 %s 자리에 각 페이지의 title 이 들어가요. (Day 22 Step 10)
export const metadata: Metadata = {
  title: {
    default: 'Next 복습',
    template: '%s | Next 복습',
  },
  description: 'Next.js 복습용 포트폴리오',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="bg-zinc-50 text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
