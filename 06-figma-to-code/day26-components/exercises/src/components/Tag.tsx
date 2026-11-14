import type { ReactNode } from 'react';

// Day 26 기본 과제 — Figma 컴포넌트 세트 "Tag" (tone=primary/neutral)

// Figma Variant 속성 tone = primary / neutral → 유니언 타입 (이미 만들어 두었어요)
type TagTone = 'primary' | 'neutral';

// TODO 3. tone 별 클래스를 빈 따옴표 '' 안에 채우세요.
//   primary: 배경 color/primary-subtle, 글자 color/primary
//   neutral: 배경 color/background,     글자 color/text
//   (회색 바탕 위 회색 글자 text-muted 는 대비 4.39라 기준 4.5에 모자라요 — W17 Step 9)
const toneClasses: Record<TagTone, string> = {
  primary: '',
  neutral: '',
};

type TagProps = {
  tone?: TagTone;
  children: ReactNode; // Figma Text 속성 label → children
};

function Tag({ tone = 'primary', children }: TagProps) {
  return (
    <span className={`rounded-full px-sm py-xs text-caption font-bold ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

export default Tag;
