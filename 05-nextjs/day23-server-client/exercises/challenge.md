# Day 23 도전 과제 — "♥ 좋아요만 보기" 버튼

카테고리 버튼 줄 맨 끝에 **"♥ 좋아요만"** 버튼을 하나 더 만들어 보세요.
켜면 하트를 누른 상품만 보이고, 다시 누르면 꺼져요.

## 요구사항
1. 하트를 2개 누르고 "♥ 좋아요만"을 켜면 `2개 상품`이 보인다.
2. 카테고리·검색과 **함께** 걸러진다. (예: 신발 + 좋아요만)
3. 켜져 있을 때는 버튼이 다른 버튼처럼 `is-active` 모양이 된다.
4. 좋아요만 켠 상태에서 하트를 끄면 그 상품이 목록에서 바로 사라진다.

## 왜 어려울까?
"좋아요만 보기"를 하려면 `ProductBrowser`가 **어떤 상품에 하트가 눌렸는지** 알아야 해요. 예전에는 하트 상태(`liked`)가 각 `LikeButton` 안에만 있어서 알 수 없었어요. 하지만 오늘 Step 8~9에서 찜 목록을 **`WishProvider`(Context)** 에 올려 두었죠. 이제 어디서든 `useWish()` 로 꺼내 볼 수 있어요.

## 힌트
- `ProductBrowser.tsx` 에 `import { useWish } from '@/context/WishContext';` 를 추가하고, 컴포넌트 안에서 `const { wishIds } = useWish();` 로 찜한 상품의 `id` 목록(`number[]`)을 꺼내요.
- "좋아요만" 켜짐/꺼짐은 이 화면에서만 쓰는 값이라 `useState` 하나(`onlyLiked`, 처음 값 `false` → `boolean` 으로 추론)로 기억해요.
- 거르는 조건에 `wishIds.includes(product.id)` 를 `&&` 로 더해요. (`onlyLiked` 가 꺼져 있으면 모두 통과해야 해요: `!onlyLiked || ...`)
- 버튼은 카테고리 버튼들과 같은 `filter-btn` 클래스를 쓰고, 켜졌을 때 `is-active` 를 더해요.
- Context 없이 풀려면(Day 15 방법) 좋아요 상태를 `ProductBrowser` 로 **끌어올려** `liked`·`onToggle` props 를 내려야 해요. Context 덕분에 그 수고가 없어졌어요.

정답 예시는 `solutions/components/ProductBrowser.tsx` 에 있어요. 먼저 스스로 해 본 다음 비교하세요.
