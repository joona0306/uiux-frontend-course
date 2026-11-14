// ===== Step 4. Button 컴포넌트 만들기 =====
// variant = 'primary' — variant 를 안 넘기면 'primary' 를 기본값으로 써요.

function Button({ label, variant = 'primary' }) {
  return (
    <button className={`btn btn-${variant}`} type="button">
      {label}
    </button>
  );
}

export default Button;
