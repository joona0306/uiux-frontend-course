# W20. 퍼블리싱 실습 ③ 움직임·접근성·품질 점검

> 📅 과정 39~40일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 88분 · 훈련생 실습 총 312분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 마지막 날이에요. Figma 프로토타입의 **Smart Animate** 같은 부드러운 움직임을 넣고, **키보드만 쓰는 사람·움직임이 불편한 사람**도 쓸 수 있게 다듬은 뒤, 도구로 **검사**해서 완성 폴더로 마무리해요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘 할 일 → 완료 기준 → 막히면 볼 곳

> ⏱ [첫날 1교시] 강사 설명 8분

| 오늘 할 일 | 완료 기준 | 막히면 볼 곳 |
|---|---|---|
| ① 움직임·접근성 따라 치기 (Step 1~5) | 마우스를 올리면 카드가 살짝 떠오르고, Tab 키로 다니면 파란 테두리, 첫 Tab에 "본문으로 건너뛰기" | `examples/`, W16(transition·animation) |
| ② 품질 점검 (A~E) | 5개 폭에서 깨짐 없음, W3C 검사 오류 0, Lighthouse 접근성 실패 항목 0, 키보드 점검 통과 | 이 README "품질 점검" |
| ③ 내 페이지 마무리 + 점검표 (기본 과제) | `quality-check.md` 에 **직접 본 결과**를 적고, 폴더를 zip으로 제출 | `solutions/quality-check.md` |

> 🧑‍🏫 **강사 체크포인트** — 첫날 끝: 모두 Step 4(본문 바로가기)를 Tab 키로 확인 / 둘째 날: Lighthouse 화면을 같이 띄워 실패 항목 하나를 함께 고쳐 보기 / 둘째 날 끝: 각자 zip 제출, `quality-check.md` 에 "안 해 봄"이 남았는지 확인

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] transition과 @keyframes로 움직임을 넣고, `prefers-reduced-motion` 으로 끌 수 있다.
- [ ] 키보드만으로 페이지를 쓸 수 있게 포커스 표시와 본문 바로가기를 넣을 수 있다.
- [ ] 기기 모드·W3C 검사기·Lighthouse로 점검하고, 본 결과를 점검표에 적을 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| `transition` (트랜지션) | 값이 바뀔 때 **순간이동 대신 부드럽게** 바뀌게 (W16) |
| `:hover` | 마우스를 올렸을 때 |
| `transform: translateY(-4px)` | 위로 4px 옮겨 보이기. 주변 배치는 그대로 (W16) |
| 포커스 (focus) | 키보드 입력을 받을 "지금 선택된" 요소. Tab 키로 옮겨 다녀요 |
| `:focus-visible` | 포커스를 **보여 줘야 할 때만**(주로 키보드로 왔을 때) 적용돼요. 마우스 클릭 때는 브라우저가 알아서 안 보여 주기도 해요 |
| `outline` (아웃라인) | 테두리 바깥에 그리는 선. 자리를 차지하지 않아요 |
| `@keyframes` (키프레임) | 처음(`from`) → 끝(`to`) 모습을 정해 두는 애니메이션 (W16) |
| 본문 바로가기 (skip link) | 첫 Tab에 나타나는 링크. 메뉴를 건너뛰고 본문으로 바로 가요 |
| `prefers-reduced-motion` | 사용자가 운영체제에서 **"동작 줄이기"** 를 켰는지 알려 주는 미디어쿼리 |
| `scroll-behavior: smooth` | 메뉴 링크로 이동할 때 **부드럽게 스크롤** |
| 대비 (contrast) | 글자색과 배경색의 밝기 차이. 일반 글자는 **4.5:1 이상**(WCAG AA) |
| W3C 검사기 | HTML 문법을 검사해 주는 웹 서비스 (validator.w3.org) |
| Lighthouse (라이트하우스) | Chrome 개발자 도구에 들어 있는 페이지 점검 도구. 접근성 점수를 매겨 줘요 |
| WCAG (웹 접근성 지침) | 누구나 웹을 쓸 수 있게 하는 국제 기준. 숫자(예: 1.4.3)로 항목을 불러요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

1. 어제까지 만든 `my-shop-season` 폴더를 VS Code로 열고, `index.html` 을 **Open with Live Server** 로 엽니다.
2. 밀렸다면 강의 자료 `w19-publishing-2/examples/` 를 복사해 `my-shop-season` 으로 쓰세요.
3. 오늘은 **이미 있는 규칙 안에 한 줄 넣기**가 많아요. "어디에 넣는지"를 꼭 확인하세요. VS Code에서 `Ctrl + F` 로 `.btn {` 같은 규칙을 찾으면 빨라요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## Step 1. 버튼·카드 전환(transition)

