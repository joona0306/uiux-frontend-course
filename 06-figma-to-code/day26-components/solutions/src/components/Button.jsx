// Day 26 기본 과제 + 도전 과제 정답 — Button

const variantClasses = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
  // TODO 1. 테두리 두께는 그대로 두고 색만 투명하게 → 다른 버튼과 크기가 같아요
  ghost: 'border-transparent bg-transparent text-primary',
};

const sizeClasses = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

// TODO 2. fullWidth 는 참/거짓 prop. 기본값 false = Hug, true = 인스턴스 Width 를 Fill container 로 바꾼 것
// 도전 과제 ② icon prop — Figma 의 Instance swap 속성처럼 "무엇을 넣을지"를 밖에서 정해요.
function Button({ variant = 'primary', size = 'md', disabled = false, fullWidth = false, icon, onClick, children }) {
  return (
    <button
      type="button"
      className={`inline-flex cursor-pointer items-center justify-center gap-xs rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]} disabled:cursor-not-allowed disabled:opacity-40 ${fullWidth ? 'w-full' : ''}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
      {/* icon 이 있을 때만 그려요 (없으면 undefined → 아무것도 안 그림) */}
      {icon && <span aria-hidden="true">{icon}</span>}
    </button>
  );
}

export default Button;
