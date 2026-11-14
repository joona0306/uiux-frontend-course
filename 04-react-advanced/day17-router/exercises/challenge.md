# Day 17 도전 과제 — 이전 상품 / 다음 상품 버튼

이번엔 TODO가 없어요. 아래 요구사항을 보고 직접 설계해 보세요. 고칠 파일은 `src/pages/ProductDetailPage.jsx` 하나예요.

## 요구사항
1. 상세 페이지의 `← 목록으로` 링크 아래에 `← 이전 상품`, `다음 상품 →` 링크 두 개를 만드세요.
2. `/products/3` 에서 `← 이전 상품`을 누르면 `/products/2`, `다음 상품 →`을 누르면 `/products/4`로 가요.
3. 링크 글자에는 그 상품의 이름이 나오게 해 보세요. 예) `← 오버핏 니트`, `코튼 치노 팬츠 →`
4. 첫 상품(1번)에서는 `이전` 링크가, 마지막 상품(8번)에서는 `다음` 링크가 **보이지 않아야** 해요.

## 힌트
- 지금 상품의 번호는 `product.id`(숫자)예요. 이전 상품의 번호는 `product.id - 1` 이죠.
- `products.find(...)` 로 이전 상품(`prevProduct`)과 다음 상품(`nextProduct`)을 찾아 보세요. 없으면 `undefined`가 나와요.
- "있을 때만 보여 주기"는 Day 14에서 배운 `&&` 를 써요. `{prevProduct && <Link ...>...</Link>}`
- 링크를 눌러 주소가 바뀌어도 같은 `ProductDetailPage`가 다시 그려질 뿐이에요. `useParams()`가 새 `id`를 알려 주니 따로 할 일은 없어요.

## 다 했다면 더 해 보기 (선택)
- 목록에서 `신발` 카테고리를 골라 둔 다음 상세 페이지에 갔다가 돌아오면, 카테고리가 다시 `전체`로 돌아가요. 왜 그럴까요?
  (힌트: 페이지를 떠나면 `ProductListPage` 컴포넌트가 화면에서 사라지고, 그 안의 state도 함께 사라져요. `products`처럼 `selectedCategory` state를 App으로 끌어올리면 어떻게 될까요?)

정답은 `solutions/src/pages/ProductDetailPage.jsx` 에 있어요. 먼저 스스로 끝까지 해 본 다음 비교하세요.
