import type { ComponentProps } from 'react';

// Figma 컴포넌트 세트 "Button" 을 옮긴 React 컴포넌트
// Figma 속성                 → TypeScript 타입 → React props
//   variant=primary/secondary → 'primary' | 'secondary' (유니언) → variant
//   size=sm/md                → 'sm' | 'md'             (유니언) → size
//   disabled=false/true       → boolean                          → disabled
//   Text 속성 label           → ReactNode (글자·태그)            → children (태그 사이에 쓴 글자)

// ===== Step 3. variant prop — Variant 속성 옮기기 =====
// Figma Variant 의 값 목록 = 유니언 타입. 여기 없는 값을 넘기면 TypeScript 가 빨간 줄로 알려 줘요.
type ButtonVariant = 'primary' | 'secondary';

// 클래스 이름은 반드시 "통째로" 써요. 'bg-' + variant 처럼 이어 붙이면 Tailwind가 찾지 못해요.
// Record<ButtonVariant, string> : variant 값마다 클래스 글자 하나씩 — 하나라도 빠지면 오류
const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
};

// ===== Step 4. size prop 더하기 =====
type ButtonSize = 'sm' | 'md';

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

// ===== Step 5. disabled prop — 상태 속성 옮기기 =====
// extends ComponentProps<'button'> : <button> 이 원래 받는 속성(disabled, onClick, children …)을 이어받아요.
// 그 위에 Figma 에만 있는 속성(variant, size)을 더해요. ? 는 "안 넘겨도 됨" — 기본값이 있으니까요.
interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// ===== Step 2. Button 뼈대 — Text 속성은 children으로 =====
// = 뒤의 값은 기본값이에요. Figma에서 인스턴스를 처음 놓았을 때의 값과 같은 역할.
function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]} disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
