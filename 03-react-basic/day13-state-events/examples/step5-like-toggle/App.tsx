// ===== Step 5. 좋아요 토글 만들기 =====
import Counter from './components/Counter.tsx';
import LikeButton from './components/LikeButton.tsx';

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
      </section>
    </div>
  );
}

export default App;
