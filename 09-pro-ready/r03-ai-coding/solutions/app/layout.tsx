import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import Header from '@/components/Header';
import CartProvider from '@/context/CartProvider';
import ScrollTopButton from '@/components/ScrollTopButton';
import './globals.css';

// Day 25 시안 글꼴(Noto Sans KR)을 next/font 로 불러옵니다. (Day 22)
// variable 이름은 tokens.css 의 --font-sans 에서 씁니다.
const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  weight: ['400', '700'],
  subsets: ['latin'],
});

// TODO(팀): 사이트 이름과 설명을 바꾸세요. 브라우저 탭 제목에 보입니다.
export const metadata: Metadata = {
  title: '팀 프로젝트',
  description: '우리 팀이 만든 사이트',
};

// 모든 페이지를 감싸는 공통 틀. 헤더는 여기 한 번만 넣으면 모든 페이지에 보입니다.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        {/* ===== R01 Step 11. 본문 바로가기 링크 ===== */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-md focus:top-md focus:z-10 focus:rounded-md focus:bg-surface focus:px-md focus:py-sm"
        >
          본문 바로가기
        </a>
        {/* 여러 페이지가 함께 쓰는 값(담은 항목)은 Provider 로 감싸요 — 스타터에 있던 그대로 */}
        <CartProvider>
          <Header />
          <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-md py-lg">
            {children}
          </main>
        </CartProvider>
        {/* R03 기본 과제 — AI 초안을 고친 맨 위로 버튼 */}
        <ScrollTopButton />
      </body>
    </html>
  );
}
