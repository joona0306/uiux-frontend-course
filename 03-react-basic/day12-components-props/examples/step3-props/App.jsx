// ===== Step 3. props로 내용 바꾸기 =====
// 같은 Greeting 컴포넌트에 name 만 다르게 넘겨요. (Figma 인스턴스에서 텍스트 속성만 바꾸듯)
import Greeting from './components/Greeting.jsx';

function App() {
  return (
    <div className="page">
      <h1>Day 12 컴포넌트</h1>
      <Greeting name="민지" />
      <Greeting name="지수" />
      <Greeting name="현우" />
    </div>
  );
}

export default App;
