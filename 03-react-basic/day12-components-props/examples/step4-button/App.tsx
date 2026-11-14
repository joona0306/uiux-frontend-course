// ===== Step 4. Button 컴포넌트 만들기 =====
import Greeting from './components/Greeting.tsx';
import Button from './components/Button.tsx';

function App() {
  return (
    <div className="page">
      <h1>Day 12 컴포넌트</h1>
      <Greeting name="민지" />
      <Greeting name="지수" />
      <Greeting name="현우" />

      <Button label="저장하기" />
      <Button label="취소" variant="secondary" />
    </div>
  );
}

export default App;
