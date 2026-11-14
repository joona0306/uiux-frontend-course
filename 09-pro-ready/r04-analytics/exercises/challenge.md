# R04 도전 과제 — 슬라이드 이벤트 설계하고 심기

`exercises/ga4-insight.md` 의 가상 데이터에는 `change_slide` 이벤트가 있었어요. 이걸 **직접 설계하고 내 사이트에 심어** 보세요.

## 1. 설계 먼저 (코드 전에)
아래 표를 `docs/ga4-plan.md`(새 파일)에 적어요. 프로젝트 2의 `ga4-plan.md` 2절과 같은 모양이에요.

| 알고 싶은 질문 | 이벤트 이름 | 언제 보내나 | 매개변수 (이름: 값) | 코드 위치 |
|---|---|---|---|---|
| 사람들이 홈 슬라이드를 넘겨 보나? 어느 쪽으로? | `change_slide` | ← → 버튼, 화살표 키로 넘길 때 | `direction`: `next` / `prev`, `slide_title`: 새로 보이는 장소 이름 | `components/ImageSlider.tsx` |

## 2. 심기
- `ImageSlider.tsx` 의 `showPrev`, `showNext` 안에서 `sendGAEvent` 를 불러요.
- 새로 보이는 슬라이드의 이름은 `slides[새 번호].title` 이에요. (`current` 는 **바뀌기 전** 슬라이드라는 점에 주의!)
- 같은 클릭에 이벤트가 **두 번** 가지 않게: 화살표 키(Step 10)는 `showPrev`/`showNext` 를 부르니까, 이벤트는 그 두 함수 안에만 넣으면 돼요.

## 3. 확인
- `.env.local` 에 측정 ID를 넣고 `npm run dev` → 슬라이드를 3번 넘긴 뒤 GA4 **실시간** 보고서의 **Event count by event name** 카드에 `change_slide` 가 보이면 성공.
- (선택) Tag Assistant 로 DebugView 에서 `direction` 값까지 확인.
- `npm run lint`, `npm run build` 통과.

## 4. 이번 이벤트로 확인할 것 한 줄
`docs/ga4-insight.md` 맨 아래에 `## 3. (도전) 이번 이벤트로 확인할 것` 절을 만들고, `change_slide` 숫자로 나중에 확인하고 싶은 것을 한 줄 적어요.

정답 예시: `solutions/components/ImageSlider.tsx`, `solutions/docs/ga4-plan.md`, `solutions/docs/ga4-insight-example.md`
