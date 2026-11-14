// Day 12 기본 과제 — Button 컴포넌트

// TODO 1. 이 주석 바로 아래에 props 설명서 type ButtonProps 를 만드세요.
//   label 은 글자(string), variant 는 안 넘겨도 되는(?) 'primary' | 'secondary' 둘 중 하나.
//   그다음 function Button() 의 괄호 안을 { label, variant = 'primary' }: ButtonProps 로 채워요.
function Button() {
  return (
    // TODO 1 (이어서). className 을 템플릿 리터럴로 `btn btn-${variant}` 가 되게 하고,
    //   버튼 글자는 {label} 로 바꾸세요.
    <button className="btn" type="button">
      버튼
    </button>
  );
}

export default Button;
