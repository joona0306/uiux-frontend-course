// Day 12 정답 — 요금제 카드 컴포넌트
// TODO 2. 다른 컴포넌트를 쓰려면 그 파일에서도 import 해야 해요. (파일마다 따로!)
//   ReactNode 는 값이 아니라 타입이라서 import type 으로 가져와요.
import Button from './Button.tsx';
import type { ReactNode } from 'react';

// TODO 3. 바뀌는 부분(이름·가격·버튼 글자·기능 목록)만 props 로 받아요.
//   price 는 숫자라서 number — App 에서 price="9900" 처럼 글자로 넘기면 npm run build 가 잡아 줘요.
type PlanCardProps = {
  name: string;
  price: number;
  buttonLabel: string;
  buttonVariant?: 'primary' | 'secondary';
  children: ReactNode;
};

// TODO 4. 모양은 한 곳에서 관리하고, 받은 props 를 알맞은 자리에 넣어요.
function PlanCard({ name, price, buttonLabel, buttonVariant, children }: PlanCardProps) {
  return (
    <div className="plan-card">
      <h2 className="plan-name">{name}</h2>
      {/* toLocaleString() — 숫자를 9,900 처럼 쉼표 찍힌 글자로 바꿔 줘요 */}
      <p className="plan-price">월 {price.toLocaleString()}원</p>
      {/* children — <PlanCard> 와 </PlanCard> 사이에 넣은 <li> 들이 여기에 들어와요 */}
      <ul className="plan-features">{children}</ul>
      {/* 받은 props 를 그대로 다른 컴포넌트에 넘겨줄 수도 있어요.
          buttonVariant 를 안 받았으면 undefined 가 넘어가고, Button 의 기본값 'primary' 가 쓰여요 */}
      <Button label={buttonLabel} variant={buttonVariant} />
    </div>
  );
}

// 대표로 내보내기 — 이게 없으면 App 에서 import 할 때 오류가 나요.
export default PlanCard;
