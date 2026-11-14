// ===== Step 5. 레이아웃에 공통 메뉴 넣기 =====
// app/layout.js → 모든 페이지를 감싸는 "공통 틀" (Figma의 공통 프레임 같은 것)
// ===== Step 7. 헤더를 컴포넌트로 나누기 =====
import Header from '@/components/Header';
import './globals.css';

// 브라우저 탭에 보이는 제목과 설명 (자세한 건 Day 22)
export const metadata = {
  title: '민지의 포트폴리오',
  description: 'UIUX 디자이너 민지의 작업 모음',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className="bg-zinc-50 text-zinc-900">
        <Header />
        {/* children 자리에 지금 주소의 page.js 내용이 들어와요 */}
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="py-8 text-center text-sm text-zinc-500">
          © 2026 민지
        </footer>
      </body>
    </html>
  );
}
