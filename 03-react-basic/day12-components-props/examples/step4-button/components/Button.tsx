// ===== Step 4. Button 컴포넌트 만들기 =====
// variant?: — 물음표 = 안 넘겨도 되는 props(선택). 'primary' | 'secondary' = 둘 중 하나만 (Figma Variant 값처럼)
// variant = 'primary' — variant 를 안 넘기면 'primary' 를 기본값으로 써요.

type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary';
};

function Button({ label, variant = 'primary' }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} type="button">
      {label}
    </button>
  );
}

export default Button;
