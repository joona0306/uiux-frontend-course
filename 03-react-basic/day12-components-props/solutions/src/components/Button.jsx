// Day 12 정답 — Button 컴포넌트

// TODO 1. 구조 분해로 필요한 props 만 꺼내요.
//   variant 를 안 넘기면(undefined) 기본값 'primary' 가 들어가요.
function Button({ label, variant = 'primary' }) {
  return (
    // className 에 변수를 섞어야 하니 {} 안에 템플릿 리터럴 → 'btn btn-primary' / 'btn btn-secondary'
    <button className={`btn btn-${variant}`} type="button">
      {label}
    </button>
  );
}

export default Button;
