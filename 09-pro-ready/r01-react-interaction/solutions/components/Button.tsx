import type { ReactNode } from 'react';
import Link from 'next/link';

// Figma의 Button 컴포넌트 Variants ↔ 이 컴포넌트의 props (Day 26)
//   Variant "Type = Primary / Secondary"  → variant='primary' | 'secondary'
//   href 가 있으면 링크(<Link>), 없으면 버튼(<button>)으로 그립니다.
//   onClick 은 'use client' 가 붙은 컴포넌트 안에서 쓸 때만 넘길 수 있어요. (Day 23)
// 공통 컴포넌트는 "주인" 한 명이 관리합니다. 고치고 싶으면 이슈를 먼저 올려 주세요.

const baseClass =
  'inline-flex items-center justify-center rounded-md px-md py-sm text-label font-bold transition-colors';

// Figma Variant 값 목록 = 유니언 타입. 다른 값을 넘기면 빨간 줄이 생겨요.
type ButtonVariant = 'primary' | 'secondary';

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-strong',
  secondary: 'border border-primary bg-surface text-primary hover:bg-primary-subtle',
};

type ButtonProps = {
  children: ReactNode;
  href?: string; // 있으면 링크, 없으면 버튼
  variant?: ButtonVariant;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
};

export default function Button({ children, href, variant = 'primary', type = 'button', onClick }: ButtonProps) {
  const className = `${baseClass} ${variantClass[variant]}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}
