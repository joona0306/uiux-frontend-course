# W19. 퍼블리싱 실습 ② 배치와 반응형

> 📅 과정 37~38일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 52분 · 훈련생 실습 총 348분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 어제 세운 뼈대에 **배치**를 입혀요. Figma에서 Auto Layout으로 프레임을 정리하던 일을 flex·grid로 하는 날이에요.
> 순서는 언제나 **모바일 먼저 → 640px → 768px → 1024px**.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘 할 일 → 완료 기준 → 막히면 볼 곳

> ⏱ [첫날 1교시] 강사 설명 5분

| 오늘 할 일 | 완료 기준 | 막히면 볼 곳 |
|---|---|---|
| ① MY SHOP 모바일 배치 (Step 1~7) | 375px에서 헤더가 위에 붙고, 메뉴는 접혀 있고, 카드가 1열 | `examples/css/style.css`, W10·W11(flex), W12(sticky), W13(grid) |
| ② 반응형 (Step 8~10) | 640/768/1024px에서 W18 "시안 ③" 표대로 바뀜 | W14·W15(미디어쿼리·aspect-ratio) |
| ③ 내 페이지: MY SHOP CSS 가져와 다른 곳만 고치기 (기본 과제) | 내 페이지도 세 화면 폭에서 내 와이어프레임대로 | `solutions/` (READING ROOM 북카페) |

> 🧑‍🏫 **강사 체크포인트** — 첫날 끝: Step 4(슬라이드 틀)에서 "첫 장만 보이는지" 각자 화면 확인 / 둘째 날 시작: DevTools 기기 모드로 세 폭을 다 같이 확인 / 둘째 날 끝: 내 페이지 375px에서 **가로 스크롤이 생기지 않는지**

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 와이어프레임을 보고 구역마다 flex와 grid 중 알맞은 것을 골라 배치할 수 있다.
- [ ] 모바일 우선으로 쓰고, `@media (width >= 768px)` 로 넓은 화면만 덮어쓸 수 있다.
- [ ] JS가 붙일 상태 클래스(`is-open`)의 모양을 미리 만들고 확인할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 배치 (layout) | 요소를 어디에 어떻게 놓을지. Figma Auto Layout의 방향·간격·정렬 |
| `position: sticky` (스티키) | 스크롤해도 정해진 위치(`top: 0`)에 **붙어 있게** (W12) |
| `z-index` | 겹칠 때 누가 위에 올지. 숫자가 클수록 위 (Figma 레이어 순서) |
| `scroll-padding-top` | `#products` 같은 링크로 이동할 때 **위쪽을 얼마나 띄우고 멈출지**. 붙어 있는 헤더에 제목이 가려지지 않게 |
| 미디어쿼리 | "화면 폭이 ○px 이상일 때만" 적용하는 CSS 묶음 (W14) |
| 브레이크포인트 | 배치가 바뀌는 폭. 오늘은 640·768·1024px |
| `aspect-ratio` | 가로세로 비율 고정. `16 / 9` (W15) |
| `object-fit: cover` | 그림을 비율 그대로 상자에 **꽉 채우고** 넘치는 부분은 잘라요 (Figma 이미지 Fill) |
| `overflow: hidden` | 상자 밖으로 넘친 부분을 **잘라서 숨김** (Figma 프레임의 Clip content) |
| `flex: 0 0 100%` | "늘지도 줄지도 말고, 폭은 부모의 100%" (W11) |
| `::backdrop` (백드롭) | `<dialog>` 를 모달로 열 때 뒤를 덮는 막 |
| DevTools 기기 모드 | Chrome 개발자 도구에서 휴대폰·태블릿 폭을 흉내 내 보는 기능 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

⏱ 바로 아래 본문 — 강사 설명 1분 · 훈련생 실습 2분

