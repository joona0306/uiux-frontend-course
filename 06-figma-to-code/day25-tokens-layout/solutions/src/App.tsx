import { useState } from 'react';
import ProfileCard from './components/ProfileCard.tsx';
import TailwindProfileCard from './components/TailwindProfileCard.tsx';

// 도전 과제 — 화면 테마는 둘 중 하나 (Figma 변수 Mode 의 Light / Dark 와 같은 이름)
type Theme = 'light' | 'dark';

function App() {
  // 도전 과제 — 'light' 또는 'dark' 를 기억하는 state (Day 13)
  // <Theme> 을 적어 두면 'dakr' 같은 오타를 넣었을 때 TypeScript가 잡아 줘요.
  const [theme, setTheme] = useState<Theme>('light');

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    // 도전 과제 — 기본 과제의 <main className="page"> 를 <div> 로 한 번 감쌌어요.
    // data-theme 값이 'dark' 가 되면 tokens.css 의 [data-theme='dark'] 변수가 이 안쪽에 적용돼요.
    // 배경색·글자색도 이 요소에서 다시 칠해야 안쪽 전체가 같이 바뀌어요.
    // (body 는 data-theme 바깥이라 라이트 값 그대로예요.)
    <div className="min-h-screen bg-background text-text" data-theme={theme}>
      <div className="px-lg pt-lg">
        <button
          type="button"
          className="cursor-pointer rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary"
          onClick={toggleTheme}
        >
          {theme === 'light' ? '다크 모드로' : '라이트 모드로'}
        </button>
      </div>
      <main className="page">
        <section>
          <h1 className="page-title">CSS Modules + CSS 변수</h1>
          <ProfileCard />
        </section>
        <section>
          <h1 className="page-title">Tailwind + @theme</h1>
          <TailwindProfileCard />
        </section>
      </main>
    </div>
  );
}

export default App;
