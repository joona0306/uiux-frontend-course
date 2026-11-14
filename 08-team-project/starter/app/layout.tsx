import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import Header from '@/components/Header';
import CartProvider from '@/context/CartProvider';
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
// LayoutProps<'/'> : Next.js 가 만들어 주는 레이아웃 props 타입 (children 이 들어 있어요, Day 21)
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        {/* 여러 페이지가 함께 쓰는 값(담은 항목)은 Provider 로 감싸요. 안 쓰는 팀은 CartProvider 를 지워도 돼요 */}
        <CartProvider>
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-md py-lg">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
