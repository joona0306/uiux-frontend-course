# React 복습 ① 도전 과제 — 피드백 고치기

이번엔 TODO 가 없어요. 기본 과제를 끝낸 피드백 보드에 아래 기능을 더해 보세요.

## 요구사항
1. 피드백마다 **`고치기`** 버튼을 달아요. 누르면 글자 자리가 **입력창**으로 바뀌고, 버튼은 **`저장`** 이 돼요.
2. 입력창에는 원래 글이 들어 있고, 고친 뒤 `저장` 을 누르면 목록의 글이 바뀌어요. 빈 글로는 저장되지 않아요.
3. 거르기 버튼마다 **빈 목록 문구를 다르게** 보여 주세요.
   - `전체` 가 비면: `피드백이 없어요. 첫 피드백을 남겨 볼까요?`
   - `미해결` 이 비면: `남은 피드백이 없어요. 모두 해결했어요! 🎉`
   - `해결` 이 비면: `아직 해결한 피드백이 없어요.`

## 힌트
- "지금 고치는 중인가?"(`isEditing`, 참/거짓)와 "고치는 중인 글"(`draft`)은 **그 한 줄에서만** 쓰는 값이에요. 그러니 `FeedbackItem` 안에 state 로 둬도 돼요. (Day 15: 한 곳에서만 쓰는 state 는 그 컴포넌트에)
- 실제 피드백 글을 바꾸는 일은 데이터 주인 **App** 이 해요. App 에 `handleEdit(id: string, text: string)` 를 만들어 `onEdit` 이라는 props 로 내려 주세요. 모양은 `handleToggle` 과 같아요(`map` + `{ ...feedback, text }`).
- props 가 하나 늘었으니 `FeedbackItem.tsx` 의 `FeedbackItemProps` 에도 `onEdit: (id: string, text: string) => void;` 를 더해요. 안 더하면 `npm run build` 가 "그런 props 는 없어요"(TS2322·TS2339)라고 알려 줘요.
- `isEditing` 은 `useState(false)`, `draft` 는 `useState(feedback.text)` 처럼 처음값이 있으니 타입을 따로 안 적어도 돼요(추론).
- 입력창과 글자 중 하나만 보이게 하려면 `{isEditing ? (<input ... />) : (<p>...</p>)}` 처럼 삼항 연산자를 써요. (Day 14)
- 빈 목록 문구는 `return` 위에서 `let emptyText = ...;` + `if ... else if ...` 로 고르면 읽기 쉬워요. (조건이 여러 갈래일 때 쓰기 좋은 방법이에요)

다 했으면 `npm run build` 로 타입 오류가 없는지도 확인하세요.

정답 예시는 `solutions/src/` 의 `App.tsx`, `components/FeedbackItem.tsx` 에 있어요.
