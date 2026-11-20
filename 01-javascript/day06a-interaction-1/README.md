# JS 인터랙션 ① 모바일 메뉴·탭·아코디언

> 📅 과정 73~74일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 88분 · 훈련생 실습 총 312분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 06에서 "누르면 반응하는 화면"을 만들었죠? 오늘은 실제 사이트에서 가장 많이 쓰는 세 가지 UI — **모바일 메뉴, 탭, 아코디언** — 를 **키보드와 화면 읽기 프로그램까지 생각해서** 다시 만듭니다.
> Figma 컴포넌트에 `State = Open | Closed` 속성을 만들듯이, 코드에서는 그 상태를 **`aria-expanded`, `aria-selected` 같은 속성**에 적어 둬요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 버튼으로 모바일 메뉴를 열고 닫고, 그 상태를 `aria-expanded`에 맞춰 적을 수 있다.
- [ ] `role`·`aria-selected`가 붙은 탭을 만들고, 클릭과 방향키(←/→)로 바꿀 수 있다.
- [ ] 아코디언을 `<details>`로 먼저 만들어 보고, JS 버전과 비교해 언제 무엇을 쓸지 설명할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 화면 읽기 프로그램 (Screen reader, 스크린 리더) | 화면 글자를 소리로 읽어 주는 프로그램. 눈이 불편한 사용자가 웹을 쓰는 방법 |
| 포커스 (Focus) | 지금 키보드 입력을 받는 요소. Tab 키로 옮겨 다니고, 보통 테두리(외곽선)로 표시돼요 |
| ARIA (아리아) | HTML 태그만으로는 전달 안 되는 **역할·상태**를 화면 읽기 프로그램에 알려 주는 속성 모음. `role="..."`, `aria-...="..."` |
| `aria-expanded` (아리아 익스팬디드) | "이 버튼이 여닫는 내용이 지금 **펼쳐졌나**?" `"true"` / `"false"` |
| `aria-controls` (아리아 컨트롤즈) | "이 버튼이 **어느 요소**를 여닫나?" 그 요소의 `id`를 적어요 |
| `role` (롤, 역할) | 요소의 **역할 이름표**. 탭에서는 `tablist`(탭 묶음), `tab`(탭 버튼), `tabpanel`(탭 내용) |
| `aria-selected` (아리아 셀렉티드) | "이 탭이 지금 **골라졌나**?" `"true"` / `"false"` |
| `aria-labelledby` (아리아 레이블드바이) | "내 이름은 **저 요소**의 글자예요" — 탭 내용이 자기 탭 버튼을 가리킬 때 |
| `tabindex` (탭인덱스) | Tab 키가 멈출지 정하는 HTML 속성. `0` = 멈춤, `-1` = Tab으로는 안 멈춤(코드로 `focus()`는 가능). JS에서는 `요소.tabIndex` |
| `getAttribute` (겟 어트리뷰트) | HTML 속성 값을 **읽기**. 언제나 **문자열**로 돌려줘요. (쓰기는 Day 05의 `setAttribute`) |
| `focus()` (포커스) | 그 요소로 키보드 포커스를 **옮기는** 메서드 |
| `%` (나머지) | Day 01에서 배운 나머지. 오늘은 "끝에서 처음으로 돌아가기"에 써요 |
| `<details>` / `<summary>` (디테일스 / 서머리) | JS 없이 **열고 닫히는** HTML 태그. `<summary>`가 제목(누르는 곳), 나머지가 내용 |
| 아코디언 (Accordion) | 제목을 누르면 아래 내용이 펼쳐지고 접히는 UI. 자주 묻는 질문(FAQ)에서 많이 써요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

