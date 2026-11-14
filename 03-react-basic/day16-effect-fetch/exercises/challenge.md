# Day 16 도전 과제 — 정렬과 "좋아요만 보기"

이번엔 TODO 가 없어요. 기본 과제를 끝낸 앱에 쇼핑몰다운 기능 두 개를 더해 보세요.
`src/index.css`(공통 CSS)는 **바꾸지 말고**, 새 스타일은 `src/App.css` 를 만들어 `App.tsx` 에서 `import './App.css';` 로 연결하세요.

## 요구사항
1. **정렬 선택 상자**: 카테고리 버튼 줄 오른쪽에 `<select>` 를 두고 `기본 순` / `낮은 가격 순` / `높은 가격 순` 을 고르게 하세요.
2. **좋아요만 보기**: 카테고리 버튼 줄에 `♥ 좋아요만` 버튼을 더하고, 켜면 좋아요한 상품만 보이게 하세요. 켜진 동안은 `is-active` 모양.
3. 검색·카테고리·좋아요만·정렬이 **모두 함께** 적용돼야 해요. (예: 신발 + 좋아요만 + 높은 가격 순)

## 힌트
- `<select>` 도 Day 15 의 입력창처럼 **제어 컴포넌트**예요. `value={sortOrder}` + `onChange={(event) => setSortOrder(event.target.value)}`
  `<option value="low">낮은 가격 순</option>` 처럼 각 option 에 value 를 줘요.
- 정렬은 배열의 `sort` 함수를 써요. `sort` 는 **원래 배열을 직접 바꾸기** 때문에, 먼저 복사한 뒤 정렬해요.
  `[...visibleProducts].sort((a, b) => a.price - b.price)` → 낮은 가격 순 (`b.price - a.price` 면 높은 가격 순)
- 정렬한 배열도 state 가 아니라 **계산값**이에요. visibleProducts 를 계산한 다음 줄에서 이어서 계산하세요.
- "좋아요만"은 참/거짓 state 하나와 filter 조건 하나면 돼요.
- 타입: `useState(false)`, `useState('default')` 처럼 처음값으로 알 수 있으면 `<타입>` 을 적지 않아도 돼요(추론). `sort((a, b) => ...)` 의 `a`, `b` 도 `Product` 로 저절로 정해져요.
- 끝나면 `npm run build` 와 `npm run lint` 가 오류 없이 끝나는지 확인하세요.

정답 예시는 `solutions/src/App.tsx` 와 `solutions/src/App.css` 에 있어요. **먼저 끝까지 해 본 다음** 비교하세요.
