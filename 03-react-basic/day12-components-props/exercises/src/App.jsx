// Day 12 기본 과제 — 요금제 화면 조립하기
// TODO 5. PlanCard 를 import 하세요. (경로: './components/PlanCard.jsx')


function App() {
  return (
    <div className="page">
      <h1>요금제를 골라 주세요</h1>
      <div className="plan-list">
        {/* TODO 6. PlanCard 3개를 만드세요. price 는 숫자라서 따옴표 대신 {} 안에 써요.
            ① name="Basic" price={0}     buttonLabel="선택"     buttonVariant="secondary"
               안쪽(children): <li>프로젝트 1개</li> <li>기본 템플릿</li>
            ② name="Pro"   price={9900}  buttonLabel="시작하기"  (buttonVariant 는 안 넘겨요 → 기본값 primary)
               안쪽(children): <li>프로젝트 무제한</li> <li>모든 템플릿</li>
            ③ name="Team"  price={29000} buttonLabel="선택"     buttonVariant="secondary"
               안쪽(children): <li>팀원 5명</li> <li>공동 편집</li> */}

      </div>
    </div>
  );
}

export default App;
