import Button from './Button.tsx';

// Figma 메인 컴포넌트 "ProductCard"(my-shop-design · Components 페이지)를 옮긴 React 컴포넌트
// Figma 이름 = 파일 이름 = 함수 이름 (ProductCard)
// Figma 의 Text 속성(category, name, description, price) → 같은 이름의 props
// ===== Step 6. ProductCard 컴포넌트 — 인스턴스 넣기 =====
// ===== Step 9. 담기 버튼 동작 붙이기 =====
// Figma Text 속성은 글자라서 string, 가격은 계산할 숫자라서 number 예요.
type ProductCardProps = {
  category: string;
  name: string;
  description?: string; // ? = 안 넘겨도 됨 (products.json 에는 설명이 없어요)
  price: number;
  image: string;
  // added, onAdd 는 Step 9 에서 추가했어요.
  added?: boolean;
  onAdd?: () => void; // 받는 값도, 돌려주는 값도 없는 함수 (Day 13)
};

function ProductCard({ category, name, description, price, image, added, onAdd }: ProductCardProps) {
  return (
    // Day 25 카드와 같지만 w-80(Fixed 320) 대신 아무 너비도 주지 않았어요.
    // 격자 칸을 꽉 채우는 Fill container 가 되도록요. (Step 8, F06 화면의 카드 인스턴스와 같아요)
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img className="block h-40 w-full rounded-md bg-background object-cover" src={image} alt={name} />
      <span className="self-start rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
        {category}
      </span>
      <h2 className="text-title font-bold">{name}</h2>
      {/* description 은 넘겼을 때만 그려요. products.json 에는 설명이 없어서 목록(Step 7)에서는 안 보여요. */}
      {description && <p className="text-body text-text-muted">{description}</p>}
      <div className="flex items-center gap-sm">
        {/* toLocaleString('ko-KR') : 39000 → '39,000' 처럼 세 자리마다 쉼표 */}
        <strong className="flex-1 text-title">{price.toLocaleString('ko-KR')}원</strong>
        {/* Figma 에서 ProductCard 안에 Button 인스턴스(primary · sm)를 넣은 것과 같아요 */}
        <Button size="sm" variant={added ? 'secondary' : 'primary'} disabled={added} onClick={onAdd}>
          {added ? '담김' : '담기'}
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;
