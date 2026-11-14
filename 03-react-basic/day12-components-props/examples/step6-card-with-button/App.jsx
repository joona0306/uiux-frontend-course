// ===== Step 6. Card 안에 Button 넣기 =====
// 컴포넌트 안에 컴포넌트를 넣어 조립해요. (Figma 에서 인스턴스 안에 다른 인스턴스를 넣듯)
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

      <div className="card-list">
        <Card title="이번 주 공지">
          <p>금요일 오후에 미니 발표가 있어요.</p>
          <Button label="자세히 보기" />
        </Card>
        <Card title="과제 제출">
          <p>오늘 작업을 커밋하고 푸시하세요.</p>
          <Button label="제출하기" />
          <Button label="나중에" variant="secondary" />
        </Card>
      </div>
    </div>
  );
}

export default App;
