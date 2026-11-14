import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import Header from '@/components/Header';
import './globals.css';

// R02 품질 점검 연습용 프로젝트 — 일부러 문제를 숨겨 둔 사이트예요.
// 이 파일에도 문제가 2개 있어요. (힌트: 검색 결과에 보일 설명, 이 문서의 언어)

const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '동네 플리마켓',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html className={`${notoSansKr.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-md py-lg">{children}</main>
      </body>
    </html>
  );
}
