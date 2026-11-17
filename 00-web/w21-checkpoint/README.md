# W21. 웹 기초 점검

> 📅 과정 41~42일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 오늘은 **전부 AI 없이** 해요. 내 실력이 어디까지인지 보는 날이에요.

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 50분 · 훈련생 실습 총 350분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 20일 동안 HTML·CSS로 페이지 하나를 끝까지 만들었어요. 오늘은 **어디가 단단하고 어디가 흔들리는지** 스스로 확인하는 날이에요.
> 시험이 아니라 **건강검진**이에요. 틀린 곳을 찾으면 그게 오늘의 수확이에요.

> ✍️ **오늘의 약속**: 문제는 **코드를 실행하기 전에 손으로 먼저** 답을 적어요. 그다음 `examples/` 페이지를 열어 확인해요.

## 오늘 할 일 → 완료 기준 → 막히면 볼 곳

> ⏱ [첫날 1교시] 강사 설명 3분

| 오늘 할 일 | 완료 기준 | 막히면 볼 곳 |
|---|---|---|
| ① 개념 요약 표 읽기 | 표의 "한 줄 설명"을 가리고 말로 설명해 보기 | 표 오른쪽 "다시 볼 곳" |
| ② 문제 12개 (손으로 풀기 9개 + 말로 답하기 3개) | 예상 답을 먼저 적고, 1~9번은 `examples/` 로 확인, 10~12번은 정답 보기로 확인 | 문제마다 정답 보기 |
| ③ 작은 실습 (카드 3개 반응형 섹션) | 375px 1열, 768px 3열, 버튼이 카드 맨 아래 | `solutions/` |
| ④ 자기 점검표 → 보충 학습 | "아직"인 항목마다 다시 볼 W 단원을 정함 | 이 README "5. 보충 학습 안내" |

> 🧑‍🏫 **강사 체크포인트** — 첫날 끝: 문제 풀이 결과로 많이 틀린 문제 2~3개를 함께 풀기 / 둘째 날 2~3교시: 평가 문제(`instructor.md`) / 둘째 날 끝: 보충 학습 배정 확인

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] HTML·CSS 핵심 개념을 한 줄로 설명할 수 있다.
- [ ] CSS 코드를 보고 화면 결과(크기·색·배치)를 예상할 수 있다.
- [ ] 내가 약한 단원을 찾아 보충 계획을 세울 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 예상 결과 | 실행하기 **전에** 머릿속으로 계산한 답 |
| 계산된 값 (Computed) | 브라우저가 최종으로 정한 값. F12 → Elements → **Computed** 탭에서 볼 수 있어요 |
| 보충 학습 | 약한 단원의 자료를 다시 보고 따라 치기·바꿔보기를 한 번 더 하는 것 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

1. 강의 자료 `00-web/w21-checkpoint/` 를 엽니다. `examples/`(정답 확인용 페이지), `exercises/`(작은 실습), `solutions/`(작은 실습 정답)가 있어요.
2. 종이나 메모장을 준비하세요. 문제의 답을 **먼저 적어요.**
3. 정답 확인: `examples/index.html` 을 **Open with Live Server** 로 열고, **데스크톱 폭**(창을 넓게)에서 F12 → Elements에서 상자를 골라 보세요. 상자에 마우스를 올리면 크기가 보여요.

---

> 🔴 점검 회차예요. 여기부터 끝까지 **전부 AI 없이** 해요

## 1. 개념 요약 표

> ⏱ [첫날 1교시] 강사 설명 25분

