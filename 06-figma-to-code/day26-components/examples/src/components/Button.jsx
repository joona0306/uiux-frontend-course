// Figma 컴포넌트 세트 "Button" 을 옮긴 React 컴포넌트
// Figma 속성            → React props
//   variant=primary/secondary → variant='primary' | 'secondary'
//   size=sm/md                → size='sm' | 'md'
//   disabled=false/true       → disabled={false} | disabled={true}
//   Text 속성 label           → children (태그 사이에 쓴 글자)

// ===== Step 3. variant prop — Variant 속성 옮기기 =====
// 클래스 이름은 반드시 "통째로" 써요. 'bg-' + variant 처럼 이어 붙이면 Tailwind가 찾지 못해요.
const variantClasses = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
};

// ===== Step 4. size prop 더하기 =====
const sizeClasses = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

// ===== Step 2. Button 뼈대 — Text 속성은 children으로 =====
// ===== Step 5. disabled prop — 상태 속성 옮기기 =====
// = 뒤의 값은 기본값이에요. Figma에서 인스턴스를 처음 놓았을 때의 값과 같은 역할.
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
