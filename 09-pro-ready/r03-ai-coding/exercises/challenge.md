# R03 도전 과제 — 질문부터 기록까지 혼자: 카테고리 필터

목록 페이지(`/items`)에 **카테고리 필터 버튼**을 붙여 보세요. 이번엔 코드를 처음부터 AI에게 부탁하되,
**질문 쓰기 → 받은 코드 검증 → 고치기 → 기록**까지 오늘 배운 순서를 혼자 해 보는 게 과제예요.

## 만들 것 (요구사항 = 질문에 넣을 "원하는 결과")
1. 카드 목록 위에 버튼: **전체 · 산책 · 카페 · 행사 · 전시** (카테고리 이름은 `data/items.ts` 에서 뽑기)
2. 버튼을 누르면 그 카테고리 카드만 보인다. "전체"는 모두.
3. 지금 고른 버튼은 `aria-pressed="true"` 이고, 모양도 다르다 (`bg-primary text-on-primary`).
4. 목록 위에 "6곳"처럼 개수가 보이고, 바뀌면 화면 낭독기가 읽는다 (`role="status"`).
5. 키보드 `Tab` + `Enter` 로 모두 쓸 수 있다.

## 지킬 규칙 (= 질문의 "규칙")
- `app/items/page.tsx` 는 **서버 컴포넌트 그대로**. 상태가 필요한 부분만 `'use client'` 새 컴포넌트(`components/CategoryFilter.tsx`)로.
- 카드는 이미 있는 `components/Card.tsx` 를 그대로 쓴다.
- 색·간격은 `app/tokens.css` 의 토큰 클래스만. 새 패키지 설치 없음.

## 제출 (docs/ai-log.md 에)
1. 내가 보낸 질문 **원문** (질문 틀 형식)
2. 받은 코드에서 **고친 곳**과 이유 (없었다면 "없음"과 확인 방법)
3. 확인한 것: `npm run lint`, `npm run build`, 키보드, 320px 화면
4. 기록 표 한 줄

## 힌트
- AI가 준 코드에서 `any`, `as`, `!`, `@ts-ignore`가 보이면 [읽기 사전](../../../docs/shared/ts-reading.md) 3절로 확인하고, 진짜 타입(`Item[]`, `useState('전체')` 등)으로 바꿔 보세요. `npm run lint`가 `any`를 잡아 줘요.
- 카테고리 목록 뽑기: `['전체', ...new Set(items.map((item) => item.category))]` — `Set`은 겹치는 값을 하나로 줄여 주는 상자예요. AI가 이걸 쓰면 무슨 뜻인지 **되물어서** 이해한 뒤에 쓰세요.
- 서버 페이지에서 데이터를 읽어 props로 넘기는 모양은 Day 23 `ProductBrowser` 와 같아요.
- AI가 `useEffect` 로 거른 목록을 따로 state에 담는 코드를 주면, "state 하나(고른 카테고리)로 계산만 해도 되지 않나요?" 하고 되물어 보세요. (react.dev "You Might Not Need an Effect")

정답 예시: `solutions/components/CategoryFilter.tsx`, `solutions/app/items/page.tsx`, `solutions/docs/ai-log.md`