1. 바탕화면(또는 수업 폴더)에 `js-day06a` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day06a-interaction-1/examples/`에서 **`style.css`만 복사**해 `js-day06a` 폴더에 붙여 넣습니다. (오늘 화면 디자인이에요. 모바일 우선 미디어쿼리, 탭·아코디언 모양이 미리 들어 있어요.)
3. `index.html`, `main.js` 두 파일을 새로 만듭니다.

```
js-day06a/
├─ index.html   ← 직접 침 (Step마다 조금씩 추가)
├─ main.js      ← 직접 침
└─ style.css    ← 복사
```

> 💡 오늘 `style.css`는 W14에서 배운 **모바일 우선** 방식이에요. 기본은 좁은 화면 모양이고, `@media (width >= 768px)` 안에서 넓은 화면 모양으로 바꿔요. 메뉴 버튼은 **창이 좁을 때만** 보이니, 확인할 때는 브라우저 창 폭을 줄이거나 F12 개발자 도구의 **기기 모드**(휴대폰 모양 아이콘)를 켜세요.

> 오늘은 HTML도 **Step마다 조금씩 추가**해요. "어디에 넣는지"를 꼭 확인하세요. JS는 따로 말이 없으면 **`main.js` 맨 아래에 이어서** 칩니다.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 모바일 메뉴 — 열고 닫고, 상태 알려 주기

> ⏱ [첫날 1~3교시] 강사 설명 총 24분 · 훈련생 실습 총 71분 (합계 95분)

### 개념 이해

⏱ 강사 설명 6분

휴대폰 화면에서는 메뉴를 다 펼쳐 둘 자리가 없어서, **메뉴 버튼**(흔히 ≡ 모양)을 누르면 메뉴가 펼쳐지게 만들어요. Day 06의 모달처럼 클래스(`is-open`)를 붙였다 떼면 **보이는 모양**은 바뀌어요.

그런데 화면을 **소리로 듣는** 사용자는 "메뉴가 열렸는지"를 모양으로 알 수 없어요. 그래서 버튼에 상태를 **글자로 적어 둬요**.

| 무엇을 | 보는 사용자 | 듣는 사용자 (화면 읽기 프로그램) |
|---|---|---|
| 열렸는지 | 메뉴가 화면에 보임 (`is-open` 클래스) | 버튼의 `aria-expanded="true"` |
| 무엇을 여는지 | 버튼 바로 아래 메뉴가 보임 | 버튼의 `aria-controls="site-menu"` (메뉴의 `id`) |

W3C 접근성 안내(APG, Disclosure 패턴)도 "보였다 숨었다 하는 내용"의 버튼에 `aria-expanded`를 쓰고, 열리면 `true`, 닫히면 `false`로 바꾸라고 안내해요. Figma로 치면 컴포넌트 속성 `Expanded = true | false`를 **실제 화면에 적어 두는 것**이에요.

### ✍️ 따라 치기 — Step 1. 페이지 뼈대와 메뉴 버튼 만들기

⏱ 훈련생 실습 23분

`index.html`에 칩니다. (`!` + Tab으로 뼈대를 만든 뒤 `lang="ko"`로 고치고 안쪽만 쳐도 돼요.) 이번엔 `viewport` `<meta>` 줄을 **꼭** 남겨 두세요. 휴대폰에서 미디어쿼리가 제대로 동작하게 하는 줄이에요(W14).

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>JS 인터랙션 ① — 메뉴·탭·아코디언</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
```

이어서 헤더를 칩니다. 먼저 로고와 메뉴 버튼:

```html
  <header class="header">
    <a class="logo" href="#">MY SHOP</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu">메뉴</button>
```

바로 아래에 메뉴 목록과 `</header>`:

```html
    <nav class="site-nav" id="site-menu" aria-label="주 메뉴">
      <ul class="menu-list">
        <li><a href="#detail">상품 정보</a></li>
        <li><a href="#faq">자주 묻는 질문</a></li>
        <li><a href="#faq-js">FAQ (JS 버전)</a></li>
      </ul>
    </nav>
  </header>
```

마지막으로 `</header>` 아래에 빈 본문과 스크립트, 닫는 태그를 칩니다.

```html
  <main class="container">
  </main>

  <script src="main.js"></script>
</body>
</html>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

Live Server로 열고 창 폭을 줄여(768px 미만) 보세요. 흰 헤더에 **MY SHOP**과 **메뉴** 버튼만 보이고, 메뉴 목록은 숨어 있어요. 창을 넓히면 버튼이 사라지고 메뉴 세 개가 가로로 보여요. (CSS만으로 하는 일이에요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `aria-expanded="false"` | 처음엔 닫혀 있다고 적어 둬요. 이 값은 JS가 바꿔요 |
| `aria-controls="site-menu"` | "이 버튼은 `id="site-menu"`인 요소를 여닫아요" |
| `id="site-menu"` | `aria-controls`가 가리킬 이름. 한 페이지에 **하나뿐**인 이름이어야 해요 |
| `aria-label="주 메뉴"` | `<nav>`에 이름 붙이기. 화면 읽기 프로그램이 "주 메뉴 탐색"처럼 알려 줄 수 있어요 |

### ✍️ 따라 치기 — Step 2. 메뉴 버튼으로 열고 닫기

⏱ 훈련생 실습 9분

이제 `main.js`에 칩니다.

```js
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', isOpen);
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

