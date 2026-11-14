import Button from '@/components/Button';
import ImageSlider from '@/components/ImageSlider';
import items from '@/data/items.json';

// 홈 페이지 ( / )
export default function HomePage() {
  return (
    <section className="flex flex-col items-start gap-lg py-lg">
      <h1 className="text-heading font-bold">팀 프로젝트 스타터</h1>
      {/* ===== R02 Step 3. 대비 실패를 일부러 만들고 고치기 ===== */}
      {/* 회색 페이지 바탕(bg-background) 위 글자는 text-text. text-text-muted 는 흰 바탕(bg-surface)에서만 */}
      <p className="max-w-xl text-body text-text">
        이 화면은 자리 표시용입니다. Figma 시안을 보고 팀의 메인 화면으로 바꾸세요.
        아래 버튼을 누르면 목록 페이지 예시로 이동합니다.
      </p>
      <div className="flex gap-sm">
        <Button href="/items">목록 보기</Button>
        <Button href="/items/1" variant="secondary">
          상세 예시
        </Button>
      </div>
      {/* R01 Step 8 — 데이터 6개를 그대로 슬라이드로 넘겨요 */}
      <div className="w-full max-w-2xl">
        <ImageSlider slides={items} />
      </div>
    </section>
  );
}
