# Day 15 도전 과제 — 방명록 업그레이드

이번엔 TODO 가 없어요. 기본 과제를 끝낸 방명록에 아래 기능을 더해 보세요.

## 요구사항
1. **남은 글자 수**: 메시지 입력창 아래에 `남은 글자 87자` 처럼 보여 주세요. 최대 100자예요.
2. 메시지가 **100자를 넘으면** `남기기` 버튼을 누를 수 없게(비활성화) 하세요.
3. 방명록 글마다 **`♡ 0` 공감 버튼**을 달고, 누를 때마다 숫자가 1씩 올라가게 하세요.
4. 맨 위 요약 문장에 **공감 합계**도 보여 주세요. 예: `지금까지 3개의 글, 공감 5개`

## 힌트
- 1~2번은 GuestForm 안에서 끝나요. `100 - message.length` 를 계산하고, 버튼에 `disabled={참/거짓}` 을 주면 돼요.
  (`disabled` 는 HTML 의 그 속성이에요. JSX 에서는 `disabled={message.length > 100}` 처럼 중괄호로 참/거짓을 넘겨요.)
- 3~4번은 **state 끌어올리기** 연습이에요. 공감 수를 각 글 컴포넌트 안 state 로 두면, App 이 합계를 알 수 없어요.
  → 공감 수를 `entries` 의 각 객체에 `likes: 0` 으로 넣고, App 에 `handleLike(id)` 를 만들어 props 로 내려 주세요.
  (`handleToggle` 처럼 `map` 으로 그 글만 `{ ...entry, likes: entry.likes + 1 }`)
- 합계는 Day 04 에서 배운 `for...of` 반복으로 더해도 되고, `entries.reduce((sum, entry) => sum + entry.likes, 0)` 를 써도 돼요.
  (`reduce` 는 "배열을 하나의 값으로 줄이기" 함수예요. 처음 보면 반복문으로 해도 괜찮아요.)
- 방명록 한 줄을 `GuestItem` 컴포넌트로 나누면 App 이 깔끔해져요.

정답 예시는 `solutions/src/` 의 `App.jsx`, `components/GuestForm.jsx`, `components/GuestItem.jsx` 에 있어요.
