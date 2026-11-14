// Day 05 도전 과제 — 필터 버튼에 개수 달기 + 최저가 카드 강조
// 이번엔 TODO가 없어요. 아래 요구사항을 보고 직접 설계해 보세요.
// 주의: exercise.js 와 한 페이지에서 함께 실행돼요. exercise.js 에서 만든 이름
//      (shopTitle, countText, filterButtons, formatPrice, createProductCard, productList, cards)을
//      또 const 로 만들면 "이미 만든 이름" 오류가 나요. 새 이름을 쓰세요.
//      기본 과제의 filterButtons 처럼 이미 있는 것은 그대로 가져다 써도 돼요.
//
// 1. 필터 버튼 글자를 '전체 (8)', '상의 (2)', '하의 (2)', '신발 (2)', '가방 (2)' 처럼 바꾸세요.
//    힌트: querySelectorAll('.filter-btn') → forEach 로 버튼 하나씩
//          버튼의 원래 글자(button.textContent)와 같은 category 를 가진 상품만 filter 해서 개수(length)를 세요.
//          '전체'는 products.length 를 쓰면 돼요.
//
// 2. 가장 싼 상품의 카드에 테두리를 그려 강조하세요. (예: style.outline = '3px solid #ff9500')
//    힌트: ① 가장 싼 상품 찾기: let cheapest = products[0]; 로 시작해 for...of 로 더 싼 상품이 나오면 바꾸기
//          ② 화면의 카드들: document.querySelectorAll('.product-card') 는 products 와 같은 순서예요.
//             products.forEach((product, index) => { ... }) 로 돌다가 product.id === cheapest.id 인 index 를 찾으면
//             카드 목록의 [index] 번째 카드를 꾸미면 돼요.
