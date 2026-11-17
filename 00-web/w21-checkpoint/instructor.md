# W21 웹 기초 점검 — 강사용 평가 문제와 채점 기준

> 학생에게 나눠 주지 않아요. 둘째 날 2~3교시(60분, README "평가 문제" 절)에 실시하고, 결과로 보충 학습을 배정해요.
> A1~A6, B1·B2의 정답은 작성 때 Chrome에서 실제 계산값으로 확인했어요. A2·A3·A5는 README 문제 1·3·8과 같은 원리이고 숫자만 달라요.

## 구성과 배점 (100점)

| 영역 | 문항 | 배점 | 시간 |
|---|---|---|---|
| A. 결과 예상 (단답) | 6문항 × 5점 | 30 | 15분 |
| B. 코드 고치기 | 3문항 × 10점 | 30 | 15분 |
| C. 실기 (작은 구역 만들기) | 1문항 | 40 | 30분 |

통과 기준: **70점 이상**. 영역별로 절반 미만이면 그 영역 보충(아래 표).

---

## A. 결과 예상 (각 5점, 답만 맞으면 5점, 단위 빠지면 3점)

**A1.** `<p class="price sale" id="total">` 에 아래 CSS가 있을 때 글자색은?
```css
.price.sale { color: red; }
#total { color: blue; }
p.price { color: green; }
```
정답: **blue** (id가 가장 셈)

**A2.** `box-sizing` 을 따로 쓰지 않은 `div` 에 `width: 300px; padding: 10px 20px; border: 2px solid;` 일 때 보이는 폭(테두리 포함)은?
정답: **344px** (300 + 20×2 + 2×2)

**A3.** `display: flex; width: 500px; gap: 20px;` 안에 `flex: 1` 인 자식 4개. 자식 하나의 폭은?
정답: **110px** ((500 − 20×3) ÷ 4)

**A4.** 아래 CSS에서 화면 폭 700px일 때 열 수는?
```css
.list { display: grid; grid-template-columns: 1fr; }
@media (width >= 768px) { .list { grid-template-columns: repeat(3, 1fr); } }
```
정답: **1열** (768 미만)

**A5.** `width: 480px; aspect-ratio: 4 / 3;` 의 높이는?
정답: **360px**

**A6.** `:root { --space: 24px; } .box { padding: var(--spcae, 10px); }` (오타 주의) 의 안쪽 여백은?
정답: **10px** (`--spcae` 는 없으니 기본값)

---

## B. 코드 고치기 (각 10점)

채점: 문제 원인을 맞게 말함 4점 + 고친 코드가 맞음 6점.

**B1.** 넓은 화면(1280px)에서도 카드가 **항상 1열**이에요. 원인을 말하고 고치세요.
```css
@media (width >= 768px) { .cards { grid-template-columns: repeat(3, 1fr); } }
.cards { display: grid; grid-template-columns: 1fr; }
```
정답: 미디어쿼리 안의 `.cards` 와 아래 `.cards` 는 힘이 같아서 **나중에 쓴** 1열 규칙이 이겨요. 기본(모바일) 규칙을 위에, `@media` 를 아래로 옮기면 돼요.
```css
.cards { display: grid; grid-template-columns: 1fr; }
@media (width >= 768px) { .cards { grid-template-columns: repeat(3, 1fr); } }
```

**B2.** 배지가 카드 오른쪽 위가 아니라 페이지 오른쪽 위에 붙어요.
```css
.card { width: 240px; }
.badge { position: absolute; top: 8px; right: 8px; }
```
정답: `.card { position: relative; }` 추가 (absolute의 기준이 될 조상이 없음)

**B3.** 접근성 문제를 2개 찾아 고치세요.
```html
<div class="menu" onclick="openMenu()">메뉴</div>
<img src="images/hero.png">
```
정답: ① 누르는 것은 `<button type="button">` 으로 (div는 Tab으로 못 가고 키보드로 못 누름) ② `<img>` 에 `alt` (장식이면 `alt=""`). 하나당 5점.

---

## C. 실기 (40점, 30분)

**과제**: 아래 조건으로 "매장 안내" 구역 하나를 만들어 `store.html` + `store.css` 로 제출.
- 제목 1개(h2), 매장 카드 3개(그림 `docs/shared/images/` 의 `cafe.jpg`·`market.jpg`·`gallery.jpg`, 매장 이름, 주소 한 줄)
- 모바일 1열, 768px 이상 3열
- 색·간격은 CSS 변수(토큰)로
- 카드에 마우스를 올리면 그림자가 부드럽게 진해지고, 동작 줄이기에서는 끄기

| 항목 | 기준 | 점수 |
|---|---|---|
| 마크업 | 시맨틱 태그(section·h2·ul/li 또는 article), 모든 img에 알맞은 alt | 10 |
| 토큰 | `:root` 에 변수 3개 이상 만들고 `var()` 로 사용, 숫자 직접 쓰기 최소 | 8 |
| 반응형 | 모바일 우선 `@media (width >= 768px)` 로 1열 → 3열, 375px에서 가로 스크롤 없음 | 10 |
| 그림 | `max-width: 100%` 또는 `width: 100%`, 비율 유지(`aspect-ratio`/`object-fit` 등) | 4 |
| 움직임·접근성 | transition은 평소 규칙에, `prefers-reduced-motion` 에서 끄기 | 8 |

감점: HTML 검사 오류 1개당 −1(최대 −4).

---

## 결과로 보충 배정하기

| 약한 영역 | 보충 자료 | 확인 방법 |
|---|---|---|
| A1·A6 (우선순위·변수) | W06, W17 | README 문제 2·7을 말로 설명 |
| A2·A3·A5 (크기 계산) | W08, W11, W15 | DevTools Computed 탭으로 숫자 3개 확인시켜 보기 |
| A4·B1 (반응형) | W14, W19 Step 8~10 | 기기 모드에서 1열 → 3열 바뀌는 순간 보여 주기 |
| B2 (position) | W12 | README 문제 5를 relative 넣고 빼며 시연 |
| B3·C 접근성 | W03·W04·W20 품질 점검 D | 키보드만으로 내 W20 페이지 끝까지 가기 |
| C 전체 40% 미만 | W18~W20 다시 보기 + `solutions/` 비교 | 다음 날 아침 15분 개별 피드백 |

> 메모: 보충 학습은 다음 Figma 단원(F01~) 기간의 자습 시간에 하도록 안내해요. 87~88일차 JS 마무리 실습에서 W20 페이지를 다시 쓰므로, W20을 못 끝낸 학생은 그 전까지 `w20-publishing-3/examples/` 를 시작점으로 쓰게 해요.
