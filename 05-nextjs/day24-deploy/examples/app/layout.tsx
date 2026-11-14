import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';
import { Noto_Sans_KR } from 'next/font/google';

// ===== Step 2. 글꼴을 Tailwind와 연결하기 =====
// variable 을 주면 글꼴이 CSS 변수(--font-noto-sans-kr)로 만들어져요.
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
    // Step 2: className 대신 variable 을 html 에 주고, body 에 font-sans 를 줘요
    <html lang="ko" className={notoSansKr.variable}>
      <body className="bg-zinc-50 font-sans text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="py-8 text-center text-sm text-zinc-500">
          © 2026 민지
        </footer>
      </body>
    </html>
  );
}
