// Day 03 기본 과제 — 쇼핑몰 계산 함수 만들기
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 콘솔을 확인하세요.
// 함수를 만든 다음에는 꼭 "불러서(호출해서)" 결과를 출력해 확인하세요.

// TODO 1. 숫자 가격을 '39,000원' 모양의 문자열로 돌려주는 formatPrice 함수를
//   "함수 선언식(function)"으로 만드세요. (수업에서는 화살표 함수로 만들었어요)
//   힌트: price.toLocaleString('ko-KR') 과 백틱
//   확인: console.log(formatPrice(39000));  → 39,000원


// TODO 2. 합계(total)를 받아 50000 이상이면 0, 아니면 3000을 돌려주는 getShippingFee 함수를
//   "화살표 함수"와 "삼항 연산자"로 만드세요.
//   확인: console.log(getShippingFee(98000)); → 0
//         console.log(getShippingFee(42000)); → 3000


// TODO 3. 가격(price)과 할인 퍼센트(percent)를 받아 할인된 가격을 돌려주는 getDiscountedPrice 함수를 만드세요.
//   percent는 20처럼 "퍼센트 숫자"로 받아요. 할인 금액 = price * percent / 100
//   확인: console.log(getDiscountedPrice(49000, 20)); → 39200


// TODO 4. 상품 이름(name)과 수량(quantity)을 받아
//   '린넨 셔츠 2개를 장바구니에 담았어요.' 라는 문장을 돌려주는 makeCartMessage 함수를
//   화살표 함수 + 템플릿 리터럴로 만드세요.
//   확인: console.log(makeCartMessage('린넨 셔츠', 2));


// TODO 5. 위에서 만든 함수들을 함께 써 보세요.
//   49000원짜리 니트를 20% 할인한 가격에 배송비를 더해 finalPrice 변수에 넣고,
//   formatPrice로 '최종 결제 금액: 42,200원' 처럼 출력하세요.
//   힌트: 할인가 → getShippingFee(할인가) → 둘을 더하기
