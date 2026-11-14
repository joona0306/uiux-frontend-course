// ===== Step 5. children으로 안쪽 내용 받기 =====
import Greeting from './components/Greeting.jsx';
import Button from './components/Button.jsx';
import Card from './components/Card.jsx';

function App() {
  return (
    <div className="page">
      <h1>Day 12 컴포넌트</h1>
      <Greeting name="민지" />
      <Greeting name="지수" />
      <Greeting name="현우" />

      <Button label="저장하기" />
      <Button label="취소" variant="secondary" />

      <div className="card-list">
        <Card title="이번 주 공지">
          <p>금요일 오후에 미니 발표가 있어요.</p>
        </Card>
      </div>
    </div>
  );
}

export default App;
