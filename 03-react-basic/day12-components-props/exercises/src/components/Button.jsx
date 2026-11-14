// Day 12 기본 과제 — Button 컴포넌트

// TODO 1. props 로 label 과 variant 를 받으세요. variant 의 기본값은 'primary' 예요.
//   힌트: function Button({ ... }) 의 괄호 안을 채워요.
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
