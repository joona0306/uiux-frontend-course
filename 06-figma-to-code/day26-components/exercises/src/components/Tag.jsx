// Day 26 기본 과제 — Figma 컴포넌트 세트 "Tag" (tone=primary/neutral)

// TODO 3. tone 별 클래스를 객체로 정리하세요.
//   primary: 배경 color/primary-subtle, 글자 color/primary
//   neutral: 배경 color/background,     글자 color/text-muted
const toneClasses = {

};

function Tag({ tone = 'primary', children }) {
  return (
    <span className={`rounded-full px-sm py-xs text-caption font-bold ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

export default Tag;
