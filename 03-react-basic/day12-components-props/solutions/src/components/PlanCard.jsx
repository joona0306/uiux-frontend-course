// Day 12 정답 — 요금제 카드 컴포넌트
// TODO 2. 다른 컴포넌트를 쓰려면 그 파일에서도 import 해야 해요. (파일마다 따로!)
import Button from './Button.jsx';

// TODO 3. 바뀌는 부분(이름·가격·버튼 글자·기능 목록)만 props 로 받고, 모양은 한 곳에서 관리해요.
function PlanCard({ name, price, buttonLabel, buttonVariant, children }) {
  return (
    <div className="plan-card">
      <h2 className="plan-name">{name}</h2>
      {/* toLocaleString() — 숫자를 9,900 처럼 쉼표 찍힌 글자로 바꿔 줘요 */}
      <p className="plan-price">월 {price.toLocaleString()}원</p>
      {/* children — <PlanCard> 와 </PlanCard> 사이에 넣은 <li> 들이 여기에 들어와요 */}
      <ul className="plan-features">{children}</ul>
      {/* 받은 props 를 그대로 다른 컴포넌트에 넘겨줄 수도 있어요 */}
      <Button label={buttonLabel} variant={buttonVariant} />
    </div>
  );
}

// TODO 4. 대표로 내보내기 — 이게 없으면 App 에서 import 할 때 오류가 나요.
export default PlanCard;
