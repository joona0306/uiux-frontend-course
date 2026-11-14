// ===== Step 8. 테마 버튼을 컴포넌트로 빼기 =====
// onClick: () => void — "받는 값 없이 부르기만 하는 함수"를 props 로 받아요.
// ThemeButton 은 isDark 를 바꾸지 못해요. 눌렸다는 사실만 부모(App)가 준 함수로 알려요.

type ThemeButtonProps = {
  isDark: boolean;
  onClick: () => void;
};

function ThemeButton({ isDark, onClick }: ThemeButtonProps) {
  return (
    <button className="theme-btn" type="button" onClick={onClick}>
      {isDark ? '☀️ 라이트 모드' : '🌙 다크 모드'}
    </button>
  );
}

export default ThemeButton;