| 묶음 | 개념 | 한 줄 설명 | 다시 볼 곳 |
|---|---|---|---|
| 웹의 원리 | HTML / CSS / 브라우저 | HTML은 뼈대(구조), CSS는 옷(모양), 브라우저가 둘을 읽어 화면을 그려요 | W01 |
| HTML | 문서 구조 | `<!DOCTYPE html>`, `<html lang="ko">`, `<head>`(정보), `<body>`(보이는 내용) | W02 |
| | 링크·이미지 | `<a href>` 는 이동, `<img src alt>` 의 `alt` 는 그림을 못 보는 사람에게 주는 설명 | W03 |
| | 시맨틱 태그 | `header` `nav` `main` `section` `article` `footer` — 뜻이 있는 상자. 제목은 h1 → h2 → h3 순서 | W04 |
| | 폼 | `<label for>` 와 `<input id>` 짝, `type` 으로 입력 종류 | W05 |
| CSS 기초 | 선택자·우선순위 | id > class > 태그. 같으면 **나중에 쓴 것**이 이겨요 | W06 |
| | 단위·글자 | px(고정), %(부모 기준), rem·em(글자 기준), vw(화면 폭 기준) | W07 |
| | 박스 모델 | content + padding + border (+ margin). `box-sizing: border-box` 면 width에 padding·border 포함 | W08 |
| | display | block(한 줄 차지, width 됨) / inline(글자처럼, width 안 됨) / inline-block / none | W09 |
| 배치 | flex | 한 방향 정렬. `gap`, `justify-content`(주축), `align-items`(교차축), `flex: 1` 로 나눠 갖기 | W10·W11 |
| | position | relative(기준 되기) / absolute(기준 안에서 자유 위치) / sticky(스크롤하다 붙기) / fixed(화면에 고정) | W12 |
| | grid | 2차원 칸. `grid-template-columns: repeat(3, 1fr)` | W13 |
| 반응형 | 미디어쿼리 | 모바일 먼저 쓰고 `@media (width >= 768px)` 로 넓은 화면만 덮어쓰기. viewport meta 필수 | W14 |
| | 유연한 값 | `max-width: 100%`(그림), `clamp(최소, 기준, 최대)`, `aspect-ratio: 16 / 9` | W15 |
| 움직임 | transition / animation | 값이 바뀔 때 부드럽게 / `@keyframes` 로 처음→끝. `prefers-reduced-motion` 이면 끄기 | W16·W20 |
| 정리 | CSS 변수(토큰) | `:root { --color-primary: … }` 만들고 `var(--color-primary)` 로 쓰기. 없으면 `var(--x, 기본값)` | W17 |
| 실무 | 퍼블리싱 순서 | 시안 분석 → 토큰 → 마크업 → 배치·반응형 → 움직임·접근성 → 점검 | W18~W20 |
| | 접근성 점검 | 포커스 표시, `alt`, 대비 4.5:1, 제목 순서, 키보드로 다 쓸 수 있는지. Lighthouse 100점 ≠ 완벽 | W20 |

---

## 2. 손으로 풀어 보는 문제 (예상 결과 쓰기)

> ⏱ [첫날 1~4교시] 훈련생 실습 120분

⏱ 바로 아래 본문 — 훈련생 실습 7분

각 문제의 코드는 **읽기만** 하세요(치지 않아요). 답을 적은 뒤 `examples/index.html` 에서 같은 번호의 상자를 확인하고, 정답 보기를 펼쳐요.

### 문제 1. 박스 크기

⏱ 훈련생 실습 17분

```css
.q1-box {
  width: 200px;
  padding: 20px;
  border: 5px solid #2563eb;
}
.q1-border-box {
  box-sizing: border-box;
}
```
`<div class="q1-box">` 와 `<div class="q1-box q1-border-box">` 의 **화면에 보이는 폭**(테두리 포함)은 각각 몇 px일까요?

<details>
<summary>정답 보기</summary>

**250px / 200px.** 기본(content-box)은 200 + 20×2 + 5×2 = 250. `border-box` 는 padding·border를 200 안에 넣어서 200. 그래서 페이지 맨 위에 `box-sizing: border-box` 를 모든 요소에 거는 거예요. → 틀렸다면 **W08**
</details>

### 문제 2. 누가 이길까 (우선순위)

⏱ 훈련생 실습 13분

