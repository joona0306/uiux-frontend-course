import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import Header from '@/components/Header';
import './globals.css';

// R02 품질 점검 연습 — 정답

const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '동네 플리마켓',
  // 고침 ① Lighthouse SEO "Document does not have a meta description"
  description: '매주 토요일 중앙공원에서 열리는 동네 플리마켓 안내',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // 고침 ② Lighthouse 접근성 html-has-lang, W3C 검사기 lang 경고 → lang="ko"
    <html lang="ko" className={`${notoSansKr.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-md py-lg">{children}</main>
      </body>
    </html>
  );
}
