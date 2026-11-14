import type { ComponentProps } from 'react';

// Day 26 기본 과제 — 따라 치기에서 만든 Button 에 Figma 의 새 속성 두 개를 더해요.
// TODO 줄은 지우지 말고, 그 아래에 쳐요.

// TODO 1. Figma variant=ghost 를 추가하세요. 두 곳을 고쳐요.
//   ① 아래 유니언 끝에 | 'ghost' 를 더하기
//      (더하고 저장하면 variantClasses 에 빨간 줄이 생겨요 — "ghost 가 빠졌어요" 라는 뜻)
//   ② variantClasses 에 ghost 줄 추가
//      ghost: 테두리 없음(border-transparent), 배경 없음(bg-transparent), 글자색 color/primary
//      힌트: 클래스 이름은 통째로 문자열에 써요.
type ButtonVariant = 'primary' | 'secondary';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',

};

type ButtonSize = 'sm' | 'md';

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

// TODO 2. Figma 에서 인스턴스 Width 를 Fill container 로 바꾼 것을 fullWidth prop 으로 옮기세요.
//   ① 아래 interface 안 size 줄 밑에 fullWidth?: boolean; 을 추가
//   ② function Button 의 괄호 { } 안에 fullWidth = false 를 추가
//   ③ className 맨 끝에 ${fullWidth ? 'w-full' : ''} 를 추가  (w-full = Width: Fill container)
interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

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
