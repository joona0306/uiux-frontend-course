import type { ComponentProps, ReactNode } from 'react';

// Day 26 기본 과제 + 도전 과제 정답 — Button

// TODO 1. Figma variant 에 값 ghost 를 더했으니 유니언에도 'ghost' 를 더해요.
//   유니언에 더하면 아래 Record 가 "ghost 클래스가 빠졌어요" 라고 알려 줘서 빠뜨릴 수 없어요.
type ButtonVariant = 'primary' | 'secondary' | 'ghost';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
  // TODO 1. 테두리 두께는 그대로 두고 색만 투명하게 → 다른 버튼과 크기가 같아요
  ghost: 'border-transparent bg-transparent text-primary',
};

type ButtonSize = 'sm' | 'md';

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  // TODO 2. fullWidth 는 참/거짓 prop. 기본값 false = Hug, true = 인스턴스 Width 를 Fill container 로 바꾼 것
  fullWidth?: boolean;
  // 도전 과제 ② icon prop — Figma 의 Instance swap 속성처럼 "무엇을 넣을지"를 밖에서 정해요.
  //   ReactNode 라서 글자('→')도, 컴포넌트(<MyIcon />)도 넘길 수 있어요.
  icon?: ReactNode;
}

function Button({ variant = 'primary', size = 'md', fullWidth = false, icon, className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex cursor-pointer items-center justify-center gap-xs rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]} disabled:cursor-not-allowed disabled:opacity-40 ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
      {/* icon 이 있을 때만 그려요 (없으면 undefined → 아무것도 안 그림) */}
      {icon && <span aria-hidden="true">{icon}</span>}
    </button>
  );
}

export default Button;
