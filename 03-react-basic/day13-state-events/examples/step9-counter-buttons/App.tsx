// ===== Step 8. 테마 버튼을 컴포넌트로 빼기 ===== (Step 9 에서 App 은 바뀌지 않아요)
// isDark state 는 App 이 그대로 가지고, ThemeButton 에는 "지금 값"과 "누르면 할 일(함수)"을 props 로 넘겨요.
import { useState } from 'react';
import Counter from './components/Counter.tsx';
import LikeButton from './components/LikeButton.tsx';
import ThemeButton from './components/ThemeButton.tsx';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? 'page dark' : 'page'}>
      <header className="page-header">
        <h1>Day 13 상태 연습</h1>
        <ThemeButton isDark={isDark} onClick={() => setIsDark(!isDark)} />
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
