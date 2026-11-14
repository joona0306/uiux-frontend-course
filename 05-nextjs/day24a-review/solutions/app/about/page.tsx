// TODO 1. 정답 — 새 주소 /about = app/about/page.tsx 파일 하나
// 페이지마다 metadata 를 내보내면 layout 의 template 으로 "About | Next 복습" 이 돼요.
export const metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">About</h1>
      <p className="mt-4 text-zinc-600">사용자의 불편을 찾아 화면으로 해결하는 디자이너입니다.</p>
    </section>
  );
}