1. 어제 만든 `my-shop-season` 폴더를 VS Code로 엽니다. 오늘은 **`css/style.css` 맨 아래에 이어서** 칩니다. (HTML은 거의 안 건드려요.)
2. 어제를 다 못 끝냈다면 강의 자료 `w18-publishing-1/examples/` 를 통째로 복사해 `my-shop-season` 으로 쓰세요.
3. `index.html` 을 **Open with Live Server** 로 엽니다.

### DevTools 기기 모드 켜기 (오늘 계속 써요)

⏱ 강사 설명 1분 · 훈련생 실습 3분

1. 브라우저에서 **F12** → 개발자 도구 왼쪽 위의 휴대폰·태블릿 모양 아이콘 **Toggle device toolbar** 를 누릅니다.
2. 화면 위쪽 **Dimensions** 가 **Responsive** 인 상태에서 폭 칸에 `375` 를 넣으세요.
3. 폭 숫자를 `640`, `768`, `1024`, `1280` 으로 바꿔 가며 확인합니다. (위쪽 띠의 Mobile S·M·L, Tablet, Laptop 을 눌러도 돼요.)

> 💡 기기 모드는 **흉내**예요. 진짜 휴대폰과 조금 다를 수 있어서, 마지막에는 내 휴대폰으로도 한 번 보는 게 좋아요(Chrome 공식 문서도 "대략적인 근사"라고 해요).

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## Step 1. 헤더 — 모바일

> ⏱ [첫날 1~2교시] 강사 설명 총 8분 · 훈련생 실습 총 36분 (합계 44분)

### 개념 이해

⏱ 강사 설명 2분

모바일 헤더는 **로고 왼쪽, 메뉴 버튼 오른쪽**, 메뉴 목록은 접혀서 안 보여요. Auto Layout으로 치면 "가로 방향, Space between, 줄바꿈 허용" 이에요.

### ✍️ 따라 치기

⏱ 훈련생 실습 34분

`css/style.css` **맨 아래에 이어서** 칩니다.

```css
/* ===== Step 1. 헤더 — 모바일 ===== */

/* 위에 붙은 헤더에 제목이 가려지지 않게, 링크로 이동할 때 헤더 높이만큼 띄워요 */
html {
  scroll-padding-top: var(--header-height);
}
```

