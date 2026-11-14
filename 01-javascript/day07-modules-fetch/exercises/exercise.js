// Day 07 기본 과제 — 상품 이름표 불러오기
// index.html 을 반드시 Live Server 로 여세요. (더블클릭으로 열면 모듈과 fetch 가 막혀요)
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요.
// TODO 3·5·6 은 try 안에, TODO 4 는 try 안(한 줄) + catch 안에 써요. 번호 순서대로 하세요.

// TODO 2. utils.js 에서 formatPrice 를 가져오세요. (import 는 파일 맨 위에 써요)


const statusText = document.querySelector('.status-text');
const nameList = document.querySelector('.name-list');

async function loadProducts() {
  try {
    // TODO 3. fetch 로 './products.json' 을 받아 response 에 넣고,
    //   response.json() 으로 바꿔 products 에 넣은 뒤 console.log 로 출력하세요. (await 두 번)
    //   예상 결과: 콘솔에 상품 8개짜리 배열
    //   TODO 4 ①: fetch 줄 바로 아래에 if (!response.ok) { throw new Error('...'); } 를 넣으세요.


    // TODO 5. statusText 에 '총 8개 상품을 불러왔어요' 를 보여 주세요.
    //   힌트: 8 은 배열의 length 로


    // TODO 6. 상품마다 <li> 를 만들어 '린넨 셔츠 — 39,000원' 처럼 글자를 넣고 nameList 에 넣으세요.
    //   힌트: map 으로 li 배열을 만들고 nameList.append(...배열)

  } catch (error) {
    // TODO 4 ②: console.error 로 오류를 찍고, statusText 에 '불러오지 못했어요.' 를 보여 주세요.
    //   확인: TODO 3 의 './products.json' 을 './product.json' 으로 잠깐 틀리게 써서 안내 문구가 나오는지 보세요.

  }
}

loadProducts(); // 함수는 만들기만 하면 실행되지 않아요. 여기서 불러요.