창을 좁힌 상태에서 **메뉴**를 한 번 누르면 F12 → **Elements** 탭의 `<button class="menu-btn" ...>`에서 무엇이 바뀔까요? 두 번 누르면요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 한 번 누르면 메뉴 세 줄이 헤더 아래에 펼쳐지고, Elements 탭에서 버튼이 `aria-expanded="true"`로 바뀌어요.
- 한 번 더 누르면 메뉴가 사라지고 `aria-expanded="false"`로.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `siteNav.classList.toggle('is-open')` | 없으면 붙이고 있으면 떼기. **지금 붙어 있으면 `true`를 돌려줘요** (Day 06 다크 모드와 같아요) |
| `menuButton.setAttribute('aria-expanded', isOpen)` | HTML 속성 쓰기(Day 05). `true`/`false`를 넣으면 글자 `"true"`/`"false"`로 바뀌어 들어가요 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

**보이는 상태(클래스)와 들리는 상태(`aria-expanded`)를 같은 값 `isOpen` 하나로** 바꿔요. 따로 바꾸면 언젠가 둘이 어긋나요(메뉴는 열렸는데 "접힘"이라고 들리는 식). Figma에서 Variant 하나를 바꾸면 모든 레이어가 같이 바뀌는 것과 같은 생각이에요.

### ✍️ 따라 치기 — Step 3. 버튼 글자도 상태에 맞추기

⏱ 훈련생 실습 8분

Step 2 리스너 함수 **안 맨 끝**(`menuButton.setAttribute(...)` 줄 아래)에 한 줄 추가합니다.

```js
menuButton.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.textContent = isOpen ? '닫기' : '메뉴'; // ← 새로 추가
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

누르면 버튼 글자가 **닫기**, 다시 누르면 **메뉴**. 버튼이 "지금 누르면 무슨 일이 일어나는지"를 말해 줘요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 3의 `'닫기'`를 `'✕ 닫기'`로, `'메뉴'`를 `'☰ 메뉴'`로 고쳐 보세요. 단, `index.html`의 버튼 처음 글자 `메뉴`도 `☰ 메뉴`로 함께 고쳐야 처음 화면과 맞아요. (Day 06 Step 2에서 본 것처럼 HTML 글자는 JS가 바꾸기 전까지 그대로예요.)

### ✍️ 따라 치기 — Step 4. Esc 키로 메뉴 닫기

⏱ 훈련생 실습 10분

`main.js` 맨 아래에 이어서 칩니다. Day 06 도전 과제에서 본 `keydown`과 `event.key`를 써요.

```js
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    siteNav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', false);
    menuButton.textContent = '메뉴';
    menuButton.focus();
  }
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

창을 좁히고 **Tab** 키로 메뉴 버튼까지 간 다음 **Enter**로 메뉴를 여세요. 다시 Tab으로 메뉴 링크 쪽으로 옮긴 뒤 **Esc**를 누르면 메뉴가 닫히고, 키보드 위치(포커스 테두리)가 **메뉴 버튼**으로 돌아와요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `document.addEventListener('keydown', ...)` | 포커스가 어디에 있든 키 입력을 받도록 **문서 전체**에 달아요 |
| `classList.contains('is-open')` | 열려 있을 **때만** 닫기 (Day 05) |
| `menuButton.focus()` | 포커스를 메뉴 버튼으로 옮기기. 닫혀서 사라진 링크에 포커스가 남아 있으면 키보드 사용자가 길을 잃어요 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 2의 `'.menu-btn'`을 `'.menu-button'`으로 틀리게 고치고 저장해 보세요.

```
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
```
`querySelector`가 그런 요소를 못 찾아 `null`을 돌려줬고, `null`에 리스너를 달려 했어요(Day 05·06에서 본 오류). **실행 중 오류**라서 이 줄 아래 코드(Step 4의 Esc 리스너까지)도 **전부 실행되지 않아요.** 오류 하나가 그 아래 기능을 모두 멈춰 세운다는 것, 기억하세요. 다시 `'.menu-btn'`으로 고쳐 두세요.

---

## 2. 탭 — 역할(role)과 방향키

> ⏱ [첫날 3교시~둘째 날 1교시] 강사 설명 총 23분 · 훈련생 실습 총 71분 (합계 94분)

### 개념 이해

⏱ 강사 설명 5분

Day 06에서 탭을 만들 때는 `is-active` 클래스로 **보이는 모양**만 바꿨어요. 화면 읽기 프로그램에게는 그냥 "버튼 세 개"로 들렸을 거예요. 오늘은 W3C 접근성 안내(APG, Tabs 패턴)가 권하는 **역할 이름표**를 붙여요.

