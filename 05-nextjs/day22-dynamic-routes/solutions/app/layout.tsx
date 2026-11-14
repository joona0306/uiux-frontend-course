import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';
// ===== Step 9. 글꼴 바꾸기 =====
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  weight: ['400', '700'],
  subsets: ['latin'],
});

// ===== Step 10. 페이지마다 제목 달기 =====
// title 에 글자 대신 { default, template } 객체를 줘도 Metadata 모양에 맞아요
export const metadata: Metadata = {
  title: {
    default: '민지의 포트폴리오',
    template: '%s | 민지의 포트폴리오',
  },
  description: 'UIUX 디자이너 민지의 작업 모음',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // Step 9: html 에 글꼴 className 을 주면 사이트 전체에 적용돼요
    <html lang="ko" className={notoSansKr.className}>
      <body className="bg-zinc-50 text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="py-8 text-center text-sm text-zinc-500">
          © 2026 민지
        </footer>
      </body>
    </html>
  );
}
