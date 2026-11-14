import Button from '@/components/Button';

// 홈 페이지 ( / )
// TODO(팀): 시안의 메인 화면으로 바꾸세요. 담당자 한 명이 브랜치를 만들어 작업합니다.
export default function HomePage() {
  return (
    <section className="flex flex-col items-start gap-lg py-lg">
      <h1 className="text-heading font-bold">팀 프로젝트 스타터</h1>
      <p className="max-w-xl text-body text-text-muted">
        이 화면은 자리 표시용입니다. Figma 시안을 보고 팀의 메인 화면으로 바꾸세요.
        아래 버튼을 누르면 목록 페이지 예시로 이동합니다.
      </p>
      <div className="flex gap-sm">
        <Button href="/items">목록 보기</Button>
        <Button href="/items/1" variant="secondary">
          상세 예시
        </Button>
      </div>
    </section>
  );
}
