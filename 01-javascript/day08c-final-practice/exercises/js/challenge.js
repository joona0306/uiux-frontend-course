// JS 마무리 실습 — 도전 과제: 추천 메뉴를 data/menu.json 에서 불러와 그리기
// 먼저 index.html 맨 아래의 challenge.js 줄 앞뒤 주석 기호(<!-- 와 -->)를 지우세요.
//
// 힌트만 있어요. Day 07(fetch·async/await·try...catch)과 Day 08(카드 함수)을 떠올려 보세요.
// - utils.js 의 formatPrice 를 import 해서 가격을 "5,500원" 모양으로
// - data/menu.json 에는 메뉴 6개가 있어요 (id, name, category, price, image)
// - 카드 구조와 클래스는 index.html 에 직접 쓴 카드와 똑같이:
//     li.product-card > img.product-image + div.product-info > span.product-category + h3.product-name + p.product-price
// - 불러오기에 성공하면 .product-list 를 비우고 6개를 그리기
// - 실패하면 console.error 만 하고, HTML에 써 둔 카드 4개는 그대로 두기
// - 이 파일도 type="module" 이라 exercise.js 와 변수 이름이 같아도 괜찮아요
