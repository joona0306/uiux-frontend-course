// Day 12 기본 과제 — 요금제 카드 컴포넌트
// TODO 2. 이 파일 맨 위(이 주석 바로 아래)에서 두 줄을 쓰세요.
//   ① Button 컴포넌트 import — 같은 components 폴더 안에 있으니 경로는 './Button.tsx'
//   ② children 의 타입 ReactNode 를 react 에서 "타입만" 가져오기 — import type { ... } from 'react';


// TODO 3. 이 주석 바로 아래에 props 설명서 type PlanCardProps 를 만드세요.
//   name: 글자 / price: 숫자 / buttonLabel: 글자
//   buttonVariant: 안 넘겨도 되는(?) 'primary' | 'secondary' / children: ReactNode


// TODO 4. props 로 name, price, buttonLabel, buttonVariant, children 을 받아 아래 모양을 만드세요.
//   괄호 안: { name, price, buttonLabel, buttonVariant, children }: PlanCardProps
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

// 다른 파일에서 PlanCard 를 가져다 쓸 수 있게 "대표로 내보내기" (미리 써 두었어요)
export default PlanCard;