이어서 바로 아래에 칩니다.

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}
```

이어서 바로 아래에 칩니다.

```css
.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  min-height: var(--header-height);
}
```

이어서 바로 아래에 칩니다.

```css
.logo {
  font-size: var(--text-title);
  font-weight: 800;
  color: var(--color-text);
  text-decoration: none;
}
```

이어서 바로 아래에 칩니다.

```css
.menu-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  font: inherit;
  cursor: pointer;
}
```

이어서 바로 아래에 칩니다.

```css
/* 모바일에서는 메뉴를 접어 둬요 (is-open 이 붙으면 펼침 — Step 2) */
.site-nav {
  display: none;
  width: 100%;
}
```

이어서 바로 아래에 칩니다.

```css
.nav-list {
  margin: 0;
  padding: 0 0 var(--spacing-sm);
  list-style: none;
}
```

이어서 바로 아래에 칩니다.

```css
.nav-link {
  display: block;
  padding: var(--spacing-md) 0;
  border-top: 1px solid var(--color-border);
  font-weight: 700;
  color: var(--color-text);
  text-decoration: none;
}
```

### 🔍 결과 확인 (375px)

⏱ 훈련생 실습 2분

- 맨 위에 흰 헤더, 왼쪽 "MY SHOP", 오른쪽 "메뉴" 버튼. 메뉴 링크 4개는 **안 보여요.**
- 아래로 스크롤해도 헤더가 **위에 붙어** 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `position: sticky; top: 0;` | 스크롤해서 헤더가 화면 위에 닿으면 거기 붙어 있기 |
| `z-index: 10` | 아래 구역들이 헤더 위로 지나가지 않게 헤더를 위층에 |
| `flex-wrap: wrap` | 메뉴(`width: 100%`)가 펼쳐지면 **다음 줄**로 내려가게 |
| `.site-nav { display: none; }` | 접어 두기. 버튼을 눌러 여는 일은 87~88일차 JS가 해요 |

### 💡 왜 `scroll-padding-top` 일까?

⏱ 강사 설명 2분

헤더가 위에 붙어 있으면, "추천 상품" 메뉴 링크로 이동했을 때 구역 제목이 **헤더 뒤에 숨어** 버려요. "이동할 때 헤더 높이(64px)만큼 띄워서 멈춰"라고 알려 주는 거예요. 지금은 메뉴가 접혀 있으니 1024px 이상에서 확인해요(Step 10).

---

## Step 2. 열린 메뉴 모양 미리 만들기

> ⏱ [첫날 2교시] 강사 설명 총 6분 · 훈련생 실습 총 9분 (합계 15분)

### 개념 이해

⏱ 강사 설명 2분

Figma에서 버튼의 Variant(Default / Hover / Pressed)를 미리 그려 두듯, 퍼블리셔는 **상태별 모양**을 클래스로 미리 만들어 둬요. 개발자(나중에 87~88일차의 여러분)는 그 클래스를 붙였다 떼기만 하면 돼요.

### ✍️ 따라 치기

⏱ 훈련생 실습 7분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 2. 열린 메뉴 모양 미리 만들기 ===== */

/* JS가 붙여 줄 "상태 클래스". 오늘은 HTML에 직접 붙였다 떼며 확인해요 */
.site-nav.is-open {
  display: block;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

1. `index.html` 에서 `<nav class="site-nav" id="site-nav" ...>` 를 `<nav class="site-nav is-open" id="site-nav" ...>` 로 고치고 저장하세요.
2. 375px에서 헤더 아래로 메뉴 4개가 **세로로** 펼쳐져요. 줄 사이에 얇은 선이 있어요.
3. 확인했으면 `is-open` 을 **꼭 지워 두세요.** (안 지우면 87~88일차에 "처음부터 열려 있는" 메뉴가 돼요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `.site-nav.is-open` | 점 사이에 **띄어쓰기가 없음** = "`site-nav` 와 `is-open` 클래스를 **둘 다** 가진 요소" |
| `is-` 로 시작하는 이름 | "지금 ~한 상태"라는 뜻으로 많이 쓰는 이름 규칙. 나중에 JS 단원에서도 `is-active`, `is-open` 같은 이름을 써요 |

---

## Step 3. 히어로 — 모바일

> ⏱ [첫날 2~3교시] 훈련생 실습 30분

⏱ 바로 아래 본문 — 훈련생 실습 25분

모바일은 글 → 그림 **세로**로 쌓아요. 768px에서 grid 2칸으로 바꾸기 쉽게, 지금부터 grid로 만들어 둬요.

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 3. 히어로 — 모바일 ===== */
.hero {
  padding: var(--spacing-xl) 0;
  background: var(--color-surface);
}
```

이어서 바로 아래에 칩니다.

```css
.hero-inner {
  display: grid;
  gap: var(--spacing-lg);
  align-items: center;
}
```

이어서 바로 아래에 칩니다.

```css
.eyebrow {
  margin-bottom: var(--spacing-sm);
  font-size: var(--text-label);
  font-weight: 700;
  color: var(--color-accent);
}
```

이어서 바로 아래에 칩니다.

```css
.hero-title {
  margin-bottom: var(--spacing-md);
  font-size: var(--text-display);
  line-height: var(--text-display--line-height);
}
```

이어서 바로 아래에 칩니다.

```css
.hero-desc {
  margin-bottom: var(--spacing-lg);
  font-size: var(--text-lead);
  line-height: var(--text-lead--line-height);
  color: var(--color-text-muted);
}
```

이어서 바로 아래에 칩니다.