```css
#q2-text { color: #2563eb; }  /* 파랑 */
.q2-text { color: #dc2626; }  /* 빨강 */
p { color: #15803d; }         /* 초록 */
.q2-later { color: #dc2626; } /* 빨강 */
.note { color: #7c3aed; }     /* 보라 */
```
① `<p class="q2-text" id="q2-text">` 와 ② `<p class="q2-later note">` 의 글자색은?

<details>
<summary>정답 보기</summary>

① **파랑** — id 선택자가 class·태그보다 세요(순서와 상관없이). ② **보라** — `.q2-later` 와 `.note` 는 둘 다 class 하나라 힘이 같아서 **나중에 쓴** `.note` 가 이겨요. → 틀렸다면 **W06**
</details>

### 문제 3. flex 나누기

⏱ 훈련생 실습 9분

```css
.q3-row { display: flex; gap: 30px; width: 600px; }
.q3-item { flex: 1; }
```
안에 `.q3-item` 이 3개면 하나의 폭은?

<details>
<summary>정답 보기</summary>

**180px.** 간격 2개(30×2 = 60)를 빼고 남은 540을 셋이 똑같이 나눠요. → 틀렸다면 **W11**
</details>

### 문제 4. grid 칸

⏱ 훈련생 실습 14분

```css
.q4-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  width: 640px;
}
```
칸이 4개면 ① 한 칸의 폭은? ② 4번째 칸은 어디에 놓일까요?

<details>
<summary>정답 보기</summary>

① **200px** — (640 − 20×2) ÷ 3. ② **둘째 줄 첫 칸.** 열이 3개라 4번째는 자동으로 다음 줄로 가요. → 틀렸다면 **W13**
</details>

### 문제 5. position 기준

⏱ 훈련생 실습 10분

```css
.q5-card { position: relative; width: 200px; height: 120px; }
.q5-badge { position: absolute; top: 8px; right: 8px; }
```
`.q5-badge` 는 어디에 놓일까요? `.q5-card` 의 `position: relative;` 를 지우면요?

<details>
<summary>정답 보기</summary>

카드의 **오른쪽 위 모서리에서 8px 안쪽.** `relative` 를 지우면 기준이 될 조상이 없어져서 **페이지(처음 화면) 오른쪽 위** 근처로 날아가요. absolute는 "가장 가까운, position이 있는 조상"을 기준으로 삼아요. → 틀렸다면 **W12**
</details>

### 문제 6. 모바일 우선 미디어쿼리

⏱ 훈련생 실습 11분

```css
.q6-list { display: grid; grid-template-columns: 1fr; }
@media (width >= 640px) { .q6-list { grid-template-columns: repeat(2, 1fr); } }
@media (width >= 1024px) { .q6-list { grid-template-columns: repeat(4, 1fr); } }
```
화면 폭이 ① 400px ② 800px ③ 1100px 일 때 각각 몇 열일까요?

<details>
<summary>정답 보기</summary>

① **1열** ② **2열** ③ **4열.** 1100px에서는 두 묶음이 다 맞지만, 아래에 쓴 1024px 묶음이 이겨요. 확인할 때는 DevTools 기기 모드에서 폭을 바꿔 보세요. → 틀렸다면 **W14**
</details>

### 문제 7. CSS 변수

⏱ 훈련생 실습 11분

```css
:root { --gap: 16px; }
.q7-card { --gap: 8px; padding: var(--gap); }
.q7-other { padding: var(--size, 12px); }
```
① `.q7-card` 의 안쪽 여백은? ② `.q7-other` 는? (`--size` 는 어디에도 없어요)

<details>
<summary>정답 보기</summary>

① **8px** — 변수도 가까운 곳(자기 자신)에서 정한 값이 먼저예요. ② **12px** — 변수가 없으면 쉼표 뒤의 **기본값**을 써요. → 틀렸다면 **W17**
</details>

### 문제 8. clamp와 aspect-ratio

⏱ 훈련생 실습 10분

