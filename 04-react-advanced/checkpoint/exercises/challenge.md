# React 점검 도전 과제 — 찜 목록 페이지 (점수에 들어가지 않아요)

코딩 문제를 끝냈다면 `checkpoint-test-shop` 에 기능을 하나 더 붙여 보세요. TODO 는 없어요.

## 요구사항
1. 머리글 메뉴에 `찜 2` 처럼 **찜 개수**가 보이는 메뉴를 더해요. 누르면 `/likes` 로 가요.
2. `/likes` 에는 찜한 상품 카드만 보여요. (목록과 같은 반응형 칸)
3. 찜한 게 없으면 `아직 찜한 상품이 없어요.` 와 `상품 보러 가기 →` 링크.

## 힌트
- `likedIds` 는 이미 App 에 있어요. `Layout` 에 개수를 props로 넘기려면 `<Route element={<Layout likedCount={likedIds.length} />}>` 처럼 써요.
- 찜한 상품만 = `products.filter((product) => likedIds.includes(product.id))` (계산값)
- 이 기능은 React 복습 ②(`day19a-review`) 기본 과제와 같아요. 막히면 그 README와 정답을 보세요. 오늘은 **안 보고** 먼저 해 보는 게 목표예요.
