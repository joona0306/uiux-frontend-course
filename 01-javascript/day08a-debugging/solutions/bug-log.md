# 버그 기록표 — 정답 예시 (기본 과제)

| 번호 | 증상 (화면·콘솔에서 본 것) | 어디서 확인했나 | 원인 (어느 줄, 무엇이 틀렸나) | 고친 코드 |
|---|---|---|---|---|
| ① | 화면이 `불러오는 중...`에서 멈춤. 콘솔에 `.../util.js` 와 `404 (Not Found)` | Console, Network (`util.js` 줄의 Status 404) | `import` 경로 오타 `'./util.js'`. 모듈 하나를 못 가져오면 `exercise.js` 전체가 실행되지 않아요 | `import { formatPrice } from './utils.js';` |
| ② | `상품을 불러오지 못했어요...`. 콘솔에 `TypeError: products.filter is not a function` (`at getVisibleProducts` → `at render` → `at loadProducts`) | Console (오류 아래 호출 순서), Sources 중단점에서 `products` 값이 `Promise` | `response.json()` 앞에 `await`가 빠져 `products`에 배열 대신 Promise가 들어감 | `products = await response.json();` |
| ③ | 오류는 없는데 `0개 상품` + `조건에 맞는 상품이 없어요.` | Sources: `getVisibleProducts` 안에 중단점 → `matchCategory`가 늘 `false` | `selectedCategory === '전체' && ...` — '전체'일 때 "그리고"라서 상품 카테고리도 '전체'여야 통과 | `\|\|` 로 바꾸기 |
| ④ | 카드는 8장인데 사진 자리에 상품 이름 글자만 보임 | Network: `undefined` 라는 이름의 요청이 404, Elements: `<img src="undefined">` | `product.img` — 데이터에 없는 속성이라 `undefined` | `image.src = product.image;` |
| ⑤ | 카테고리 버튼을 눌러도 아무 반응 없음, 오류도 없음 | Console에 `console.log(filterButtons.length)` → `0` | 선택자 오타 `'.filter-button'` (HTML 클래스는 `filter-btn`). `querySelectorAll`은 못 찾으면 `null`이 아니라 **빈 목록**이라 오류가 안 나요 | `document.querySelectorAll('.filter-btn')` |
| ⑥ | 검색어를 쳐도 안 걸러지다가, Enter를 치거나 다른 곳을 누르면 그때 걸러짐 | Sources: 리스너 안 중단점이 글자를 칠 때는 안 멈추고 Enter 때만 멈춤 | `'change'` 이벤트는 값이 "확정"될 때 한 번 (Day 06) | `addEventListener('input', ...)` |
| ⑦ | 하트를 눌러도 그대로 ♡ | Sources: `toggleLike` 안 중단점 → `id` 가 `'린넨 셔츠'` (글자) | 카드에서 `toggleLike(product.name)` 으로 이름을 넘김. `toggleLike` 는 `product.id === id` 로 비교 | `toggleLike(product.id);` |

## 배운 점 (예시)
- 오류가 **나는** 버그(①②)보다 오류가 **안 나는** 버그(③~⑦)가 더 많았다. 오류가 없으면 "값을 직접 보기"(중단점, `console.log`)가 답이다.
- `querySelector`는 못 찾으면 `null`(→ 오류), `querySelectorAll`은 빈 목록(→ 조용히 아무 일도 안 함).
- 오류가 난 줄과 원인이 있는 줄은 다를 수 있다(②는 `getVisibleProducts`에서 났지만 원인은 `loadProducts`).