```css
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.hero-image {
  width: 100%;
  border-radius: var(--radius-lg);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 작은 제목이 **주황색**, 큰 제목이 크게, 버튼 두 개가 나란히(좁으면 줄바꿈), 그 아래 모서리 둥근 그림.
- 폭을 320 → 1280으로 늘려 보세요. 큰 제목이 **조금씩 커지다가** 44px에서 멈춰요(`clamp`).

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`.hero-actions` 의 `gap: var(--spacing-sm);` 을 `gap: var(--spacing-lg);` 로 바꾸면 버튼 사이가 8px → 24px로 벌어져요. 확인했으면 되돌려 두세요.

---

## Step 4. 테마 슬라이드 틀

> ⏱ [첫날 3~4교시] 강사 설명 총 2분 · 훈련생 실습 총 42분 (합계 44분)

### 개념 이해

⏱ 강사 설명 2분

슬라이드는 **창문과 기차**예요.

```
           창문(.slider-viewport, overflow: hidden)
          ┌───────────────┐
  기차 →  │ [ 1번 슬라이드 ] │[ 2번 슬라이드 ][ 3번 슬라이드 ]   ← 창문 밖은 잘려서 안 보임
          └───────────────┘
```

기차(`.slider-track`)에 슬라이드 3장을 **가로 한 줄**로 세우고, 한 장의 폭을 창문 폭의 100%로 두면 첫 장만 보여요. 87~88일차에 JS가 기차를 왼쪽으로 밀면 2번, 3번이 보이게 돼요.

### ✍️ 따라 치기

⏱ 훈련생 실습 37분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 4. 테마 슬라이드 틀 ===== */

/* 창(viewport) 밖으로 나간 슬라이드는 잘라서 안 보이게 해요 */
.slider-viewport {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}
```

이어서 바로 아래에 칩니다.

```css
/* 슬라이드 3장을 가로로 한 줄에 세워요 */
.slider-track {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
```

이어서 바로 아래에 칩니다.

```css
/* 한 장이 창 너비를 100% 차지 → 첫 장만 보여요 */
.slide {
  flex: 0 0 100%;
}
```

이어서 바로 아래에 칩니다.

```css
.slide-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.slide-caption {
  padding: var(--spacing-lg);
}
```

이어서 바로 아래에 칩니다.

```css
.slide-title {
  margin-bottom: var(--spacing-xs);
  font-size: var(--text-title);
  line-height: var(--text-title--line-height);
}

.slide-desc {
  color: var(--color-text-muted);
}
```

이어서 바로 아래에 칩니다.

```css
.slider-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}
```

이어서 바로 아래에 칩니다.

```css
.slider-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-surface);
  font: inherit;
  cursor: pointer;
}
```

이어서 바로 아래에 칩니다.

```css
.slider-status {
  min-width: 48px;
  font-weight: 700;
  text-align: center;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`.slider-viewport` 에서 `overflow: hidden;` 한 줄을 지우면 어떻게 될까요? 적어 본 다음 지우고 확인하세요.

<details>
<summary>정답 보기</summary>

2번·3번 슬라이드가 창문 **오른쪽 밖**으로 삐져나와 보이고, 페이지에 **가로 스크롤**이 생겨요. 확인했으면 다시 넣어 두세요.
</details>

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

87~88일차에 JS가 할 일을 손으로 미리 해 봐요. `.slider-track` 규칙 안 맨 끝에 `transform: translateX(-100%);` 를 넣고 저장하면 **2번 슬라이드**(전시회 데이트)가 보여요. `-200%` 면 3번이에요. 확인했으면 이 줄을 **지워 두세요.**

---

## Step 5. 상품 카드 목록

> ⏱ [첫날 4교시] 강사 설명 총 4분 · 훈련생 실습 총 26분 (합계 30분)

⏱ 바로 아래 본문 — 훈련생 실습 26분

카드처럼 **같은 크기 칸**을 바둑판으로 놓을 때는 grid가 편해요. 모바일은 1열.

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 5. 상품 카드 목록 ===== */
.product-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}
```