> ⏱ [첫날 1~2교시] 강사 설명 총 11분 · 훈련생 실습 총 43분 (합계 54분)

### 개념 이해

⏱ 강사 설명 4분

Figma 프로토타입에서 Instant 대신 **Smart Animate 150ms** 를 고르는 것과 같아요. `transition` 은 **바뀌기 전 규칙**(평소 모양)에 써요. `:hover` 에 쓰면 마우스를 뗄 때는 순간이동해 버려요.

### ✍️ 따라 치기

⏱ 훈련생 실습 35분

**① 이미 있는 규칙에 한 줄씩 넣기**

`style.css` 에서 W18 Step 10의 `.btn {` 규칙을 찾아, `cursor: pointer;` **바로 아래**에 한 줄 넣습니다.

```css
  cursor: pointer;
  transition: background-color var(--duration-fast) ease, border-color var(--duration-fast) ease; /* ← W20 Step 1 */
}
```

W19 Step 5의 `.product-card {` 규칙에서 `box-shadow: var(--shadow-card);` **바로 아래**에 넣습니다.

```css
  box-shadow: var(--shadow-card);
  transition: transform var(--duration-fast) ease, box-shadow var(--duration-fast) ease; /* ← W20 Step 1 */
}
```

W19 Step 4의 `.slider-track {` 규칙에서 `list-style: none;` **바로 아래**에 넣습니다. (지금은 움직일 일이 없지만, 87~88일차 JS가 기차를 밀 때 부드럽게 미끄러지게 해 둬요.)

```css
  list-style: none;
  transition: transform var(--duration-slow) ease; /* ← W20 Step 1: 실제로 움직이는 건 JS 마무리 실습에서 */
}
```

**② 파일 맨 아래에 `:hover` 규칙 새로 쓰기**

```css
/* ===== Step 1. 버튼·카드 전환(transition) ===== */
.btn-primary:hover {
  border-color: var(--color-primary-hover);
  background: var(--color-primary-hover);
}

.btn-outline:hover {
  background: var(--color-primary-subtle);
}
```

이어서 바로 아래에 칩니다.

```css
.product-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-4px);
}

.menu-btn:hover,
.slider-btn:hover {
  background: var(--color-background);
}
```

이어서 바로 아래에 칩니다.

```css
.faq-question:hover {
  color: var(--color-primary);
}
```

### 🔍 결과 확인 (데스크톱 폭)

⏱ 훈련생 실습 3분

- 상품 카드에 마우스를 올리면 **살짝 떠오르며** 그림자가 진해져요(0.15초).
- "추천 상품 보기"는 더 진한 파랑, "쿠폰 받기"는 연한 파랑 배경으로 부드럽게 바뀌어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `transition: transform 150ms ease, box-shadow 150ms ease` | **어떤 속성**을, **얼마 동안**, **어떤 느낌(ease = 천천히 시작·끝)** 으로. 쉼표로 여러 개 |
| 새 `.btn { }` 를 아래에 또 쓰지 않은 이유 | 같은 선택자가 파일에 두 번 있으면 나중에 고칠 곳을 찾기 어려워요. 원래 규칙에 넣어요 |
| `transform` 으로 띄우기 | `margin-top` 을 바꾸면 아래 카드까지 밀리지만, `transform` 은 **보이는 위치만** 옮겨요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

`tokens.css` 의 `--duration-fast: 150ms;` 를 `600ms` 로 바꾸면 모든 버튼·카드가 한꺼번에 느려져요. 토큰의 힘이죠. 확인했으면 `150ms` 로 돌려 두세요.

---

## Step 2. 키보드 포커스 표시(:focus-visible)

> ⏱ [첫날 2교시] 강사 설명 총 9분 · 훈련생 실습 총 14분 (합계 23분)

### 개념 이해

⏱ 강사 설명 3분

마우스를 못 쓰는 사람은 **Tab** 키로 링크·버튼을 하나씩 옮겨 다녀요. 지금 어디에 있는지 **눈에 보이는 표시**가 없으면 길을 잃어요.

### ✍️ 따라 치기

⏱ 훈련생 실습 11분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 2. 키보드 포커스 표시(:focus-visible) ===== */
:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

