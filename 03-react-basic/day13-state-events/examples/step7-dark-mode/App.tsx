// ===== Step 7. 다크 모드 토글 만들기 =====
// isDark 가 바뀌면 → App 이 다시 그려지면서 className 이 'page' ↔ 'page dark' 로 바뀌어요.
import { useState } from 'react';
import Counter from './components/Counter.tsx';
import LikeButton from './components/LikeButton.tsx';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? 'page dark' : 'page'}>
      <header className="page-header">
        <h1>Day 13 상태 연습</h1>
        <button className="theme-btn" type="button" onClick={() => setIsDark(!isDark)}>
          {isDark ? '☀️ 라이트 모드' : '🌙 다크 모드'}
        </button>
      </header>
      <section className="section">
        <h2>카운터</h2>
        <Counter />
      </section>
      <section className="section">
        <h2>좋아요</h2>
        <LikeButton />
        <LikeButton />
        <LikeButton />
      </section>
    </div>
  );
}

export default App;
