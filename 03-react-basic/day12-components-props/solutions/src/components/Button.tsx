// Day 12 정답 — Button 컴포넌트

// TODO 1. props 설명서 — label 은 꼭 필요, variant 는 ? 가 붙어 안 넘겨도 돼요.
//   'primary' | 'secondary' 는 Figma 의 variant 속성처럼 "정해 둔 값 중 하나"만 받아요.
type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary';
};

// 구조 분해로 필요한 props 만 꺼내요.
// variant 를 안 넘기면(undefined) 기본값 'primary' 가 들어가요.
function Button({ label, variant = 'primary' }: ButtonProps) {
  return (
    // className 에 변수를 섞어야 하니 {} 안에 템플릿 리터럴 → 'btn btn-primary' / 'btn btn-secondary'
    <button className={`btn btn-${variant}`} type="button">
      {label}
    </button>
  );
}

export default Button;