이어서 바로 아래에 칩니다.

```css
.product-card {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}
```

이어서 바로 아래에 칩니다.

```css
.product-image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: var(--color-border);
}
```

이어서 바로 아래에 칩니다.

```css
.product-info {
  padding: var(--spacing-md);
}

.product-category {
  font-size: var(--text-caption);
  line-height: var(--text-caption--line-height);
  color: var(--color-text-muted);
}
```

이어서 바로 아래에 칩니다.

```css
.product-name {
  margin: var(--spacing-xs) 0 var(--spacing-sm);
  font-size: var(--text-lead);
  line-height: var(--text-lead--line-height);
}

.product-price {
  font-weight: 700;
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `grid-template-columns: 1fr` | 칸 1개가 남은 폭을 다 차지 (W13) |
| `.product-card { overflow: hidden; }` | 그림 모서리가 카드의 둥근 모서리 밖으로 삐져나오지 않게 자르기 |
| `background: var(--color-border)` (그림) | 그림이 늦게 뜰 때 빈 자리를 회색으로 |

---

## Step 6. 혜택과 자주 묻는 질문

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 30분 (합계 32분)

⏱ 바로 아래 본문 — 훈련생 실습 28분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 6. 혜택과 자주 묻는 질문 ===== */
.benefit-list {
  display: grid;
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}
```

이어서 바로 아래에 칩니다.

```css
.benefit-item {
  padding: var(--spacing-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}
```

이어서 바로 아래에 칩니다.

```css
.benefit-title {
  margin-bottom: var(--spacing-xs);
  font-size: var(--text-title);
  line-height: var(--text-title--line-height);
  color: var(--color-primary);
}

.benefit-desc {
  color: var(--color-text-muted);
}
```

이어서 바로 아래에 칩니다.

```css
.faq-list {
  display: grid;
  gap: var(--spacing-sm);
  max-width: 720px;
}
```

이어서 바로 아래에 칩니다.

```css
.faq-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}
```

이어서 바로 아래에 칩니다.

```css
.faq-question {
  padding: var(--spacing-md);
  font-weight: 700;
  cursor: pointer;
}

.faq-answer {
  padding: 0 var(--spacing-md) var(--spacing-md);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

질문 상자가 흰 카드 모양이 되고, 질문 줄 전체를 눌러도 펼쳐져요. 왼쪽 ▶ 표시는 브라우저가 그려 주는 기본 표시예요.

### 💡 왜 질문 목록만 `max-width: 720px` 일까?

⏱ 강사 설명 2분

글이 한 줄에 너무 길면 눈이 다음 줄 처음을 찾기 어려워요. 1280px 화면에서도 질문은 읽기 편한 폭까지만 넓어지게 했어요.

---

## Step 7. 푸터와 모달

> ⏱ [둘째 날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 29분 (합계 33분)

⏱ 바로 아래 본문 — 훈련생 실습 27분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 7. 푸터와 모달 ===== */
.site-footer {
  padding: var(--spacing-lg) 0;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: var(--text-caption);
  line-height: var(--text-caption--line-height);
  color: var(--color-text-muted);
  text-align: center;
}
```

이어서 바로 아래에 칩니다.

```css
/* dialog 는 열릴 때만 보여요. 오늘은 HTML에 open 을 잠깐 붙여 모양을 확인해요 */
.modal {
  width: 90%;
  max-width: 400px;
  padding: 0;
  border: none;
  border-radius: var(--radius-lg);
}
```

이어서 바로 아래에 칩니다.

```css
/* 모달 뒤를 덮는 어두운 막 (showModal 로 열 때만 생겨요) */
.modal::backdrop {
  background: rgb(0 0 0 / 50%);
}
```

