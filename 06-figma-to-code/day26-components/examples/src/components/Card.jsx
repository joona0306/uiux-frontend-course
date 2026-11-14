import Button from './Button.jsx';

// Figma 컴포넌트 "Card" 를 옮긴 React 컴포넌트
// Figma 의 Text 속성(category, name, price) → props
// ===== Step 6. Card 컴포넌트 — 인스턴스 넣기 =====
// ===== Step 9. 담기 버튼 동작 붙이기 =====
// added, onAdd 는 Step 9 에서 추가했어요.
function Card({ name, category, price, image, added, onAdd }) {
  return (
    // Day 25 카드와 같지만 w-80(Fixed 320) 대신 아무 너비도 주지 않았어요.
    // 격자 칸을 꽉 채우는 Fill container 가 되도록요. (Step 8)
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img className="block h-40 w-full rounded-md bg-background object-cover" src={image} alt={name} />
      <span className="self-start rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
        {category}
      </span>
      <h2 className="text-title font-bold">{name}</h2>
      <div className="flex items-center gap-sm">
        {/* toLocaleString('ko-KR') : 39000 → '39,000' 처럼 세 자리마다 쉼표 */}
        <strong className="flex-1 text-title">{price.toLocaleString('ko-KR')}원</strong>
        {/* Figma 에서 Card 안에 Button 인스턴스를 넣은 것과 같아요 */}
        <Button size="sm" variant={added ? 'secondary' : 'primary'} disabled={added} onClick={onAdd}>
          {added ? '담김' : '담기'}
        </Button>
      </div>
    </article>
  );
}

export default Card;
