// ===== Step 1. 클릭 이벤트 연결하기 =====
// App.jsx 는 README "준비하기" 4번에서 만든 그대로예요. Step 1~4 동안 바뀌지 않아요.
import Counter from './components/Counter.jsx';

function App() {
  return (
    <div className="page">
      <h1>Day 13 상태 연습</h1>
      <section className="section">
        <h2>카운터</h2>
        <Counter />
      </section>
    </div>
  );
}

export default App;