이어서 바로 아래에 칩니다.

```css
.modal-box {
  display: grid;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  text-align: center;
}
```

이어서 바로 아래에 칩니다.

```css
.modal-title {
  font-size: var(--text-title);
  line-height: var(--text-title--line-height);
}
```

이어서 바로 아래에 칩니다.

```css
.coupon-code {
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  background: var(--color-primary-subtle);
  font-size: var(--text-title);
  font-weight: 800;
  line-height: var(--text-title--line-height);
  color: var(--color-primary);
  letter-spacing: 0.05em;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

1. `index.html` 의 `<dialog class="modal" ...>` 에 `open` 을 잠깐 붙이고 저장하세요.
2. 맨 아래에 흰 상자, 그 안에 제목·설명·연파란 쿠폰 번호·파란 닫기 버튼이 보여요.
3. **뒤가 어두워지지는 않아요.** `open` 속성으로 연 건 "그냥 보이기"라서 `::backdrop` 이 안 생겨요. 어두운 막은 87~88일차에 JS의 `showModal()` 로 열 때 나타나요.
4. 확인했으면 `open` 을 **꼭 지워 두세요.**

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `.modal { padding: 0; }` | dialog 자신의 여백을 없애고, 여백은 `.modal-box` 가 가져요. 87~88일차의 "바깥 누르면 닫기"를 위해서예요 |
| `::backdrop` | 콜론 **두 개**. 요소 자체가 아니라 요소가 만드는 "부분"을 꾸밀 때 써요 |
| `letter-spacing: 0.05em` | 글자 사이를 글자 크기의 5%만큼 벌리기 — 쿠폰 번호를 읽기 쉽게 |

---

## Step 8. 640px 이상 — 상품 2열

> ⏱ [둘째 날 1~2교시] 훈련생 실습 9분

⏱ 바로 아래 본문 — 훈련생 실습 7분

이제부터는 **덮어쓰기**만 해요. 모바일에서 이미 맞는 것은 다시 쓰지 않아요.

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 8. 640px 이상 — 상품 2열 ===== */
@media (width >= 640px) {
  .product-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

폭 639 → 640으로 바꿔 보세요. 카드가 1열에서 **2열**로 바뀌는 순간이 보여요.

---

## Step 9. 768px 이상 — 가로로 나란히

> ⏱ [둘째 날 2교시] 훈련생 실습 17분

⏱ 바로 아래 본문 — 훈련생 실습 12분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 9. 768px 이상 — 가로로 나란히 ===== */
@media (width >= 768px) {
  .hero-inner {
    grid-template-columns: 1fr 1fr;
  }
```

이어서 **같은 `@media` 안에**(닫는 `}` 위에) 칩니다.

```css
  .slide {
    display: grid;
    grid-template-columns: 3fr 2fr;
    align-items: center;
  }
```

이어서 **같은 `@media` 안에**(닫는 `}` 위에) 칩니다.

