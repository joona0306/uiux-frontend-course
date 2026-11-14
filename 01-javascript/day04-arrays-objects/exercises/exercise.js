// Day 04 기본 과제 — 상품 데이터 가공하기
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 콘솔을 확인하세요.

// 상품 데이터는 미리 넣어 두었어요. (수업 Step 5와 같은 데이터) 지우거나 바꾸지 마세요.
const products = [
  { id: 1, name: '린넨 셔츠', category: '상의', price: 39000, image: 'images/shirt.jpg', liked: false },
  { id: 2, name: '오버핏 니트', category: '상의', price: 49000, image: 'images/knit.jpg', liked: false },
  { id: 3, name: '와이드 데님', category: '하의', price: 59000, image: 'images/denim.jpg', liked: false },
  { id: 4, name: '코튼 치노 팬츠', category: '하의', price: 45000, image: 'images/chino.jpg', liked: false },
  { id: 5, name: '캔버스 스니커즈', category: '신발', price: 59000, image: 'images/sneakers.jpg', liked: false },
  { id: 6, name: '레더 로퍼', category: '신발', price: 89000, image: 'images/loafer.jpg', liked: false },
  { id: 7, name: '미니 크로스백', category: '가방', price: 35000, image: 'images/crossbag.jpg', liked: false },
  { id: 8, name: '캔버스 토트백', category: '가방', price: 29000, image: 'images/tote.jpg', liked: false }
];

// TODO 1. 숫자 가격을 '39,000원' 모양으로 돌려주는 formatPrice 함수를 화살표 함수로 만드세요.
//   확인: console.log(formatPrice(39000)); → 39,000원


// TODO 2. for...of로 모든 상품을 꺼내, 아래 모양으로 한 줄씩 출력하세요.
//   반복 블록 안에서 구조 분해로 name, category, price를 꺼내 쓰세요.
//   예상 결과(첫 줄): 린넨 셔츠 (상의) 39,000원


// TODO 3. filter로 category가 '신발'인 상품만 골라 shoes 변수에 넣고, 개수를 출력하세요.
//   예상 결과: 신발 상품 수: 2


// TODO 4. map으로 상품 이름만 모은 새 배열을 productNames 변수에 넣고 출력하세요.
//   예상 결과: ['린넨 셔츠', '오버핏 니트', '와이드 데님', '코튼 치노 팬츠', '캔버스 스니커즈', '레더 로퍼', '미니 크로스백', '캔버스 토트백']


// TODO 5. find로 id가 7인 상품을 찾아 foundProduct 변수에 넣고, 이름을 출력하세요.
//   예상 결과: 찾은 상품: 미니 크로스백


// TODO 6. 가격이 50000원 이상인 상품의 "이름만" 모은 배열을 expensiveNames 변수에 넣고 출력하세요.
//   힌트: filter로 거른 다음, 그 결과에 map
//   예상 결과: ['와이드 데님', '캔버스 스니커즈', '레더 로퍼']


// TODO 7. 전개 연산자로 id 2 상품(products[1])을 복사하면서 liked만 true로 바꾼 likedProduct를 만드세요.
//   그다음 likedProduct.liked 와 products[1].liked 를 한 줄에 출력해, 원본이 그대로인지 확인하세요.
//   예상 결과: true false
