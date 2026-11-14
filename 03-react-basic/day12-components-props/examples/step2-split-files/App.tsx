// ===== Step 2. 컴포넌트를 파일로 나누기 =====
// Greeting 함수는 components/Greeting.tsx 로 옮기고, 여기서는 import 로 가져와요.
import Greeting from './components/Greeting.tsx';

function App() {
  return (
    <div className="page">
      <h1>Day 12 컴포넌트</h1>
      <Greeting />
      <Greeting />
      <Greeting />
    </div>
  );
}

export default App;