```css

  .benefit-list {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 🔍 결과 확인 (768px)

⏱ 훈련생 실습 2분

- 히어로: 글 왼쪽, 그림 오른쪽.
- 슬라이드: 그림 왼쪽 3 : 글 오른쪽 2.
- 혜택 3개가 한 줄에.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

Step 9 첫 줄의 `@media (width >= 768px) {` 에서 **`px` 를 지워** `@media (width >= 768) {` 로 바꾸고 저장해 보세요.
- 768px 이상에서도 히어로·슬라이드·혜택이 **세로 그대로**예요. 묶음 전체가 무시됐어요.
- 그런데 빨간 오류는 **어디에도 안 나와요.** 0이 아닌 숫자에는 단위가 꼭 있어야 하는데, 틀린 조건은 조용히 "아니요"가 돼요.
- 다시 `px` 를 넣어 두세요. 미디어쿼리가 통째로 안 먹으면 **단위와 괄호부터** 보세요.

---

## Step 10. 1024px 이상 — 메뉴 펼치기·상품 4열

> ⏱ [둘째 날 2교시] 훈련생 실습 23분

⏱ 바로 아래 본문 — 훈련생 실습 19분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 10. 1024px 이상 — 메뉴 펼치기·상품 4열 ===== */
@media (width >= 1024px) {
  .section {
    padding: var(--spacing-2xl) 0;
  }

  .menu-btn {
    display: none;
  }
```

이어서 **같은 `@media` 안에**(닫는 `}` 위에) 칩니다.

```css
  .site-nav {
    display: block;
    width: auto;
  }
```

이어서 같은 `@media` 안에 칩니다.

```css
  .nav-list {
    display: flex;
    gap: var(--spacing-lg);
    padding: 0;
  }
```

이어서 바로 아래에 칩니다.

```css
  .nav-link {
    padding: var(--spacing-sm) 0;
    border-top: none;
  }

  .product-list {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### 🔍 결과 확인 (1280px)

⏱ 훈련생 실습 2분

- "메뉴" 버튼이 사라지고, 메뉴 4개가 헤더 오른쪽에 **가로로**.
- 카드 4개가 한 줄에.
- 메뉴의 "추천 상품"을 누르면 그 구역으로 이동하고, 제목이 **헤더에 가려지지 않아요**(Step 1의 `scroll-padding-top`).

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

1024px 이상에서 `<nav>` 에 `is-open` 클래스가 붙어 있든 없든 메뉴가 보일까요?

<details>
<summary>정답 보기</summary>

보여요. 1024px 이상에서는 `.site-nav { display: block; }` 이 항상 적용되니까요. 그래서 87~88일차 JS는 **모바일에서만** 의미가 있어요.
</details>

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 87분

### 기본 과제 — MY SHOP CSS를 가져와 "다른 곳만 고치기"

⏱ 훈련생 실습 55분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

앞에서(Step 1~10) MY SHOP을 370줄 넘게 쳤죠? 내 페이지에서 또 처음부터 칠 필요는 없어요. 현업 퍼블리셔도 **비슷한 페이지의 CSS를 가져와 다른 곳만 고쳐요.**

1. 내 페이지 폴더의 `css/style.css` 맨 아래에, 앞에서 친 `my-shop-season/css/style.css` 의 **Step 1~10 부분**(헤더 — 모바일 ~ 1024px)을 복사해 붙입니다.
2. 내 `spec.md` 와이어프레임과 화면을 나란히 놓고, **다른 곳만** 고쳐요.
3. W18에서 모양용 클래스 이름을 내 이름으로 바꿨다면(실제 사이트 B안), 붙여 넣은 CSS의 선택자도 내 이름으로 바꿔요.

내 페이지가 없거나 많이 밀렸다면 강의 자료 `exercises/`(READING ROOM 북카페)를 복사해 쓰세요. MY SHOP CSS가 이미 붙어 있고, 맨 아래에 TODO 4개가 있어요. 북카페 시안은 W18 `solutions/spec.md` 의 "4) 화면 크기별 배치"를 보세요.

할 일 요약:
1. 375px에서 시안과 비교해 다른 곳을 주석으로 적기
2. 768px 이상에서 다른 곳 고치기 (북카페: 슬라이드 글 왼쪽)
3. 1024px 이상에서 다른 곳 고치기 (북카페: 질문 2열)
4. 상태 모양(`is-open`·`open`) 확인 후 지우기, 다섯 폭에서 가로 스크롤 확인

정답은 `solutions/css/style.css` 맨 아래 "북카페 시안에 맞게 고친 곳". **새 규칙은 고친 것만큼만** 있어요. 내 시안이 MY SHOP과 많이 다르면 고칠 곳도 많아지는 게 맞아요. 예를 들어 내 카드가 3열이면 `repeat(3, 1fr)` 이에요.

### 도전 과제 — 내 시안만의 배치

⏱ 훈련생 실습 17분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

힌트만 있어요.
- 내 와이어프레임에 MY SHOP에 없는 배치가 있다면(예: 데스크톱에서 혜택이 왼쪽 큰 칸 1개 + 오른쪽 작은 칸 2개) grid로 만들어 보세요. 힌트: `grid-template-columns: 2fr 1fr;` 와 `grid-row: span 2;`
- 1440px 같은 아주 넓은 화면에서 내용이 너무 퍼지지 않는지 보세요. `--layout-max` 값 하나로 조절돼요.
- 320px(Mobile S)에서 버튼 두 개가 넘치지 않는지 확인하세요.

### 🤖 AI 실무 — 반응형 QA 체크리스트 만들고 직접 돌리기

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | QA 보조 | **테스트 항목을 만들게 하고 사람이 실행**하기 |

1. **맥락 주기**: 페이지 구역 목록과 브레이크포인트를 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 페이지의 반응형 점검 항목을 375/768/1024px마다 5개씩 표로 만들어 줘(항목 · 기대 결과).
[구역 목록]
```

3. **검증**: 표를 들고 기기 모드에서 **직접** 하나씩 확인해 통과/실패를 적고, 실패를 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| 모바일에서 페이지가 옆으로 밀림(가로 스크롤) | 폭이 고정된 요소(예: `width: 800px`), 또는 `.slider-viewport` 의 `overflow: hidden` 빠짐 | F12 → Elements에서 요소에 마우스를 올려 화면 밖으로 나간 상자 찾기 |
| 미디어쿼리가 전혀 안 먹음 | ① `<meta name="viewport" ...>` 줄 없음 ② `@media (width => 768px)` 처럼 기호 순서 오타(`>=` 가 맞아요), 괄호 빠짐 | W18 Step 2의 `<head>` 와 비교, 철자 확인 |
| 768px 묶음 전체가 안 먹음 (오류 없음) | `width >= 768` 처럼 단위 `px` 빠짐 | 숫자 뒤에 `px` |
| 미디어쿼리 아래에 쓴 규칙이 넓은 화면에서만 먹음 | 앞 `@media` 의 닫는 `}` 빠짐 → 아래 규칙이 그 묶음 안으로 들어감 | VS Code에서 `{` 옆에 커서를 두고 짝 `}` 확인 |
| 헤더가 위에 안 붙음 | `position: sticky` 에 `top: 0` 을 안 씀 | 둘을 함께 |
| 메뉴로 이동하면 제목이 헤더 뒤에 숨음 | `scroll-padding-top` 빠짐 | Step 1의 `html` 규칙 확인 |
| 슬라이드 3장이 세로로 쌓임 | `.slider-track` 에 `display: flex` 빠짐 | Step 4 확인 |
| 모바일에서 메뉴가 처음부터 펼쳐져 있음 | Step 2에서 붙인 `is-open` 을 안 지움 | HTML에서 `is-open` 지우기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 모바일 CSS를 먼저 쓰고, 넓은 화면만 `@media (width >= …)` 로 덮어쓴다
- [ ] 같은 크기 칸의 바둑판은 grid, 한 줄 정렬은 flex로 고를 수 있다
- [ ] `overflow: hidden` 으로 슬라이드의 "창문"을 만들 수 있다
- [ ] `is-open` 같은 상태 클래스 모양을 미리 만들고, 확인 뒤 HTML에서 지웠다
- [ ] DevTools 기기 모드로 375·768·1280px을 확인했다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

모양은 다 됐어요! 다음 시간에는 마우스를 올리면 부드럽게 바뀌는 **움직임**, 키보드만으로도 쓸 수 있는 **접근성**, 그리고 W3C 검사기·Lighthouse로 하는 **품질 점검**까지 해서 페이지를 **완성 폴더**로 마무리해요.
