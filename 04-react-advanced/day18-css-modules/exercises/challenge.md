# Day 18 도전 과제 — 카드형 / 목록형 보기 전환

쇼핑앱에서 자주 보는 "보기 방식 바꾸기" 버튼을 만들어요. 이번엔 TODO가 없어요. 직접 설계해 보세요.
고칠 파일: `src/pages/ProductListPage.jsx`, `src/pages/ProductListPage.module.css`

## 요구사항
1. 상품 개수(`8개 상품`) 줄 오른쪽(또는 아래)에 버튼 하나를 만드세요. 글자는 지금 보기 방식에 따라 바뀌어요.
   - 카드형일 때: `목록형으로 보기`
   - 목록형일 때: `카드형으로 보기`
2. 버튼을 누를 때마다 보기 방식이 바뀌어요. 처음은 카드형이에요.
3. **목록형**일 때는 카드가 한 줄에 하나씩, 위에서 아래로 쌓여요. 카드 너비는 최대 480px.
4. 이 모든 모양 차이는 **조건부 클래스**로만 만드세요. (`style={...}` 은 쓰지 않아요)

## 힌트
- 보기 방식은 바뀌는 값이니 `useState` 로 기억해요. 예) `const [isListView, setIsListView] = useState(false);`
- 버튼을 누르면 `setIsListView(!isListView)` — Day 13의 토글과 같아요.
- `ul` 의 class: 목록형이면 `list` + `listView`, 아니면 `list` 하나만. Step 5와 같은 모양이에요.
- 목록형 CSS는 `ProductListPage.module.css` 에:
  - `.listView` → `flex-direction: column;`
  - 카드는 `ProductCard.module.css` 의 class라 이 파일에서 이름으로 부를 수 없어요. 대신 **태그 이름 선택자**를 쓰면 돼요: `.listView li { ... }`
- 카드 너비는 `ProductCard.module.css` 에서 `width: 220px` 로 정해져 있어요. 목록형에서 `width: 100%; max-width: 480px;` 로 덮어쓰려면 어느 쪽이 이겨야 할까요? (힌트: `.listView li` 는 class 1개 + 태그 1개라 `.card` 보다 **선택자 점수**가 높아요)

## 다 했다면 더 해 보기 (선택)
- 지금 보기 방식인 버튼을 강조하고 싶다면? 버튼을 `카드형` / `목록형` 두 개로 나누고, 선택된 쪽에만 `isActive` 를 붙여 보세요. (카테고리 버튼과 같은 방법)

정답은 `solutions/src/pages/ProductListPage.jsx` 와 같은 폴더의 `.module.css` 에 있어요. 먼저 스스로 끝까지 해 본 다음 비교하세요.
