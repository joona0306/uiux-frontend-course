// JS 디버깅 연습 따라 치기 완성본 (버그를 모두 고친 뒤의 모습)
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// 각 Step 주석에 "처음에 일부러 넣었던 버그"를 적어 두었어요.

// ===== Step 2. 상태와 화면 요소 준비하기 =====
// 버그 ①: 처음에는 '.search' 를 '.serch' 로 쳤어요 → Step 6 에서 null 오류로 드러나요
import createProductCard from './card.js';

let products = [];
let searchText = '';

const searchInput = document.querySelector('.search');
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const emptyMessage = document.querySelector('.empty');

// ===== Step 3. render 함수 만들기 =====
// 버그 ②: 처음에는 emptyMessage 를 emptyMesage 로 쳤어요 → Step 4 에서 ReferenceError
function render() {
  const visibleProducts = products.filter((product) => product.name.includes(searchText));

  productList.innerHTML = '';
  productList.append(...visibleProducts.map((product) => createProductCard(product)));

  // ===== Step 8. 좋아요 개수 보여 주기 =====
  // 버그 ⑤: 처음에는 (product) => product.liked = true 로 쳤어요 (= 하나는 "넣기"!)
  const likedCount = products.filter((product) => product.liked).length;
  countText.textContent = `${visibleProducts.length}개 상품 · 좋아요 ${likedCount}개`;

  emptyMessage.hidden = visibleProducts.length > 0;
}

// ===== Step 4. 데이터 불러와서 그리기 =====
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json'); // 3절 일부러 틀려 보기 ③: 주소 오타 → 404
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json(); // 6절 일부러 틀려 보기 ⑥: await 를 빼면 Promise 가 들어가요
    // ===== Step 5. console.table 로 데이터 들여다보기 =====
    console.table(products);
    render();
  } catch (error) {
    console.error(error); // 개발자용: 진짜 오류 이름·줄 번호
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'; // 사용자용
  }
}

loadProducts();

// ===== Step 6. 검색창 연결하기 =====
// 버그 ④: 처음에는 event.target.value.trim 으로 괄호 () 를 빠뜨렸어요 → Step 7 에서 중단점으로 찾아요
searchInput.addEventListener('input', (event) => {
  searchText = event.target.value.trim();
  render();
});

// ===== Step 7. 중단점으로 한 줄씩 따라가기 =====
// (코드를 치는 단계가 아니라 Sources 패널에서 중단점을 쓰는 단계예요. 위 Step 6 의 리스너에 중단점을 걸었어요.)

// 6절 일부러 틀려 보기 ⑦: 위 render 함수의 마지막 } 를 지우면 SyntaxError 로 파일 전체가 실행되지 않아요
