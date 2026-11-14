// ===== Step 1. useEffect 처음 실행해 보기 =====
// useEffect(할 일, []) — 화면에 처음 나타난 "다음에" 할 일을 실행해요. [] 는 "처음 한 번만".
// 개발 중(npm run dev)에는 StrictMode 검사 때문에 콘솔에 두 번 찍혀요. 정상이에요.
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    console.log('App 이 화면에 나타났어요!');
  }, []);

  return (
    <header className="header">
      <h1>MY SHOP</h1>
    </header>
  );
}

export default App;
