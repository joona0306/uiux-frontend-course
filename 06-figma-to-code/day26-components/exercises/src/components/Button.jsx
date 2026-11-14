// Day 26 기본 과제 — 따라 치기에서 만든 Button 에 Figma 의 새 속성 두 개를 더해요.
// TODO 줄은 지우지 말고, 그 아래에 쳐요.

const variantClasses = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
  // TODO 1. Figma variant=ghost 를 추가하세요.
  //   ghost: 테두리 없음(border-transparent), 배경 없음(bg-transparent), 글자색 color/primary
  //   힌트: 클래스 이름은 통째로 문자열에 써요.

};

const sizeClasses = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

// TODO 2. Figma 에서 인스턴스 Width 를 Fill container 로 바꾼 것을 fullWidth prop 으로 옮기세요.
//   ① 아래 괄호 { } 안에 fullWidth = false 를 추가
//   ② className 맨 끝에 ${fullWidth ? 'w-full' : ''} 를 추가  (w-full = Width: Fill container)
function Button({ variant = 'primary', size = 'md', disabled = false, onClick, children }) {
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]} disabled:cursor-not-allowed disabled:opacity-40`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
