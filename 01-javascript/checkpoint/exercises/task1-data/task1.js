// JS 점검 실습 1 — 데이터 다루기 (20점)
// products 는 data.js 에 있어요. 다시 만들지 마세요.
// 각 TODO 아래에 함수를 만들고, "확인" 줄의 주석(//)을 지워 콘솔 결과가 예상과 같은지 보세요.

// TODO 1. (3점) 숫자를 '39,000원' 으로 바꾸는 formatPrice 를 화살표 함수로 만드세요.
//   확인: console.log(formatPrice(404000)); → 404,000원


// TODO 2. (4점) 카테고리 이름을 받아 그 카테고리 상품의 "이름만" 담은 배열을 돌려주는 getNamesByCategory
//   확인: console.log(getNamesByCategory('가방')); → ['미니 크로스백', '캔버스 토트백']
//         console.log(getNamesByCategory('모자')); → []


// TODO 3. (4점) 상품 배열을 받아 가격 합계(숫자)를 돌려주는 getTotalPrice
//   확인: console.log(getTotalPrice(products)); → 404000


// TODO 4. (4점) 상품 배열을 받아 가장 싼 상품(객체)을 돌려주는 getCheapest
//   확인: console.log(getCheapest(products).name); → 캔버스 토트백


// TODO 5. (5점) 상품 배열과 id 를 받아, 그 상품의 liked 만 뒤집은 "새 배열"을 돌려주는 toggleLiked
//   - 원래 배열(products)은 바뀌면 안 돼요.
//   확인: const changed = toggleLiked(products, 3);
//         console.log(changed[2].liked, products[2].liked); → true false
//         console.log(changed === products, changed[0] === products[0]); → false true