새로고침(`F5`)한 뒤 페이지를 클릭하지 말고 **Tab** 을 계속 눌러 보세요. 로고 → 메뉴 → 버튼 → 질문 순서로 **파란 테두리**가 옮겨 다녀요. `Shift + Tab` 은 거꾸로예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `:focus-visible` 앞에 아무것도 없음 | "포커스를 받는 **모든 요소**"에 적용 |
| `outline-offset: 2px` | 테두리를 요소에서 2px 떨어뜨려 더 잘 보이게 |

> ⚠️ 디자인이 지저분해 보인다고 `outline: none;` 으로 포커스 표시를 **지우면 안 돼요.** 지울 거면 반드시 다른 표시로 바꿔야 해요.

---

## Step 3. 첫 화면 등장 애니메이션(@keyframes)

> ⏱ [첫날 2~3교시] 훈련생 실습 25분

⏱ 바로 아래 본문 — 훈련생 실습 19분

`style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 3. 첫 화면 등장 애니메이션(@keyframes) ===== */
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
```

이어서 **같은 `@keyframes fade-up {` 안에**(`from` 블록 아래) 칩니다.

```css
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

이어서 바로 아래에 칩니다.

```css
.hero-text {
  animation: fade-up var(--duration-slow) ease-out;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

새로고침(`F5`)하면 히어로 글이 아래에서 **스윽 올라오며** 나타나요(0.4초).

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`var(--duration-slow)` 를 `3s` 로 바꾸면 무엇이 불편해질까요? 바꾸기 전에 적어 보세요. (답: 글이 3초 동안 흐릿해서 **읽기를 기다려야** 해요. 움직임은 짧게, 내용을 가리지 않게.) 확인했으면 되돌려 두세요.

---

## Step 4. 본문 바로가기 링크

> ⏱ [첫날 3~4교시] 강사 설명 총 10분 · 훈련생 실습 총 36분 (합계 46분)

### 개념 이해

⏱ 강사 설명 4분

키보드 사용자는 페이지에 올 때마다 로고·메뉴 4개를 Tab으로 지나야 본문에 닿아요. **첫 Tab에 "본문으로 건너뛰기"** 를 보여 주면 한 번에 갈 수 있어요. 평소엔 화면 위로 숨겨 두고, 포커스를 받으면 내려와요.

### ✍️ 따라 치기

⏱ 훈련생 실습 27분

**① HTML** — `index.html` 에서 `<body>` **바로 아래**, 헤더 위에 칩니다.

```html
<body>
  <!-- ===== Step 4. 본문 바로가기 링크 ===== -->
  <!-- Tab 키를 처음 누르면 나타나요. 메뉴를 건너뛰고 본문으로 바로 가요 -->
  <a class="skip-link" href="#main">본문으로 건너뛰기</a>

  <!-- ===== Step 3. 헤더와 메뉴 ===== -->
```

(`#main` 은 W18 Step 4에서 만든 `<main id="main">` 이에요.)

**② CSS** — `style.css` 맨 아래에 이어서 칩니다.

```css
/* ===== Step 4. 본문 바로가기 링크 ===== */

/* [utilities] 평소엔 화면 위로 숨어 있다가, Tab 키로 포커스가 오면 내려와요 */
.skip-link {
  position: absolute;
  top: -100px;
  left: var(--spacing-md);
  z-index: 20;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
```

이어서 **같은 `.skip-link {` 안에** 칩니다.

```css
  background: var(--color-text);
  color: var(--color-surface);
}
```

이어서 바로 아래에 칩니다.

```css
.skip-link:focus {
  top: var(--spacing-sm);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

1. 새로고침(`F5`)한 뒤 **페이지를 클릭하지 말고** 바로 **Tab** 을 누르세요. (페이지 어딘가를 클릭하면 Tab이 **그 자리부터** 시작돼서 건너뛰기 링크를 지나쳐요. 그럴 땐 주소창을 한 번 누른 뒤 Tab.) 왼쪽 위에 검은 상자 "본문으로 건너뛰기"가 나타나요.
2. **Enter** 를 누르면 히어로로 이동하고, 다음 Tab은 메뉴가 아니라 "추천 상품 보기" 버튼으로 가요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `position: absolute; top: -100px;` | 화면 위 바깥으로 빼서 숨기기 (W12). `display: none` 으로 숨기면 Tab으로도 못 와요 |
| `z-index: 20` | 붙어 있는 헤더(`10`)보다 위에 보이게 |
| `.skip-link:focus` | 포커스를 받았을 때만 `top` 을 화면 안으로 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

`.skip-link` 의 `position: absolute;` 줄을 지우고 저장해 보세요. `top: -100px` 이 **아무 효과가 없어서** 링크가 화면 맨 위에 늘 보여요. `top`·`left` 는 `position` 이 있어야 움직여요. 다시 넣어 두세요.

---

## Step 5. 부드러운 이동과 움직임 줄이기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 8분 · 훈련생 실습 총 32분 (합계 40분)

### 개념 이해

⏱ 강사 설명 4분

어지럼증이 있는 사람 등은 운영체제에서 **"동작 줄이기"**(Windows: 설정 → 접근성 → 시각 효과의 "애니메이션 효과", Mac: 손쉬운 사용 → 디스플레이의 "동작 줄이기")를 켜 둬요. 브라우저는 이 설정을 `prefers-reduced-motion: reduce` 로 알려 줘요. (운영체제 메뉴 이름은 버전에 따라 다를 수 있어요.)

### ✍️ 따라 치기

⏱ 훈련생 실습 28분

**① 이미 있는 규칙에 한 줄** — W19 Step 1의 `html {` 규칙에서 `scroll-padding-top` 줄 아래에 넣습니다.

```css
html {
  scroll-padding-top: var(--header-height);
  scroll-behavior: smooth; /* ← W20 Step 5 */
}
```

**② 파일 맨 끝에** 칩니다. (맨 끝이어야 앞의 움직임 규칙을 **이겨요**.)

```css
/* ===== Step 5. 부드러운 이동과 움직임 줄이기 ===== */

/* 운영체제에서 "동작 줄이기"를 켠 사람에게는 움직임을 꺼요. 파일 맨 끝에 둬야 이겨요 */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
```

이어서 **같은 `@media` 안에**(닫는 `}` 위에) 칩니다.

```css
  .hero-text {
    animation: none;
  }
```

이어서 **같은 `@media` 안에** 칩니다.

```css
  .btn,
  .product-card,
  .slider-track {
    transition: none;
  }
```

이어서 바로 아래에 칩니다.

```css
  .product-card:hover {
    transform: none;
  }
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

- 메뉴 링크를 누르면 이제 **부드럽게** 스크롤돼요(데스크톱 폭).
- 운영체제 설정을 바꾸지 않고 확인하기: F12 → 오른쪽 위 `⋮` → **More tools → Rendering** → **Emulate CSS media feature prefers-reduced-motion** 에서 `reduce` 를 고르면, 새로고침해도 히어로 글이 그냥 나타나고 카드도 안 떠올라요. (DevTools 메뉴 이름은 Chrome 버전에 따라 조금 다를 수 있어요.)

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 4분

움직임은 **꾸밈**이지 내용이 아니에요. 꺼도 페이지를 쓰는 데 아무 문제가 없게 만들어 두면, 움직임이 불편한 사람도 같은 페이지를 쓸 수 있어요.

---

## 품질 점검 — 완성 전에 꼭

> ⏱ [둘째 날 1교시] 강사 설명 총 21분 · 훈련생 실습 총 9분 (합계 30분)

퍼블리셔는 "다 됐어요!" 전에 점검표로 확인해요. 아래 순서대로 하고, **본 결과**를 `quality-check.md` 에 적어요.

### A. 화면 크기 5개 (DevTools 기기 모드)

⏱ 강사 설명 4분

**Toggle device toolbar** → Dimensions **Responsive** 에서 위쪽 띠의 **Mobile S(320) · Mobile M(375) · Tablet(768) · Laptop(1024) · Laptop L(1440)** 을 차례로 눌러요.
- 깨진 곳(겹침, 잘린 글자)이 없나요?
- **가로 스크롤**이 생기지 않나요? (화면 아래에 가로 스크롤 막대가 보이면 실패)

### B. HTML 검사 (W3C 검사기)

⏱ 강사 설명 2분 · 훈련생 실습 4분

1. 브라우저에서 `https://validator.w3.org/` 를 엽니다.
2. **Validate by File Upload** 탭에서 내 `index.html` 을 골라 검사 버튼을 누릅니다.
3. **Error** 는 모두 고쳐요. Warning은 읽어 보고 이유가 있으면 둬도 돼요.

> 💡 Node.js를 설치한 뒤(React 단원부터)에는 `npx html-validate index.html` 같은 명령으로도 검사해요. R02(143~144일차)에서 다시 만나요.

### C. Lighthouse 접근성

⏱ 강사 설명 2분 · 훈련생 실습 5분

1. 시크릿 창(`Ctrl + Shift + N`)에서 Live Server 주소(`http://127.0.0.1:5500/index.html` 처럼 생긴 주소)를 열어요. 확장 프로그램 영향을 줄이려고요.
2. F12 → 위쪽 탭에서 **Lighthouse** 를 고릅니다(안 보이면 `»` 안에 있어요).
3. Mode는 **Navigation**, 기기는 **Mobile**, Categories는 **Accessibility** 만 체크하고 **Analyze page load** 를 누릅니다. (버튼·항목 이름은 Chrome 버전에 따라 조금 다를 수 있어요.)
4. 점수와 **실패한 항목**을 적고, 항목을 펼쳐 "어느 요소가 왜" 실패했는지 읽고 고쳐요. 기기를 **Desktop** 으로 바꿔 한 번 더.

> ⚠️ **100점 = 완벽한 접근성이 아니에요.** Lighthouse 점수는 자동으로 잴 수 있는 항목만 계산하고, 사람이 직접 봐야 하는 항목은 점수에 넣지 않아요(Chrome 공식 문서). 그래서 D를 꼭 해요.

### D. 키보드·눈으로 하는 점검 (Lighthouse 점수에 안 들어가요)

⏱ 강사 설명 4분

- [ ] 마우스 없이 Tab / Shift+Tab / Enter 만으로 모든 링크·버튼·질문을 쓸 수 있다
- [ ] 포커스가 간 곳에 파란 테두리가 보인다
- [ ] 첫 Tab에 "본문으로 건너뛰기"가 나타난다
- [ ] 모든 `<img>` 에 `alt` 가 있다 (장식 그림은 `alt=""`)
- [ ] 제목이 h1 → h2 → h3 순서로 건너뛰지 않는다

### E. 대비 확인

⏱ 강사 설명 5분

F12 → Elements에서 설명 글자(`.hero-desc`)를 고르고, Styles의 `color` 값 앞 **작은 색 네모**를 누르면 **Color Picker** 가 열려요. **Contrast ratio** 를 펼치면 AA 통과 여부가 보여요.
- 일반 글자는 **4.5:1**, 큰 글자(약 24px 이상, 또는 약 18.7px(14pt) 이상 굵은 글자)는 **3:1** 이상 (WCAG 1.4.3)
- MY SHOP의 `--color-text-muted`(`#6b7280`)는 **흰 배경에서 4.83:1** 로 통과지만, **연회색 배경 `#f3f4f6` 위에서는 4.39:1** 로 기준에 못 미쳐요. 그래서 설명 글자는 흰 카드·흰 구역 위에만 썼어요.

### F. 완성 폴더 정리

⏱ 강사 설명 4분

- [ ] 폴더·파일 이름이 영문 소문자·하이픈뿐
- [ ] 쓰지 않는 그림·파일 삭제
- [ ] HTML에 연습하다 남긴 `is-open`, `open` 이 없다
- [ ] 폴더를 마우스 오른쪽 버튼 → **압축**(zip)해서 제출 (Windows 11은 "ZIP 파일로 압축", 메뉴 이름은 버전에 따라 다를 수 있어요)

```
my-shop-season/        ← 이 폴더가 87~88일차 JS 마무리 실습의 시작점이에요
├─ index.html
├─ css/
│  ├─ tokens.css
│  └─ style.css
└─ images/  (8장)
```

---

## 실습 과제

> ⏱ [둘째 날 1~4교시] 훈련생 실습 144분

### 기본 과제 — 내 페이지 마무리와 점검표

⏱ 훈련생 실습 91분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

내 페이지 폴더에서 하세요. 밀렸다면 강의 자료 `exercises/`(READING ROOM 북카페, W19 끝 상태)를 복사해 쓰세요. `exercises/css/style.css` 맨 아래와 `exercises/index.html` 맨 위에 TODO가 있어요.

할 일 요약:
1. 버튼·카드 전환(transition) — 이미 있는 규칙에 한 줄씩 + `:hover` 규칙
2. 키보드 포커스 표시(`:focus-visible`)
3. 첫 화면 등장 애니메이션(`@keyframes`)
4. 본문 바로가기 링크 — HTML(`index.html` 맨 위 TODO)과 CSS
5. 부드러운 이동과 움직임 줄이기
6. `quality-check.md` — 품질 점검 A~F를 직접 하고 결과 적기

예시 답안은 `solutions/`. `solutions/quality-check.md` 는 자료를 만들 때 **실제로 돌려 본 결과**와 **확인 못 한 것**을 나눠 적은 예시예요. 여러분도 해 보지 않은 칸은 "안 해 봄"이라고 솔직히 적어요.

### 도전 과제 — 한 걸음 더

⏱ 훈련생 실습 28분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

힌트만 있어요.
- 질문(`<details>`)을 열었을 때 질문 줄 색을 바꿔 보세요. 힌트: `.faq-item[open] .faq-question { … }` (`[open]` = open 속성이 있을 때)
- 상품 카드에 마우스를 올리면 그림만 살짝 커지게 해 보세요. 힌트: `.product-card:hover .product-image { transform: scale(1.05); }` — 카드에 `overflow: hidden` 이 이미 있어서 넘치지 않아요. `prefers-reduced-motion` 에서 끄는 것도 잊지 마세요.
- Lighthouse의 Accessibility 말고 **Best Practices** 도 체크해서 돌려 보고, 결과 하나를 골라 무슨 뜻인지 점검표에 적어 보세요.

### 🤖 AI 실무 — Lighthouse 결과 해석과 우선순위

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 분석가 | 도구 결과를 주고 **우선순위·근거** 받기 |

1. **맥락 주기**: Lighthouse 접근성·성능 결과의 실패 항목을 복사해요(주소·개인정보 빼고).
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 Lighthouse 실패 항목을 "사용자 영향이 큰 순서"로 정렬하고, 각각 고칠 위치와 근거 문서(web.dev, MDN) 링크를 줘.
[결과]
```

3. **검증**: 상위 2개를 직접 고치고 **Lighthouse를 다시 돌려** 점수·항목이 바뀌었는지 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| 마우스를 뗄 때는 휙 돌아감 | `transition` 을 `:hover` 규칙에만 씀 | 평소 규칙(`.product-card`)에 쓰기 |
| Tab을 눌러도 테두리가 안 보임 | 어딘가에 `outline: none` 이 있음 | `outline: none` 을 검색해서 지우기. 새로고침 뒤 페이지를 클릭하지 말고 Tab으로 확인 |
| "본문으로 건너뛰기"가 늘 보임 | `position: absolute` 빠짐 | Step 4 확인 |
| "본문으로 건너뛰기"가 헤더 뒤에 숨음 | `z-index` 가 헤더(10)보다 작음 | `z-index: 20` |
| 동작 줄이기를 켜도 카드가 떠오름 | `@media (prefers-reduced-motion: reduce)` 가 파일 **중간**에 있음 | 파일 맨 끝으로 옮기기 |
| Lighthouse 탭이 안 보임 | 개발자 도구 창이 좁아 탭이 숨음 | 탭 줄 오른쪽 `»` 누르기 |
| Lighthouse에서 대비 실패 | 연한 글자색 + 연한 배경 | Color Picker로 비율 확인 → 토큰 값 조정 또는 배경을 흰색으로 |
| W3C 검사에서 `Duplicate ID` | 같은 `id` 를 두 번 씀 (예: 섹션 복사 후 안 고침) | `id` 는 페이지에 하나씩 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `transition` 을 평소 규칙에 쓰고, `:hover` 에서 값만 바꿀 수 있다
- [ ] Tab 키로 페이지 끝까지 가 봤고, 포커스 표시가 보였다
- [ ] `prefers-reduced-motion` 으로 움직임을 끄는 이유를 말할 수 있다
- [ ] Lighthouse 100점이 "완벽한 접근성"이 아닌 이유를 말할 수 있다
- [ ] `quality-check.md` 에 본 것과 안 해 본 것을 나눠 적었다
- [ ] 완성 폴더를 zip으로 제출했다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간(41~42일차)은 **웹 기초 점검**이에요. W01~W20에서 배운 HTML·CSS를 문제로 풀어 보고, 약한 곳을 찾아 보충해요. (점검 회차를 건너뛰는 반은 바로 **F01 Figma 기초**로 가요.) 그리고 오늘 만든 이 페이지는 잘 보관해 두세요. **87~88일차 JS 마무리 실습**에서 다시 열어 "메뉴" 버튼, 슬라이드, 쿠폰 모달이 **진짜로 움직이게** 만들어요.
