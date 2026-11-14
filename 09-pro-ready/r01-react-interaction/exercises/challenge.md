# R01 도전 과제 — 키보드로 움직이는 탭

상세 페이지(`/items/1`)의 설명 글 자리에 **"소개 / 방문 팁" 탭**을 만들어 보세요.
JS 인터랙션 ①에서 만든 탭을 React로, 그리고 **키보드와 화면 낭독기로도 쓸 수 있게** 만드는 과제예요.

## 요구사항
1. 탭 버튼 2개("소개", "방문 팁")가 한 줄로 있고, 누르면 아래 내용이 바뀐다.
   - 소개: `item.description`
   - 방문 팁: 아무 문장(예: "평일 오전이 가장 한산해요.")
2. 고른 탭은 아래 테두리와 `text-primary`로 다르게 보인다.
3. 화면 낭독기가 "탭, 선택됨, 2개 중 1번째"처럼 알 수 있게 아래 속성을 쓴다.
   | 요소 | 속성 |
   |---|---|
   | 탭 버튼을 감싸는 `<div>` | `role="tablist"`, `aria-label="장소 정보"` |
   | 탭 버튼 | `role="tab"`, `aria-selected={고른 탭인가}`, `aria-controls="panel-…"`, `id="tab-…"` |
   | 내용 `<div>` | `role="tabpanel"`, `id="panel-…"`, `aria-labelledby="tab-…"`, `tabIndex={0}` |
4. 키보드:
   - `Tab`으로 탭 묶음에 들어오면 **고른 탭 하나에만** 포커스가 온다. 한 번 더 `Tab`이면 내용으로 간다.
   - 탭에 포커스가 있을 때 `→`/`←`로 옆 탭을 고르고 포커스도 옮긴다. 끝에서 `→`는 처음으로.
   - (더 해 보기) `Home`은 첫 탭, `End`는 마지막 탭.

## 힌트
- 탭 하나의 모양을 `type Tab = { id: string; label: string; content: string }`로 먼저 적으면 props 타입(`tabs: Tab[]`)이 쉬워요.
- 화살표 키 함수의 이벤트는 `KeyboardEvent<HTMLButtonElement>`예요 (`import type { KeyboardEvent } from 'react'`).
- 탭 목록은 배열로 props에 받으면 편해요: `tabs={[{ id: 'intro', label: '소개', content: … }, …]}`
- 상태는 "몇 번째 탭인가" 숫자 하나(`selectedIndex`)면 충분해요. 슬라이드(Step 8)와 같아요.
- "고른 탭 하나에만 `Tab`이 오게": 고른 탭은 `tabIndex={0}`, 나머지는 `tabIndex={-1}`.
  (`-1`은 "`Tab`으로는 못 오지만 `focus()`로는 올 수 있음")
- 내용 `<div>`는 탭 수만큼 **모두** 그리고, 고르지 않은 것은 `hidden={index !== selectedIndex}`로 숨겨요. 그래야 모든 탭의 `aria-controls`가 실제로 있는 패널을 가리켜요(R01 Step 2 모바일 메뉴와 같은 이유).
- 화살표 키로 포커스를 옮기려면 그 탭 요소에 `focus()`를 불러야 해요. 탭마다 `id`가 있으니
  `document.getElementById('tab-' + id)?.focus()` 처럼 찾아도 돼요. (`getElementById`는 못 찾으면 `null`이라 `?.`가 필요해요)
- 상세 페이지는 서버 컴포넌트예요. 탭은 `'use client'`가 붙은 **새 컴포넌트**(`components/Tabs.tsx`)로 만들어 넣으세요.
- 참고 문서: W3C WAI-ARIA Authoring Practices "Tabs Pattern" — https://www.w3.org/WAI/ARIA/apg/patterns/tabs/

## 확인
- 마우스 없이: `Tab`으로 "소개" 탭 → `→` → "방문 팁"이 골라지고 내용이 바뀐다 → `Tab` → 포커스가 내용 상자로.
- `F12` → Elements에서 고른 탭의 `aria-selected="true"`, 다른 탭은 `"false"`.
- `npm run lint`, `npm run build` 통과.

정답 예시는 `solutions/components/Tabs.tsx`와 `solutions/app/items/[id]/page.tsx`에 있어요.