```
 div  role="tablist"  aria-label="상품 안내"          ← 탭 묶음
 ├─ button role="tab" aria-selected="true"  aria-controls="panel-info"     [상품 정보]
 ├─ button role="tab" aria-selected="false" aria-controls="panel-review"     리뷰
 └─ button role="tab" aria-selected="false" aria-controls="panel-delivery"   배송
 div role="tabpanel" id="panel-info" aria-labelledby="tab-info"            ← 보이는 내용
 div role="tabpanel" id="panel-review" ... hidden
 div role="tabpanel" id="panel-delivery" ... hidden
```

APG가 안내하는 키보드 사용법도 함께 만들어요.

| 키 | 하는 일 |
|---|---|
| Tab | 탭 묶음으로 들어가면 **골라진 탭**에 멈추고, 한 번 더 누르면 탭 **내용**으로 |
| → / ← | 다음 / 이전 탭으로. 끝에서는 처음으로, 처음에서는 끝으로 **돌아가요** |

### ✍️ 따라 치기 — Step 5. 탭 HTML에 역할 붙이기

⏱ 훈련생 실습 16분

`index.html`의 `<main class="container">`와 `</main>` **사이에** 칩니다. 먼저 탭 버튼 세 개:

```html
    <section class="section" id="detail">
      <h2>린넨 셔츠</h2>
      <div class="tabs" role="tablist" aria-label="상품 안내">
        <button class="tab-btn" type="button" role="tab" id="tab-info" aria-selected="true" aria-controls="panel-info">상품 정보</button>
        <button class="tab-btn" type="button" role="tab" id="tab-review" aria-selected="false" aria-controls="panel-review" tabindex="-1">리뷰</button>
        <button class="tab-btn" type="button" role="tab" id="tab-delivery" aria-selected="false" aria-controls="panel-delivery" tabindex="-1">배송</button>
      </div>
```

바로 아래에 탭 내용 세 개와 `</section>`:

```html
      <div class="tab-panel" role="tabpanel" id="panel-info" aria-labelledby="tab-info" tabindex="0">
        <p>시원한 린넨 100% 셔츠예요. 39,000원</p>
      </div>
      <div class="tab-panel" role="tabpanel" id="panel-review" aria-labelledby="tab-review" tabindex="0" hidden>
        <p>"여름에 입기 딱 좋아요" ★★★★★</p>
      </div>
      <div class="tab-panel" role="tabpanel" id="panel-delivery" aria-labelledby="tab-delivery" tabindex="0" hidden>
        <p>5만 원 이상 무료 배송, 2~3일 걸려요.</p>
      </div>
    </section>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

탭 버튼 세 개가 보이고, **상품 정보**에 주황 밑줄과 굵은 글씨가 있어요. 아직 눌러도 바뀌지 않아요.
`style.css`를 열어 보면 `.tab-btn[aria-selected="true"] { ... }`라고 적혀 있어요. 클래스 대신 **`aria-selected` 값**으로 모양을 정한 거예요(CSS 속성 선택자 `[이름="값"]`).

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `role="tablist"` + `aria-label` | "여기는 탭 묶음이고, 이름은 '상품 안내'" |
| `role="tab"` + `aria-selected` | "나는 탭이고, 지금 골라졌는지(`true`/`false`)" |
| `aria-controls="panel-info"` ↔ `aria-labelledby="tab-info"` | 탭 버튼과 내용이 **서로의 `id`를 가리켜** 짝을 지어요 |
| 안 골라진 탭의 `tabindex="-1"` | Tab 키가 **골라진 탭 하나에만** 멈추게. 다른 탭은 방향키로 가요 |
| 내용의 `tabindex="0"` | 내용 안에 누를 것이 없어도 Tab으로 내용까지 갈 수 있게 (APG 안내) |

### ✍️ 따라 치기 — Step 6. 탭 하나를 고르는 함수 만들기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다. Day 06의 "전부 끄고, 고른 것만 켜기"를 **함수 하나**로 만들어요. 클릭과 방향키, 두 곳에서 부를 거라서요.

```js
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
```

바로 아래에 이어서:

```js
function selectTab(index) {
  tabButtons.forEach((button, i) => {
    const isSelected = i === index;
    button.setAttribute('aria-selected', isSelected);
    button.tabIndex = isSelected ? 0 : -1;
    tabPanels[i].hidden = !isSelected;
  });
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`main.js` 맨 아래에 `selectTab(2);`를 잠깐 쳐서 저장하면 어떤 탭이 골라질까요? 먼저 생각해 보고 확인하세요.

<details>
<summary>정답 보기</summary>

**배송** 탭(세 번째, 번호 2)에 밑줄이 생기고 `5만 원 이상 무료 배송, 2~3일 걸려요.`가 보여요. 번호는 0부터니까요. 확인했으면 `selectTab(2);` 줄은 **지워 주세요.**
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `forEach((button, i) => { ... })` | 버튼마다 실행. `i`는 그 버튼의 번호(0, 1, 2). 함수의 매개변수 `index`(고를 번호)와 헷갈리지 않게 이름을 다르게 했어요 |
| `const isSelected = i === index;` | "이 버튼이 고를 번호인가?" → `true`/`false` |
| `button.tabIndex = isSelected ? 0 : -1;` | `tabindex` 속성을 JS로 바꾸는 이름은 **`tabIndex`**(I 대문자) |
| `tabPanels[i].hidden = !isSelected;` | 골라진 것만 `hidden = false`(보임), 나머지는 `true`(숨김) |

### ✍️ 따라 치기 — Step 7. 탭 클릭 연결하기

⏱ 훈련생 실습 8분

`main.js` 맨 아래에 이어서 칩니다.

```js
tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    selectTab(index);
  });
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

**리뷰**를 누르면 밑줄이 옮겨 가고 `"여름에 입기 딱 좋아요" ★★★★★`가 보여요. F12 → Elements에서 리뷰 버튼이 `aria-selected="true"`, `tabindex="0"`으로 바뀌는 것도 확인하세요.

### ✍️ 따라 치기 — Step 8. 방향키로 탭 옮기기

⏱ 훈련생 실습 14분

`main.js` 맨 아래에 이어서 칩니다. 먼저 "다음 번호"를 정하는 부분:

```js
tabButtons.forEach((button, index) => {
  button.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabButtons.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    } else {
      return;
    }
```

바로 아래에 이어서, 고르고 포커스를 옮긴 뒤 괄호를 닫아요.

```js
    selectTab(nextIndex);
    tabButtons[nextIndex].focus();
  });
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

