// 주소 "/" 의 화면. 클릭해서 바뀌는 게 없으니 서버 컴포넌트예요.
import Link from 'next/link';

export default function HomePage() {
  return (
    <section>
      <p className="text-sm font-bold text-blue-600">NEXT.JS REVIEW</p>
      <h1 className="mt-2 text-4xl font-bold">Day 21~24 다시 보기</h1>
      <Link href="/projects" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        프로젝트 보기
      </Link>

      {/* TODO 3. "대표 작업" 제목과, projects[0] 을 보여 주는 카드를 만드세요.
          - 카드 전체가 그 프로젝트 상세(/projects/슬러그)로 가는 Link
          - 안에 Image(600×400) 와 제목
          - 필요한 import(Image, projects)는 이 파일 맨 위에 추가 */}
    </section>
  );
}
