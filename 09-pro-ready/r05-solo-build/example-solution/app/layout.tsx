import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import Link from 'next/link';
import { GoogleAnalytics } from '@next/third-parties/google';
import Header from '@/components/Header';
import './globals.css';

// R05 예시 정답 — MY SHOP 상품 목록 한 화면 (F06 시안 list-mobile / list-tablet / list-desktop)

// 시안 글꼴 Noto Sans KR (tokens.css 의 --font-sans 에서 씀)
const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'MY SHOP',
    template: '%s | MY SHOP',
  },
  description: '셔츠·니트·데님·스니커즈·가방을 고르는 작은 쇼핑몰 예시 (UIUX 과정 R05)',
};

// GA4 측정 ID — .env.local(내 컴퓨터)과 Vercel 환경 변수에 NEXT_PUBLIC_GA_ID 로 (R04)
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        {/* 본문 바로가기 (R01) */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-md focus:top-md focus:z-10 focus:rounded-md focus:bg-surface focus:px-md focus:py-sm"
        >
          본문 바로가기
        </a>
        <Header />
        <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-md py-lg lg:px-lg">
          {children}
        </main>
        <footer className="border-t border-border bg-surface">
          <div className="mx-auto flex max-w-5xl justify-between px-md py-md text-caption text-text-muted">
            <p>© MY SHOP</p>
            <Link href="/privacy" className="hover:text-primary">
              개인정보 처리방침
            </Link>
          </div>
        </footer>
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