**상품 정보** 탭을 한 번 눌러(또는 Tab 키로 가서) 포커스를 두고 **→** 를 누르세요. 리뷰 → 배송 → **다시 상품 정보**로 돌아와요. **←** 는 반대로. 이제 Tab 키를 누르면 탭 **내용**으로 넘어가요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `event.key === 'ArrowRight'` | → 키 (← 는 `'ArrowLeft'`) |
| `(index + 1) % tabButtons.length` | 탭이 3개면: 0→1, 1→2, **2→0** (3을 3으로 나눈 나머지는 0) |
| `(index - 1 + tabButtons.length) % tabButtons.length` | 0에서 ←: `(0 - 1 + 3) % 3` = `2`. 그냥 `index - 1`이면 `-1`이 돼서 없는 번호예요 |
| `else { return; }` | 다른 키(Tab, Enter 등)는 **아무것도 안 하고** 함수를 끝내요. 그래야 Tab 키가 원래대로 동작해요 |
| `tabButtons[nextIndex].focus()` | 고른 탭으로 키보드 위치도 옮기기 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 8의 `nextIndex = (index + 1) % tabButtons.length;`를 `nextIndex = index + 1;`로 고치고 저장한 뒤, **배송** 탭에서 → 를 눌러 보세요.

```
Uncaught TypeError: Cannot read properties of undefined (reading 'focus')
```
- `nextIndex`가 `3`이 됐는데 탭은 0~2번뿐이라 `tabButtons[3]`은 `undefined`예요. 그래서 `focus`를 읽을 수 없다는 오류가 났어요.
- 그 전에 `selectTab(3)`이 먼저 실행돼서 **탭 내용이 전부 사라졌어요**(어떤 번호도 3과 같지 않으니 모두 `hidden`). 오류가 난 줄과 화면이 망가진 원인이 **다른 줄**일 수 있다는 것도 함께 기억하세요.

다시 `% tabButtons.length`를 붙여 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `index.html`의 탭에 버튼 하나와 내용 하나를 더 넣어 보세요. 버튼은 `배송` 버튼 아래에 `<button class="tab-btn" type="button" role="tab" id="tab-qna" aria-selected="false" aria-controls="panel-qna" tabindex="-1">문의</button>`, 내용은 마지막 `tab-panel` 아래에 `<div class="tab-panel" role="tabpanel" id="panel-qna" aria-labelledby="tab-qna" tabindex="0" hidden><p>문의는 고객센터로 남겨 주세요.</p></div>`. JS는 한 줄도 안 고쳐도 4개 탭이 클릭·방향키 모두 동작해요(`tabButtons.length`가 알아서 4가 되니까요). 확인했으면 지워도 되고 남겨도 돼요.

---

