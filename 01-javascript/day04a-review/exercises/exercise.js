// JS 복습 ① 기본 과제 — 상품 데이터 가공하기
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 콘솔을 확인하세요.
// products 배열은 data.js 에 들어 있어요. 이 파일에서 products 를 다시 만들지 마세요.

// TODO 1. 숫자 가격을 '39,000원' 모양으로 돌려주는 formatPrice 함수를 화살표 함수로 만드세요.
//   확인: console.log(formatPrice(89000)); → 89,000원


// TODO 2. categories 배열(['상의', '하의', '신발', '가방'])을 만들고, forEach 로 하나씩 꺼내
//   그 카테고리 상품이 몇 개인지 출력하세요. (filter 한 결과의 length)
//   예상 결과(4줄): 상의: 2개 / 하의: 2개 / 신발: 2개 / 가방: 2개


// TODO 3. for...of 로 모든 가격을 더해 totalPrice 에 담고,
//   평균 가격(averagePrice = 합계 ÷ 상품 개수)을 formatPrice 로 출력하세요.
//   예상 결과: 평균 가격: 50,500원


// TODO 4. 가장 비싼 상품을 찾아 mostExpensive 에 담고 출력하세요.
//   힌트: let mostExpensive = products[0]; 로 시작해서, for...of 로 돌며
//         지금 상품 가격이 더 크면 mostExpensive 를 그 상품으로 바꿔요.
//   예상 결과: 가장 비싼 상품: 레더 로퍼 (89,000원)


// TODO 5. 가격이 40000원 "미만"인 상품만 골라, 가격을 20% 내린 복사본 배열 saleProducts 를 만드세요.
//   힌트: filter 다음에 map, map 안에서는 (product) => ({ ...product, price: product.price - product.price * 0.2 })
//         객체를 바로 돌려줄 때는 => ({ ... }) 처럼 괄호로 감싸요 (Day 04 Step 16)
//   그다음 saleProducts 를 forEach 로 돌며 '이름 가격' 을 출력하세요.
//   예상 결과(3줄): 린넨 셔츠 31,200원 / 미니 크로스백 28,000원 / 캔버스 토트백 23,200원


// TODO 6. 원본이 그대로인지 확인하세요. products[0].price 와 saleProducts[0].price 를 한 줄에 출력.
//   예상 결과: 39000 31200
