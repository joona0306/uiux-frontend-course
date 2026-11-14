// Day 07 기본 과제 정답 예시

// TODO 2. 중괄호 { } 안의 이름은 utils.js 에서 export 한 이름과 똑같아야 해요. 경로는 ./ 와 .js 까지.
import { formatPrice } from './utils.js';

const statusText = document.querySelector('.status-text');
const nameList = document.querySelector('.name-list');

// TODO 3. await 는 async 함수 안에서만 쓸 수 있어요.
async function loadProducts() {
  // TODO 4. 실패할 수 있는 코드는 try 안에. 실패하면 catch 로 바로 건너뛰어요.
  try {
    const response = await fetch('./products.json');
    if (!response.ok) {
      // fetch 는 404 여도 실패로 치지 않아요. 그래서 ok 를 직접 확인해서 오류를 던져요.
      throw new Error(`불러오기 실패 (상태 코드 ${response.status})`);
    }
    const products = await response.json();
    console.log(products);

    // TODO 5. 개수는 데이터에서 계산
    statusText.textContent = `총 ${products.length}개 상품을 불러왔어요`;

    // TODO 6. 사용자 입력이 아닌 데이터라도 글자는 textContent 로 넣는 습관을 들여요
    const items = products.map((product) => {
      const item = document.createElement('li');
      item.textContent = `${product.name} — ${formatPrice(product.price)}`;
      return item;
    });
    nameList.append(...items);
  } catch (error) {
    console.error(error);                         // 개발자용
    statusText.textContent = '불러오지 못했어요.'; // 사용자용
  }
}

loadProducts();