```css
.q8-title { font-size: clamp(16px, 5vw, 32px); }
.q8-thumb { width: 320px; aspect-ratio: 16 / 9; }
```
① 화면 폭 400px일 때 글자 크기는? 800px일 때는? ② `.q8-thumb` 의 높이는?

> 확인할 때는 F12 → **기기 모드**(W14)에서 폭을 400, 800으로 바꾸고 Computed 의 `font-size` 를 보세요.

<details>
<summary>정답 보기</summary>

① **20px**(400의 5%) / **32px**(800의 5%는 40이지만 최대 32에서 멈춤). ② **180px** — 320 × 9 ÷ 16. → 틀렸다면 **W15**
</details>

### 문제 9. inline 요소의 width

⏱ 훈련생 실습 9분

```css
.q9-tag { width: 100px; background: #fef3c7; }
```
`<span class="q9-tag">태그</span>` 의 노란 배경 폭은 100px일까요?

<details>
<summary>정답 보기</summary>

**아니요.** `<span>` 은 inline이라 `width` 가 **무시**되고, 글자 "태그" 폭만큼만 칠해져요. 100px을 주고 싶으면 `display: inline-block;` 이 필요해요. → 틀렸다면 **W09**
</details>

### 🤔 말로 답하는 문제 (examples 확인 없음)

⏱ 훈련생 실습 9분

10. "쿠폰 받기"(이 페이지에서 모달을 여는 것)는 `<a>` 와 `<button>` 중 무엇으로 만들까요? 왜요?
11. 분위기만 주는 장식 그림의 `alt` 는 어떻게 쓸까요? `alt` 를 아예 빼면 안 되는 이유는?
12. `transition` 은 `.card` 와 `.card:hover` 중 어디에 쓸까요?

<details>
<summary>정답 보기</summary>

10. `<button type="button">`. 다른 곳으로 **이동**하면 링크, 이 페이지에서 **무언가 일어나면** 버튼이에요. (W04, W18)
11. `alt=""`. 빼 버리면 스크린 리더가 파일 이름을 읽어 줄 수 있어요. 빈 값은 "장식이니 건너뛰어"라는 뜻이에요. (W03, W18)
12. 평소 규칙 `.card`. `:hover` 에만 쓰면 마우스를 뗄 때는 순간이동해요. (W16, W20)
</details>

---

## 3. 작은 실습 — 이번 달 클래스 카드 3개

> ⏱ [첫날 4교시~둘째 날 2교시] 훈련생 실습 100분

`exercises/` 폴더를 복사해 `w21-practice` 로 이름을 바꾸고 VS Code로 엽니다. `index.html` 과 `style.css` 의 TODO를 순서대로 채워요. 그림 3장은 `images/` 에 들어 있어요.

할 일 요약:
1. `style.css` — 토큰과 기본 스타일
2. `index.html` — 시맨틱 마크업 (main > section > h1 + ul > li > article)
3. `style.css` — 카드 목록 모바일 1열 grid
4. `style.css` — 카드 안 세로 flex, "신청하기"를 카드 맨 아래 알약 버튼으로
5. `style.css` — 768px 이상 3열
6. `style.css` — 마우스 올리면 위로, 포커스 표시, 움직임 줄이기

완료 기준:
- 375px: 카드 1열, 가로 스크롤 없음
- 768px 이상: 카드 3열, "신청하기" 버튼이 세 카드 모두 **같은 높이**(맨 아래)에
- Tab 키로 "신청하기"에 가면 파란 테두리

정답은 `solutions/`. 주석에 "왜 이렇게 했는지"를 적어 두었어요.

---

## 평가 문제 (강사가 나눠 줘요)

> ⏱ [둘째 날 2~3교시] 훈련생 실습 60분

강사가 평가 문제를 나눠 줘요. **A 결과 예상(15분) → B 코드 고치기(15분) → C 실기(30분)** 순서예요. 결과로 4·5절의 보충 학습을 정해요.

## 4. 자기 점검표

> ⏱ [둘째 날 3교시] 훈련생 실습 20분

