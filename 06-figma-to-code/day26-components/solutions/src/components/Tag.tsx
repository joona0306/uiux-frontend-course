import type { ReactNode } from 'react';

// Day 26 기본 과제 정답 — Tag

// Figma Variant 속성 tone = primary / neutral → 유니언 타입
type TagTone = 'primary' | 'neutral';

// TODO 3. Figma 의 tone 값 이름을 그대로 객체의 키로 써요
const toneClasses: Record<TagTone, string> = {
  primary: 'bg-primary-subtle text-primary',
  neutral: 'bg-background text-text', // 회색 바탕 위에는 text (text-muted 는 대비 4.39로 부족)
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
