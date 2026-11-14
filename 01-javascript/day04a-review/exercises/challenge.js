// JS 복습 ① 도전 과제 — 장바구니 함수 세트
// 이번엔 TODO가 없어요. 아래 요구사항을 보고 직접 설계해 보세요.
// 수업 Step 8~11 의 "장바구니 영수증"을 함수로 묶어, 몇 번이든 다시 쓸 수 있게 만드는 거예요.
//
// 1. addToCart(items, productId)
//    - items 는 [{ productId: 1, quantity: 2 }, ...] 모양의 장바구니 배열
//    - 이미 담긴 상품이면 그 줄의 quantity 만 1 늘린 "새 배열"을 돌려주세요.
//    - 처음 담는 상품이면 { productId, quantity: 1 } 을 끝에 붙인 "새 배열"을 돌려주세요.
//    - 원래 items 배열은 바뀌면 안 돼요.
//    확인: addToCart([], 8)                        → [{ productId: 8, quantity: 1 }]
//          addToCart([{ productId: 8, quantity: 1 }], 8) → [{ productId: 8, quantity: 2 }]
//
// 2. getCartTotal(items)
//    - 각 줄의 상품 가격 × 수량을 모두 더한 숫자를 돌려주세요.
//
// 3. printReceipt(items)
//    - 줄마다 '캔버스 토트백 x 2 = 58,000원'
//    - 그다음 '상품 합계: …', '배송비: …'(5만 원 이상 0원, 아니면 3,000원), '결제 금액: …'
//
// 4. 확인해 보기
//    - 빈 장바구니에서 8번, 8번, 2번 순서로 담은 뒤 printReceipt
//      → 캔버스 토트백 x 2 = 58,000원 / 오버핏 니트 x 1 = 49,000원 /
//        상품 합계: 107,000원 / 배송비: 0원 / 결제 금액: 107,000원
//    - 빈 장바구니에 7번만 담은 뒤 printReceipt
//      → 미니 크로스백 x 1 = 35,000원 / 상품 합계: 35,000원 / 배송비: 3,000원 / 결제 금액: 38,000원
//
// 힌트
// - 기본 과제(exercise.js)와 한 페이지에서 실행되므로 products, formatPrice 를 그대로 쓸 수 있어요.
//   기본 과제에서 만든 이름(formatPrice, categories, totalPrice, averagePrice, mostExpensive, saleProducts)은
//   다시 만들지 마세요. (Identifier '…' has already been declared 오류)
// - 1번: find 로 "이미 있는지" 먼저 확인 (못 찾으면 undefined) → 있으면 map + { ...item, quantity: item.quantity + 1 },
//         없으면 [...items, { productId: productId, quantity: 1 }]
// - 2번: for...of + += (수업 Step 11), 상품 찾기는 find (수업 Step 9)
// - 3번: 2번 함수를 불러 쓰고, 배송비는 삼항 연산자로
// - let myCart = []; 로 만들고 myCart = addToCart(myCart, 8); 처럼 "다시 넣기"를 하면 돼요.
