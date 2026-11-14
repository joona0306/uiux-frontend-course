// ===== Step 5. 레이아웃에 공통 메뉴 넣기 =====
// app/layout.tsx → 모든 페이지를 감싸는 "공통 틀" (Figma의 공통 프레임 같은 것)
// Metadata 는 "타입"만 가져와요 → import type (실행 코드에는 남지 않아요)
import type { Metadata } from 'next';
// ===== Step 7. 헤더를 컴포넌트로 나누기 =====
import Header from '@/components/Header';
import './globals.css';

// 브라우저 탭에 보이는 제목과 설명 (자세한 건 Day 22)
// : Metadata → "Next.js 메타데이터 모양이에요". 이름을 틀리게 쓰면(titel) 빨간 줄로 알려 줘요
export const metadata: Metadata = {
  title: '민지의 포트폴리오',
  description: 'UIUX 디자이너 민지의 작업 모음',
};

// LayoutProps<'/'> → "주소 / 의 레이아웃이 받는 값". 그 안에 children 이 들어 있어요
// (npm run dev / build 가 이 타입을 자동으로 만들어 줘요)
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="bg-zinc-50 text-zinc-900">
        <Header />
        {/* children 자리에 지금 주소의 page.tsx 내용이 들어와요 */}
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="py-8 text-center text-sm text-zinc-500">
          © 2026 민지
        </footer>
      </body>
    </html>
  );
}