## 3. 아코디언 — 먼저 `<details>`, 그다음 JS

> ⏱ [둘째 날 1~2교시] 강사 설명 총 20분 · 훈련생 실습 총 52분 (합계 72분)

### 개념 이해

⏱ 강사 설명 3분

아코디언은 "제목을 누르면 내용이 펼쳐지는" UI예요. 사실 HTML에는 이 일을 **JS 없이** 하는 태그가 있어요. 바로 `<details>`와 `<summary>`예요. MDN에 따르면 `<details>`는 2020년 1월부터 주요 브라우저에서 모두 쓸 수 있는(Baseline Widely available) 기능이에요.

> 💡 **먼저 HTML이 해 주는지 확인하고, 모자랄 때만 JS로.** 브라우저가 기본으로 해 주는 기능은 키보드·화면 읽기 프로그램 지원까지 **이미 들어 있어서** 실수할 곳이 적어요.

### ✍️ 따라 치기 — Step 9. details로 아코디언 만들기

⏱ 훈련생 실습 15분

`index.html`에서 탭 `</section>` **바로 아래**(아직 `</main>` 안)에 칩니다. 먼저 제목과 첫 질문:

```html
    <section class="section" id="faq">
      <h2>자주 묻는 질문</h2>
      <details class="faq-item" name="faq">
        <summary>배송은 얼마나 걸려요?</summary>
        <p>결제 후 2~3일 걸려요.</p>
      </details>
```

이어서 질문 두 개와 `</section>`:

```html
      <details class="faq-item" name="faq">
        <summary>교환할 수 있나요?</summary>
        <p>받은 날부터 7일 안에 교환할 수 있어요.</p>
      </details>
      <details class="faq-item" name="faq">
        <summary>사이즈는 어떻게 골라요?</summary>
        <p>상품 정보 탭의 실측 사이즈를 확인해 주세요.</p>
      </details>
    </section>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 질문을 누르면 답이 펼쳐지고, 다시 누르면 접혀요. 질문 앞의 ▶ 표시도 돌아가요. **JS는 한 줄도 안 썼어요!**
- Tab 키로 질문까지 가서 **Space**나 **Enter**를 눌러도 열려요. (키보드 지원이 기본으로 들어 있어요.)
- 한 질문을 열고 다른 질문을 열면 앞의 것이 **저절로 닫혀요.** 세 `<details>`의 `name`이 `"faq"`로 같기 때문이에요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `<details>` | 열고 닫히는 상자. 처음부터 열어 두려면 `<details open>` |
| `<summary>` | 상자의 제목. **누르는 곳**이에요 |
| `name="faq"` | 같은 `name`끼리 묶여서 **한 번에 하나만** 열려요. MDN 호환성 표 기준 Chrome 120, Firefox 130, Safari 17.2부터 지원해요. 이보다 오래된 브라우저에서는 그냥 여러 개가 동시에 열릴 뿐, 고장 나지는 않아요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 첫 번째 `<details class="faq-item" name="faq">`를 `<details class="faq-item" name="faq" open>`으로 고쳐 보세요. → 처음부터 첫 질문이 열려 있어요.
- 세 `<details>`에서 `name="faq"`를 모두 지워 보세요. → 여러 질문을 동시에 열 수 있어요. 디자인 기획에 맞는 쪽으로 고르면 돼요. 확인했으면 되돌려 두세요.

### ✍️ 따라 치기 — Step 10. JS 아코디언 HTML 만들기

⏱ 훈련생 실습 13분

이번엔 같은 내용을 **버튼 + JS**로 만들어 비교해요. `index.html`에서 Step 9의 `</section>` **바로 아래**(아직 `</main>` 안)에 칩니다.

```html
    <section class="section" id="faq-js">
      <h2>자주 묻는 질문 (JS 버전)</h2>
      <div class="accordion">
        <h3><button class="accordion-btn" type="button" aria-expanded="false" aria-controls="answer-1">배송은 얼마나 걸려요?</button></h3>
        <div class="accordion-panel" id="answer-1" hidden><p>결제 후 2~3일 걸려요.</p></div>
```

바로 아래에 질문 두 개와 닫는 태그:

```html
        <h3><button class="accordion-btn" type="button" aria-expanded="false" aria-controls="answer-2">교환할 수 있나요?</button></h3>
        <div class="accordion-panel" id="answer-2" hidden><p>받은 날부터 7일 안에 교환할 수 있어요.</p></div>
        <h3><button class="accordion-btn" type="button" aria-expanded="false" aria-controls="answer-3">사이즈는 어떻게 골라요?</button></h3>
        <div class="accordion-panel" id="answer-3" hidden><p>상품 정보 탭의 실측 사이즈를 확인해 주세요.</p></div>
      </div>
    </section>
