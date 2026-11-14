# React 실습(Day 16a) 도전 과제 — 장바구니 패널과 무료 배송 안내

이번엔 TODO 가 없어요. 기본 과제를 끝낸 앱에 아래 기능을 더해 보세요.

## 요구사항
1. 상품을 하나라도 담으면, 가격 범위 줄 아래에 **장바구니 패널**이 나타나요. 아무것도 안 담았으면 패널이 없어요.
2. 패널에는 담은 상품이 한 줄씩 보여요: `린넨 셔츠 × 2` …… `78,000원` (상품 가격 × 개수)
3. 패널 맨 아래에 **무료 배송 안내**를 보여 주세요. 담은 금액이 50,000원 이상이면 무료 배송이에요.
   - 50,000원 미만: `21,000원 더 담으면 무료 배송이에요` (50,000 − 담은 금액)
   - 50,000원 이상: `무료 배송이에요 🚚`

## 힌트
- 패널은 `CartPanel` 컴포넌트로 따로 만들어 보세요. 필요한 값은 `cart`, `products`, 담은 금액(`cartTotal`)이에요. 모두 App 에 있으니 **props 로 내려 주면** 돼요. CartPanel 에는 state 가 필요 없어요.
- 담은 상품 이름은 `cart` 에 없어요(`{ id, quantity }` 뿐). `products.find((p) => p.id === item.id)` 로 찾아요. App 의 `cartTotal` 계산과 같은 방법이에요.
- `cart.map(...)` 안에서 `find` 같은 계산을 하려면 화살표 함수를 **중괄호로 열고 `return`** 해요.
  ```tsx
  {cart.map((item) => {
    const product = ...;
    return <li key={item.id}>...</li>;
  })}
  ```
- `find` 결과는 `Product | undefined` 예요. 못 찾았을 때를 먼저 확인하고(`if (!product) { return null; }`) 그 아래에서 `product.name` 을 써요. React 는 `null` 을 받으면 아무것도 그리지 않아요.
- CartPanel 의 props 타입도 적어요: `cart` 는 장바구니 항목 배열, `products` 는 `Product[]`, 담은 금액은 `number`. App 의 `CartItem` 타입을 CartPanel 에서도 쓰려면 App.tsx 에서 `export type CartItem = ...` 으로 내보내고 `import type { CartItem } from '../App.tsx';` 로 가져와요.
- "있을 때만 보이기"는 `{cartCount > 0 && <CartPanel ... />}` (Day 14). `&&` 왼쪽에는 꼭 비교식을 써요.
- 50,000 같은 기준값은 파일 위쪽에 `const FREE_SHIPPING_PRICE = 50000;` 처럼 **이름을 붙여** 두면 나중에 바꾸기 쉬워요.
- 패널 모양 CSS는 직접 만들어 보세요. (흰 배경, 모서리 12px, 그림자 — 상품 카드와 비슷하게)

끝나면 `npm run build` 와 `npm run lint` 가 오류 없이 끝나는지 확인하세요.

정답 예시는 `solutions/src/` 의 `App.tsx`, `components/CartPanel.tsx`, `practice.css` 에 있어요.
