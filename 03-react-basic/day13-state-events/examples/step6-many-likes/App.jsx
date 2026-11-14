// ===== Step 6. 좋아요 버튼 여러 개 놓기 =====
// 같은 LikeButton 을 3번 써도, 각자 자기 liked state 를 따로 가져요.
import Counter from './components/Counter.jsx';
import LikeButton from './components/LikeButton.jsx';

function App() {
  return (
    <div className="page">
      <h1>Day 13 상태 연습</h1>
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
