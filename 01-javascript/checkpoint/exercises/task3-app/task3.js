// JS 점검 실습 3 — 상품 찾기 앱 (25점)
// 규칙: "이벤트 → 상태 바꾸기 → render()". 상태와 화면 요소는 미리 만들어 두었어요.
// Live Server 로 여세요. (fetch 와 import 를 써요)

import { formatPrice } from './utils.js';

let products = [];
let selectedCategory = '전체';
let searchText = '';

const searchForm = document.querySelector('.search-form');
const categorySelect = document.querySelector('#category-select');
const keywordInput = document.querySelector('#keyword');
const keywordError = document.querySelector('#keyword-error');
const countText = document.querySelector('.result-count');
const resultList = document.querySelector('.result-list');
const emptyMessage = document.querySelector('.empty');

// TODO 1. (6점) loadProducts 함수를 만들고 불러 주세요.
//   - './data/products.json' 을 fetch, response.ok 가 아니면 throw
//   - 받은 배열을 products 에 넣고 render()
//   - 실패하면 console.error(error) 와 함께 countText 에 '상품을 불러오지 못했어요.'


// TODO 2. (5점) 지금 상태로 보여 줄 상품 배열을 돌려주는 getVisibleProducts
//   - 카테고리: '전체' 이거나 상품 카테고리와 같으면 통과
//   - 이름: product.name 에 searchText 가 들어 있으면 통과 (검색어가 '' 면 모두 통과)


// TODO 3. (5점) render 함수
//   - .result-list 를 비우고, 보여 줄 상품마다 <li> 에 '린넨 셔츠 · 상의 · 39,000원' 을 textContent 로
//   - countText 는 '3개 상품', 0개면 .empty 보이기 (hidden)


// TODO 4. (3점) 카테고리를 고르면(change) selectedCategory 를 바꾸고 render()


// TODO 5. (6점) 폼 제출(찾기)
//   - 새로고침 막기
//   - 상품 이름 칸이 비었으면 '검색어를 입력해 주세요.', 2글자보다 짧으면 '2글자 이상 입력해 주세요.'
//     → keywordError 에 문구, keywordInput 에 aria-invalid="true", keywordInput 으로 focus, 그리고 끝(return)
//   - 맞으면 문구를 비우고 aria-invalid 를 지운 뒤, searchText 를 입력값(앞뒤 빈칸 자르기)으로 바꾸고 render()
//   - 힌트: keywordInput.validity.valueMissing / keywordInput.validity.tooShort
