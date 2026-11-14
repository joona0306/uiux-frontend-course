# F04 도전 과제 — 카테고리 버튼 컴포넌트

`docs/shared/product-app-markup.html` 의 카테고리 버튼(`filter-btn`)은 **누른 버튼 하나만** 강조돼요(`is-active`). 이걸 컴포넌트로 만들어 보세요.

## 조건
1. 컴포넌트 세트 `FilterButton`, Variant 속성 `selected` = `false` / `true`.
   - `true`: Fill `2563EB`, 글자 `FFFFFF`
   - `false`: Fill `FFFFFF`, Stroke 1 `E5E7EB`, 글자 `111827`
2. Text 속성 `label`.
3. 프레임 `filters`(Horizontal, Gap 8)에 인스턴스 5개: `전체`(selected true), `상의` `하의` `신발` `가방`(false).

## 힌트
- `false` 에만 테두리가 있으면 크기가 어떻게 될까요? Button에서 쓴 방법(투명 Stroke)을 떠올리세요.
- 속성 이름을 `isActive` 로 할지 `selected` 로 할지는 팀이 정하는 약속이에요. 오늘은 `selected` 로 맞춰요. 코드의 클래스 `is-active` 와 뜻이 같다는 것을 속성 설명(description)에 적어 두면 개발자가 헷갈리지 않아요.
- F07에서 이 버튼을 누르면 `selected` 가 바뀌는 인터랙션을 붙여 볼 수 있어요(**Change to**).
