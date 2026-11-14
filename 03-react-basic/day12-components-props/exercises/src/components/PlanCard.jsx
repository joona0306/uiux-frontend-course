// Day 12 기본 과제 — 요금제 카드 컴포넌트
// TODO 2. 이 파일 맨 위(이 주석 바로 아래)에서 Button 컴포넌트를 import 하세요.
//   힌트: 같은 components 폴더 안에 있으니 경로는 './Button.jsx'


// TODO 3. props 로 name, price, buttonLabel, buttonVariant, children 을 받아 아래 모양을 만드세요.
//   <div className="plan-card">
//     <h2 className="plan-name">{name}</h2>
//     <p className="plan-price">월 {...}원</p>          ← 가격은 쉼표를 찍어서
//     <ul className="plan-features">{children}</ul>
//     <Button label={buttonLabel} variant={buttonVariant} />
//   </div>
//   힌트: 숫자에 쉼표를 찍으려면 price.toLocaleString() 을 써요. 9900 → '9,900'
function PlanCard() {
  return <div className="plan-card"></div>;
}

// TODO 4. 다른 파일에서 PlanCard 를 가져다 쓸 수 있게 "대표로 내보내기" 한 줄을 쓰세요.
