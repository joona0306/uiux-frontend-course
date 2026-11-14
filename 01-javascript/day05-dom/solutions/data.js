// 상품 데이터 (docs/shared/products-js.json 과 같은 내용을 JS 배열로 옮긴 것)
// 이 파일은 직접 치지 않아도 돼요. 강의 자료에서 복사해 쓰세요.
// main.js 보다 먼저 연결되어 있어서, main.js 에서 products 라는 이름으로 바로 쓸 수 있어요.
const products = [
  { id: 1, name: '린넨 셔츠', category: '상의', price: 39000, image: 'images/shirt.png', liked: false },
  { id: 2, name: '오버핏 니트', category: '상의', price: 49000, image: 'images/knit.png', liked: false },
  { id: 3, name: '와이드 데님', category: '하의', price: 59000, image: 'images/denim.png', liked: false },
  { id: 4, name: '코튼 치노 팬츠', category: '하의', price: 45000, image: 'images/chino.png', liked: false },
  { id: 5, name: '캔버스 스니커즈', category: '신발', price: 59000, image: 'images/sneakers.png', liked: false },
  { id: 6, name: '레더 로퍼', category: '신발', price: 89000, image: 'images/loafer.png', liked: false },
  { id: 7, name: '미니 크로스백', category: '가방', price: 35000, image: 'images/crossbag.png', liked: false },
  { id: 8, name: '캔버스 토트백', category: '가방', price: 29000, image: 'images/tote.png', liked: false }
];
