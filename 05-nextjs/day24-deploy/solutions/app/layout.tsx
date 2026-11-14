import type { Metadata } from 'next';
import Header from '@/components/Header';
// TODO 4-1. 헤더처럼 푸터도 컴포넌트로 → layout 이 짧고 읽기 쉬워져요
import Footer from '@/components/Footer';
import './globals.css';
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sans-kr',
});

export const metadata: Metadata = {
  title: {
    default: '민지의 포트폴리오',
    template: '%s | 민지의 포트폴리오',
  },
  description: 'UIUX 디자이너 민지의 작업 모음',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="bg-zinc-50 font-sans text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        {/* TODO 4-2 */}
        <Footer />
      </body>
    </html>
  );
}