솔직하게 표시하세요. **"아직"이 부끄러운 게 아니라, 모르는 걸 모르는 게 위험해요.**

| 할 수 있나요? | 예 | 아직 |
|---|---|---|
| HTML 기본 뼈대를 보지 않고 쓸 수 있다 | | |
| 시맨틱 태그로 헤더·메뉴·본문·푸터를 나눌 수 있다 | | |
| `alt` 를 언제 비우고 언제 채우는지 안다 | | |
| `label` 과 `input` 을 짝지을 수 있다 | | |
| 선택자 우선순위로 "왜 이 색이 안 먹지?"를 설명할 수 있다 | | |
| 박스 크기를 padding·border까지 계산할 수 있다 | | |
| flex로 가로 정렬·간격·나눠 갖기를 할 수 있다 | | |
| grid로 3열·4열 카드 목록을 만들 수 있다 | | |
| absolute를 relative 부모 안에 놓을 수 있다 | | |
| 모바일 우선 미디어쿼리로 1열 → 2열 → 4열을 만들 수 있다 | | |
| `clamp`, `aspect-ratio`, `object-fit` 을 쓸 수 있다 | | |
| transition을 어디에 쓰는지, 움직임을 어떻게 끄는지 안다 | | |
| CSS 변수로 토큰을 만들고 쓸 수 있다 | | |
| DevTools 기기 모드·Lighthouse로 점검할 수 있다 | | |

---

## 5. 보충 학습 안내

> ⏱ [둘째 날 3~4교시] 강사 설명 총 8분 · 훈련생 실습 총 40분 (합계 48분)

"아직"이 있거나 문제를 틀렸다면 아래 단원으로 돌아가요. **처음부터 다 읽지 말고**, 그 단원의 "따라 치기" 한 개 + "바꿔보기" 한 개만 다시 해도 충분해요.

| 틀린 문제 / "아직" 항목 | 다시 볼 곳 | 이렇게 해 보세요 |
|---|---|---|
| 문제 1, 박스 계산 | W08 박스 모델 | DevTools Computed 탭의 박스 그림에서 숫자를 직접 확인 |
| 문제 2, 우선순위 | W06 선택자·우선순위 | 같은 요소에 id·class·태그 규칙을 하나씩 지워 보며 색 변화 보기 |
| 문제 3, flex | W10·W11 | `gap` 과 `flex: 1` 을 바꿔 보며 폭 계산해 보기 |
| 문제 4·6, grid·반응형 | W13, W14 | W19 Step 5·8~10을 내 페이지에 다시 적용 |
| 문제 5, position | W12 | W20 Step 4의 본문 바로가기를 `position` 없이 써 보고 비교 |
| 문제 7, CSS 변수 | W17 | 내 페이지 `tokens.css` 값 하나를 바꿔 어디가 바뀌는지 찾기 |
| 문제 8, clamp·비율 | W15 | 기기 모드로 폭을 바꾸며 글자 크기 Computed 값 보기 |
| 문제 9, display | W09 | `span` 에 `display: inline-block` 을 줬다 뺐다 |
| 문제 10~12, 의미·접근성 | W03·W04·W16·W20 | W20 품질 점검 D를 내 페이지에서 다시 |

---

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 문제 1~9를 손으로 먼저 풀고 `examples/` 로 확인했고, 10~12번은 말로 답한 뒤 정답 보기로 확인했다
- [ ] 틀린 문제마다 "다시 볼 곳"을 적었다
- [ ] 작은 실습을 375px·768px에서 확인했다
- [ ] 자기 점검표의 "아직" 항목마다 보충 계획을 세웠다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간부터는 **Figma 단원(F01~F08)** 이에요. 이번에 코드로 만든 토큰(`--color-primary`, `--spacing-md` …)을 Figma 쪽에서는 **Variables** 로 만들어요. "디자이너가 만든 값 → 퍼블리셔가 옮기는 값"이 어떻게 이어지는지 반대편에서 보게 돼요.