```

질문 세 개가 `+` 표시와 함께 보여요. 아직 눌러도 안 열려요.

| 코드 | 뜻 |
|---|---|
| `<h3><button ...>` | 질문은 **제목(h3) 안의 버튼**. 제목으로 페이지 구조를 알려 주고, 버튼으로 누를 수 있게 (APG 아코디언 패턴 구조) |
| `aria-expanded="false"` + `aria-controls="answer-1"` | 1절 메뉴 버튼과 **똑같은 방법**이에요. 아코디언도 "보였다 숨었다"니까요 |

### ✍️ 따라 치기 — Step 11. JS 아코디언 동작 붙이기

⏱ 훈련생 실습 11분

`main.js` 맨 아래에 이어서 칩니다.

```js
const accordionButtons = document.querySelectorAll('.accordion-btn');
const accordionPanels = document.querySelectorAll('.accordion-panel');

accordionButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isOpen);
    accordionPanels[index].hidden = isOpen;
  });
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

질문을 누르면 답이 펼쳐지고 `+`가 `−`로 바뀌어요. 다시 누르면 접혀요. (`+`/`−`는 CSS가 `aria-expanded` 값을 보고 바꿔요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `button.getAttribute('aria-expanded')` | HTML 속성 **읽기**. 결과는 언제나 **문자열** `'true'` 또는 `'false'` |
| `=== 'true'` | 그래서 **문자열** `'true'`와 비교해요 → 결과는 진짜 불리언 `true`/`false` |
| `!isOpen` | 열려 있었으면 닫힘으로, 닫혀 있었으면 열림으로 |
| `accordionPanels[index].hidden = isOpen;` | 열려 있었으면(`true`) 숨기기, 닫혀 있었으면(`false`) 보이기 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 11의 `=== 'true'`에서 따옴표를 지워 `=== true`로 저장해 보세요. 오류는 안 나요. 그런데 질문을 한 번 누르면 열리고, **다시 눌러도 안 닫혀요.**
`getAttribute`가 돌려주는 건 글자 `'true'`라서, 불리언 `true`와는 **절대 같지 않아요**(Day 01: `39000 === '39000'`이 `false`였던 것처럼). 그래서 `isOpen`이 늘 `false` → 늘 "열기"만 해요. 오류가 안 나는 실수가 더 찾기 어려워요. 다시 `'true'`로 고쳐 두세요.

### 💡 details와 JS 아코디언, 언제 무엇을 쓸까?

⏱ 강사 설명 7분

| 비교 | `<details>` (Step 9) | JS 버전 (Step 10~11) |
|---|---|---|
| 코드 양 | HTML만 | HTML + JS 10줄 |
| 키보드·상태 알림 | 브라우저가 기본으로 해 줌 | `aria-expanded`를 **직접** 맞춰야 함 |
| 하나만 열기 | `name` 속성 하나 | JS 코드 더 필요 (도전 과제) |
| 모양 바꾸기 | ▶ 표시 등 기본 모양이 있음. CSS(`summary`, `::marker`)로 바꿀 수 있음 | 버튼이라 처음부터 원하는 대로 |
| 열린 상태를 JS가 알아야 할 때 | `details.open`(참/거짓), `toggle` 이벤트로 알 수 있음 | 이미 JS가 들고 있음 |

**정리:** 단순한 FAQ는 `<details>`로 충분해요. "열 때 다른 곳도 함께 바꿔야 한다"처럼 동작이 복잡하면 JS 버전을 써요. 어느 쪽이든 **키보드로 열리고, 상태가 들리게** 만드는 게 기준이에요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 108분

### 기본 과제 — 캔버스 스니커즈 상세 페이지

⏱ 훈련생 실습 68분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `day06a-interaction-1/exercises/` 폴더를 VS Code로 열고 `exercise.js`의 **TODO**를 순서대로 채우세요. `index.html`을 Live Server로 열어 직접 눌러 보며 확인합니다. (`index.html`, `style.css`는 이미 있어요. HTML에 `role`, `aria-*`도 다 들어 있으니 JS만 쓰면 돼요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요. 메뉴는 **창을 좁혀야** 보여요.

할 일 요약:
1. 메뉴 버튼 — `is-open` 토글, `aria-expanded`, 버튼 글자
2. Esc 키로 메뉴 닫기 + 메뉴 버튼으로 `focus()`
3. `selectTab(index)` 함수 만들기 (`aria-selected`, `tabIndex`, `hidden`)
4. 탭 클릭 → `selectTab`
5. 방향키(←/→)로 탭 옮기기 (끝에서 처음으로)
6. 자주 묻는 질문 아코디언 (`getAttribute`로 읽고 `setAttribute`로 쓰기)

### 도전 과제 — 더 친절한 메뉴·탭·아코디언

⏱ 훈련생 실습 20분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고 `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!) 먼저 **기본 과제를 끝낸 `exercise.js` 내용을 전부 `challenge.js`에 복사**해서 시작해요. (`challenge.html`은 `challenge.js` 하나만 연결해서 이름이 겹치지 않아요.)
- 탭에서 **Home** 키는 첫 탭, **End** 키는 마지막 탭으로
- 자주 묻는 질문을 **한 번에 하나만** 열리게 (JS로 `name="faq"` 흉내 내기)
- 메뉴 안의 링크를 누르면 메뉴 닫기, 그리고 닫는 코드를 `closeMenu` 함수 하나로 묶기

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 메뉴·탭 접근성(aria) 리뷰

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 접근성 리뷰어 | aria 속성을 **기준 문서와 대조** |

1. **맥락 주기**: 메뉴·탭 HTML과 JS를 붙여요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 탭과 메뉴가 WAI-ARIA Authoring Practices 기준에 맞는지 리뷰해 줘(aria-expanded, aria-selected, 키보드). 문제만 표로.
[코드]
```

3. **검증**: W3C APG(w3.org/WAI/ARIA/apg) 해당 패턴 페이지와 대조하고, **키보드만으로** 직접 써 봐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` (그 아래 코드 **전부** 멈춤) | 선택자 오타 (`.menu-button`), 또는 그 HTML을 아직 안 침 | 선택자·클래스 이름 확인 |
| `Uncaught TypeError: Cannot read properties of undefined (reading 'focus')` + 탭 내용이 모두 사라짐 | 방향키 계산에서 `%`를 빠뜨려 없는 번호(3, -1)가 됨 | `(index + 1) % tabButtons.length` |
| 아코디언이 열리기만 하고 안 닫힘 (오류 없음) | `getAttribute(...) === true` — 글자와 불리언을 비교함 | `=== 'true'` (따옴표) |
| 메뉴 버튼이 안 보임 (오류 없음) | 창이 넓어서(768px 이상) CSS가 버튼을 숨김 | 창 폭을 줄이거나 기기 모드 |
| 휴대폰에서 메뉴 버튼이 안 보이고 글자가 아주 작음 | `viewport` `<meta>` 줄을 지움 | Step 1의 `<meta name="viewport" ...>` 다시 넣기 |
| 방향키를 눌러도 탭이 안 바뀜 (오류 없음) | 탭 버튼에 포커스가 없음 (키 입력은 포커스가 있는 요소에서 일어나요) | 탭을 한 번 누르거나 Tab 키로 탭까지 간 다음 방향키 |
| Tab 키를 눌러도 다른 탭 버튼에 안 멈춤 | 원래 그래요. 안 골라진 탭은 `tabindex="-1"` | 탭끼리는 방향키로 이동 (APG 권장 방식) |
| `aria-expanded`가 화면과 반대로 적혀 있음 | 클래스와 `aria-expanded`를 서로 다른 값으로 바꿈 | 둘 다 같은 `isOpen` 하나로 바꾸기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 메뉴 버튼에 `aria-expanded`와 `aria-controls`를 왜 붙이는지 설명할 수 있다
- [ ] 보이는 상태(클래스·`hidden`)와 들리는 상태(`aria-*`)를 같은 값으로 바꾼다
- [ ] 탭의 `role` 세 가지(`tablist`, `tab`, `tabpanel`)와 `aria-selected`를 붙일 수 있다
- [ ] `%`로 "끝에서 처음으로" 돌아가는 번호를 계산할 수 있다
- [ ] `getAttribute`는 문자열을 돌려준다는 것을 알고 `'true'`와 비교한다
- [ ] 단순한 아코디언은 `<details>`로 먼저 만들어 본다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘은 "하나를 열고 닫는" UI를 만들었어요. 다음 시간에는 **여러 장을 넘기는 슬라이드(캐러셀)** 와, 브라우저가 기본으로 주는 **`<dialog>` 모달**을 만들어요. Day 06에서 클래스로 만든 모달과 비교하면, `<dialog>`가 Esc 닫기와 키보드 포커스가 뒤 페이지로 못 가게 하는 일을 **알아서** 해 준다는 걸 직접 확인하게 될 거예요. 오늘 쓴 `%`(끝에서 처음으로)도 슬라이드에서 다시 써요.
