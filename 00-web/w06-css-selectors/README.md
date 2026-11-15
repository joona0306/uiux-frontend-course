# W06. CSS 연결·선택자·우선순위

> 📅 과정 6일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> HTML이 화면의 **뼈대**라면, CSS는 그 위에 입히는 **옷**이에요.
> 오늘은 옷을 **누구에게** 입힐지 고르는 법(선택자)과, 두 벌이 겹치면 **어느 옷이 이기는지**(우선순위)를 배워요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] HTML 파일에 외부 CSS 파일을 연결하고, 저장하면 화면이 바뀌는 것을 확인할 수 있다.
- [ ] 태그·클래스·아이디·자손·그룹·가상 클래스 선택자로 원하는 요소만 골라 꾸밀 수 있다.
- [ ] 두 규칙이 부딪칠 때 어느 쪽이 이기는지 점수(명시도)와 순서로 설명하고, DevTools Styles 탭에서 확인할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| CSS (씨에스에스) | 화면의 **모양**(색, 크기, 배치)을 적는 언어 |
| 규칙 (Rule) | "누구에게 + 무엇을" 한 묶음. `h1 { color: navy; }` 전체 |
| 선택자 (Selector, 셀렉터) | 규칙의 앞부분. **누구에게** 입힐지 고르는 이름. `h1`, `.product-name` 등 |
| 속성 (Property, 프로퍼티) | **무엇을** 바꿀지. `color`(글자색), `background-color`(배경색) 등 |
| 값 (Value) | 속성을 **어떻게** 바꿀지. `navy`, `bold` 등 |
| 선언 (Declaration) | `속성: 값;` 한 줄. `color: navy;` |
| `{ }` (중괄호) | 한 규칙의 선언들을 담는 괄호. 열었으면 꼭 닫는다 |
| `;` (세미콜론) | 선언 한 줄의 끝. 우리말의 마침표 |
| `/* */` (CSS 주석) | `/*` 와 `*/` 사이의 메모. 브라우저가 무시한다. HTML의 `<!-- -->` 와 같은 역할 |
| `.` (점) | **클래스** 선택자 표시. `.product-card` = class가 product-card인 요소 |
| `#` (샵) | **아이디** 선택자 표시. `#event-banner` = id가 event-banner인 요소 |
| 가상 클래스 (Pseudo-class, 수도 클래스) | 요소의 **상태**를 고르는 선택자. `:hover`(마우스를 올린 상태) 등. 앞에 `:` 를 붙인다 |
| 상속 (Inheritance) | 부모에게 준 스타일 일부가 **안쪽 자식에게도 내려가는** 것 |
| 우선순위 / 명시도 (Specificity, 스페시피시티) | 규칙이 부딪칠 때 이기는 쪽을 정하는 **선택자 점수** |
| 캐스케이드 (Cascade) | CSS의 C. "여러 규칙 중 무엇을 적용할지 차례로 따지는 방식". 오늘은 **점수 → 순서** 두 가지만 기억해요 |
| DevTools Styles 탭 | Chrome 개발자 도구의 Elements 패널 오른쪽. 고른 요소에 어떤 규칙이 걸렸는지 보여 준다 |

---

## 준비하기

0. 강사가 나눠 준 강의 자료 폴더를 열어 두세요. 오늘 자료는 `00-web/w06-css-selectors/` 안에 있고, `examples/`(완성본), `exercises/`(실습 파일)를 수업 중에 씁니다.
1. 바탕화면(또는 수업 폴더)에 `web-w06` 폴더를 새로 만듭니다. 따라 치기는 **여기에서 직접** 합니다.
2. VS Code 메뉴 **File → Open Folder…** 로 `web-w06` 폴더를 엽니다.
3. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html` 을 만듭니다. (`style.css` 는 Step 1에서 만들어요.)

```
web-w06/
├─ index.html
└─ style.css   ← Step 1에서 만들어요
```

4. `index.html` 에 아래를 직접 쳐 주세요. W01~W05에서 배운 태그들이라 낯설지 않을 거예요. 오늘은 CSS가 주인공이라 HTML은 **한 번에** 치고 시작해요. (`!` + Tab으로 뼈대를 만들었다면 `lang="en"`을 `"ko"`로 바꾸고, `<title>` 과 `<body>` 안을 아래처럼 채우세요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W06 CSS 선택자</title>
</head>
<body>
```

이어서 `<body>` 바로 아래에 머리글을 칩니다.

```html
  <header class="header">
    <h1>MY SHOP</h1>
    <nav class="site-nav" aria-label="주요 메뉴">
      <a href="#products">전체 상품</a>
      <a href="#notice">공지사항</a>
    </nav>
  </header>
```

이어서 `</header>` 아래에 `<main>` 을 칩니다.

```html
  <main>
    <p id="event-banner">오늘만 전 상품 무료 배송!</p>

    <section id="products">
      <h2>오늘의 추천</h2>
      <nav class="filters" aria-label="상품 종류 고르기">
        <button class="filter-btn is-active" type="button">전체</button>
        <button class="filter-btn" type="button">상의</button>
        <button class="filter-btn" type="button">신발</button>
      </nav>
```

`</nav>` 아래, 같은 `<section>` 안에 상품 목록을 칩니다.

```html
      <ul class="product-list">
        <li class="product-card">
          <span class="product-category">상의</span>
          <h3 class="product-name">린넨 셔츠</h3>
          <p class="product-price">39,000원</p>
        </li>
```

이어서 첫 번째 `</li>` 아래에 두 번째 카드와 닫는 태그를 칩니다.

```html
        <li class="product-card">
          <span class="product-category">신발</span>
          <h3 class="product-name">캔버스 스니커즈</h3>
          <p class="product-price">59,000원</p>
        </li>
      </ul>
    </section>
```

마지막으로 공지와 바닥글, 닫는 태그까지 칩니다.

```html
    <section id="notice">
      <h2>공지사항</h2>
      <p class="notice">12월 1일부터 7일까지 전 상품을 <strong>10%</strong> 할인해요.</p>
      <p class="notice highlight">할인은 장바구니에서 자동으로 적용돼요.</p>
    </section>
  </main>
```

이어서 `</main>` 아래에 바닥글과 닫는 태그를 칩니다.

```html
  <footer>
    <p>MY SHOP | 고객센터 1234-5678</p>
  </footer>
</body>
</html>
```

5. `index.html` 에서 마우스 오른쪽 버튼 → **Open with Live Server** 로 엽니다. 흰 바탕에 검은 글자, 파란 밑줄 링크만 있는 **흑백 문서**가 보이면 준비 끝이에요.

> 💡 클래스 이름(`header`, `filters`, `filter-btn`, `is-active`, `product-list`, `product-card`, `product-category`, `product-name`, `product-price`)은 W05까지 MY SHOP에 붙인 이름 그대로예요. JS 단원과 React 단원에서도 똑같은 이름을 써요.
> 상품 이름은 `<h3>` 로 썼어요. 이 페이지는 `오늘의 추천`(`<h2>`) 섹션 **안에** 상품이 있어서 제목 단계를 하나 내린 거예요(W04에서 배운 제목 순서). 실습 파일처럼 섹션 제목이 없으면 `<h2>` 를 써요. 클래스 이름이 같아서 CSS는 똑같이 적용돼요.
> `aria-label="주요 메뉴"` 는 화면에는 안 보이지만 화면 읽기 프로그램이 읽는 이름표예요. `<nav>` 가 두 개라서 이름으로 구분해 줘요. 글자 없는 버튼(♡)에 이름을 붙일 때도 쓰는데, 자세한 건 W18에서 배워요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. HTML에 CSS 연결하기

### 개념 이해
CSS를 HTML에 붙이는 방법은 세 가지예요. 표의 Figma 비유는 Figma를 써 봤다면 참고만 하세요(Figma는 22일차 F01에서 배워요).

| 방법 | 모양 | Figma로 비유 | 이 과정에서 |
|---|---|---|---|
| ① 인라인 (inline) | `<p style="color: red;">` — 태그 안에 직접 | 레이어 하나만 색을 직접 바꾸기 | 거의 안 씀 |
| ② 내부 (`<style>`) | `<head>` 안에 `<style> p { color: red; } </style>` | 파일 하나 안에서만 쓰는 스타일 | 연습용으로만 |
| ③ **외부 파일** | `<link rel="stylesheet" href="style.css">` | **팀 라이브러리 스타일** — 여러 파일이 같이 씀 | **항상 이것** |

외부 파일을 쓰는 이유: 페이지가 10개여도 `style.css` **하나만 고치면 전부 바뀌어요.** 또 HTML(내용)과 CSS(모양)가 따로 있어 읽기도 쉬워요.

### ✍️ 따라 치기 — Step 1. 외부 CSS 파일 연결하기
먼저 `index.html` 의 `<head>` 안, `<title>` 줄 **바로 아래**에 한 줄을 넣어요.

```html
  <title>W06 CSS 선택자</title>
  <link rel="stylesheet" href="style.css">   <!-- ← 새로 추가 -->
</head>
```

그다음 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `style.css` 를 만들고, 아래를 칩니다.

```css
body {
  background-color: aliceblue;
}
```

### 🔍 결과 확인
저장(`Ctrl + S`)하면 Live Server가 새로고침해 주고, 화면 바탕 전체가 **아주 연한 하늘색**으로 바뀌어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<link rel="stylesheet" ...>` | "이 파일을 스타일시트(CSS)로 연결해 줘". 닫는 태그가 없어요 |
| `href="style.css"` | 연결할 파일 경로. HTML 파일과 **같은 폴더**의 `style.css` |
| `body` | 선택자 — `<body>` 태그를 골라요 |
| `{ ... }` | 이 안에 선언을 적어요 |
| `background-color: aliceblue;` | 속성 `background-color`(배경색)를 값 `aliceblue`(연한 하늘색)로 |

> 💡 오늘은 색을 `navy`, `tomato` 처럼 **영어 색 이름**으로 써요. CSS가 미리 이름을 붙여 둔 색이 100개가 넘어요. `#2563eb` 같은 정확한 색 값은 다음 시간(W07)에 배워요.

### 💥 일부러 틀려 보기
`<link>` 줄의 `href="style.css"` 를 `href="styel.css"` 로 바꾸고 저장해 보세요.

- 화면 바탕이 다시 **흰색**으로 돌아가요. CSS 파일을 못 찾았으니 옷을 못 입은 거예요.
- **F12** → **Console** 탭을 보면 빨간 줄에 `styel.css` 와 `404 (Not Found)`(파일을 찾을 수 없음)가 보여요. (문구 모양은 브라우저 버전에 따라 조금 다를 수 있어요.)
- CSS 쪽 실수는 대부분 **오류 메시지 없이 그냥 적용이 안 돼요.** "아무 변화가 없으면 → 먼저 파일 이름과 연결부터 확인"을 기억하세요.

확인했으면 `style.css` 로 **다시 고쳐 두세요.**

### 🔧 바꿔보기
- `style.css` 의 `aliceblue` 를 `lavender`(연보라)로 바꾸고 저장해 보세요. 바탕이 연보라가 되면 성공. 확인했으면 `aliceblue` 로 돌려 두세요.

---

## 2. 기본 선택자 — 태그·클래스·아이디

### 개념 이해
선택자는 "**누구에게** 입힐까?" 예요. Figma 같은 디자인 도구에서 레이어를 고르는 방법이 여러 가지인 것처럼요.

| 선택자 | 쓰는 법 | 고르는 대상 | Figma로 비유 |
|---|---|---|---|
| 태그 | `p` | 모든 `<p>` | "텍스트 레이어 전부 선택" |
| 클래스 | `.product-price` | `class="product-price"` 인 요소 **모두** | 같은 컴포넌트의 인스턴스 전부 |
| 아이디 | `#event-banner` | `id="event-banner"` 인 요소 **하나** | 이름이 딱 하나뿐인 레이어 |

### ✍️ 따라 치기 — Step 2. 태그 선택자
`style.css` **맨 아래에 이어서** 칩니다. (앞으로 모든 Step은 따로 말이 없으면 `style.css` 맨 아래에 이어서 칩니다. 앞에서 친 코드는 지우지 마세요.)

```css
h1 {
  color: navy;
}

p {
  color: dimgray;
}
```

### 🔍 결과 확인
- `MY SHOP` 제목이 **남색**이 돼요.
- `<p>` 로 쓴 글(무료 배송 문구, 가격, 공지 두 줄, 바닥글)이 전부 **회색**이 돼요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `h1 { ... }` | 페이지의 **모든** `<h1>` 에 적용 |
| `color: navy;` | 글자색을 남색으로 |
| `p { ... }` | 페이지의 **모든** `<p>` 에 적용 |

### ✍️ 따라 치기 — Step 3. 클래스 선택자
`style.css` 맨 아래에 이어서 칩니다. **이름 앞의 점(`.`)** 을 잊지 마세요.

```css
.product-price {
  color: tomato;
  font-weight: bold;
}
```

### 🤔 예상해 보기
가격(`<p class="product-price">`)은 Step 2에서 `p { color: dimgray; }` 도 받았고, 지금 `.product-price { color: tomato; }` 도 받아요. **회색**일까요, **토마토색**일까요? 먼저 적어 보고 저장하세요.

<details>
<summary>정답 보기</summary>

**토마토색(주황빛 빨강)** 이고 굵어요. 태그 선택자보다 클래스 선택자가 **점수가 높아서** 이겨요. 이 점수 이야기는 4절에서 자세히 해요.
</details>

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `.product-price` | `class="product-price"` 를 가진 요소 **모두** (오늘은 가격 두 개) |
| `font-weight: bold;` | 글자를 굵게 (`font-weight` 는 W07에서 자세히) |

### 💥 일부러 틀려 보기
`.product-price` 의 점을 지워 `product-price {` 로 바꾸고 저장해 보세요.

- 가격이 다시 **회색, 보통 굵기**로 돌아가요. 점이 없으면 브라우저는 `<product-price>` 라는 **태그**를 찾는데, 그런 태그는 없으니 아무것도 안 골라요.
- 이번에도 **오류 메시지는 없어요.** 확인했으면 점을 다시 붙여 두세요.

### ✍️ 따라 치기 — Step 4. 아이디 선택자
`style.css` 맨 아래에 이어서 칩니다. 아이디는 **샵(`#`)** 으로 시작해요.

```css
#event-banner {
  background-color: gold;
  color: black;
  font-weight: bold;
}
```

### 🔍 결과 확인
`오늘만 전 상품 무료 배송!` 줄이 **노란 띠**가 되고, 글자가 검고 굵어져요. 띠가 화면 가로 끝까지 칠해지는 건 `<p>` 가 원래 한 줄을 다 차지하는 상자이기 때문이에요(W09에서 자세히).

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `#event-banner` | `id="event-banner"` 인 요소 **하나** |
| `background-color: gold;` | 배경을 금색(노랑)으로 |

### 💡 왜 클래스를 주로 쓸까?
아이디는 한 페이지에 **딱 하나만** 있어야 하고, 4절에서 볼 것처럼 점수가 너무 세서 나중에 덮어쓰기 어려워요. 그래서 **모양은 클래스로** 입히는 게 기본이에요. 아이디는 `<a href="#products">` 같은 **페이지 안 이동**이나 `<label for>` 연결에 주로 써요.

### 🔧 바꿔보기
- Step 3의 `.product-price` 규칙에서 `tomato` 를 `crimson`(진한 빨강)으로 바꿔 보세요. 가격 **두 개가 한꺼번에** 바뀌죠? 클래스는 같은 이름표를 단 요소 모두에 적용돼요. 확인했으면 `tomato` 로 돌려 두세요.

---

## 3. 조합 선택자와 상태 선택자

### 개념 이해
선택자를 이어 붙이면 더 정확하게 고를 수 있어요.

| 선택자 | 쓰는 법 | 뜻 |
|---|---|---|
| 자손 | `.site-nav a` (띄어쓰기) | `.site-nav` **안에 있는** `a` 만 |
| 그룹 | `h2, h3` (쉼표) | `h2` **와** `h3` 둘 다 (같은 옷을 한 번에) |
| 두 클래스 붙여 쓰기 | `.filter-btn.is-active` (붙여서) | 두 클래스를 **모두 가진** 요소 (4절 Step 10) |
| 가상 클래스 | `.filter-btn:hover` (콜론) | `.filter-btn` 이 **마우스가 올라간 상태**일 때 |

> ⚠️ 띄어쓰기 하나로 뜻이 달라져요. `.site-nav a` 는 "안에 있는", `.filter-btn.is-active` 는 "둘 다 가진".

### ✍️ 따라 치기 — Step 5. 자손 선택자
`style.css` 맨 아래에 이어서 칩니다.

```css
.site-nav a {
  color: navy;
  text-decoration: none;
}
```

### 🔍 결과 확인
머리글의 `전체 상품`, `공지사항` 링크가 **남색**이 되고 **밑줄이 사라져요.**

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `.site-nav a` | `class="site-nav"` 인 요소 **안의** `<a>` 만. 나중에 바닥글에 링크가 생겨도 그건 안 바뀌어요 |
| `text-decoration: none;` | 글자 장식(링크 밑줄)을 없애기 |

### ✍️ 따라 치기 — Step 6. 그룹 선택자
`style.css` 맨 아래에 이어서 칩니다.

```css
h2,
h3 {
  color: teal;
}
```

### 🔍 결과 확인
`오늘의 추천`, `공지사항`(h2)과 상품 이름 `린넨 셔츠`, `캔버스 스니커즈`(h3)가 모두 **청록색**이 돼요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `h2,` | 쉼표 = "그리고". 한 줄에 `h2, h3` 로 써도 되지만, 선택자마다 줄을 바꾸면 읽기 쉬워요 |
| `color: teal;` | 묶인 모두에게 같은 선언 적용 |

### ✍️ 따라 치기 — Step 7. 마우스와 키보드 상태 — :hover와 :focus-visible
`style.css` 맨 아래에 이어서 칩니다. 먼저 버튼의 **기본 모양**과 **마우스를 올렸을 때** 모양이에요.

```css
.filter-btn {
  background-color: white;
  cursor: pointer;
}

.filter-btn:hover {
  background-color: lightblue;
}
```

이어서 **키보드로 왔을 때** 모양을 칩니다.

```css
.filter-btn:focus-visible {
  outline: 3px solid orange;
}
```

### 🔍 결과 확인
1. `상의` 버튼에 **마우스를 올리면** 배경이 연파랑이 되고, 마우스 모양이 **손가락**이 돼요. 내리면 흰색으로 돌아와요.
2. 이제 페이지 빈 곳을 한 번 클릭한 뒤 **Tab 키**를 여러 번 눌러 보세요. 링크 → 버튼 순서로 이동하다가, 버튼에 오면 **주황색 테두리**가 생겨요.
3. 버튼을 **마우스로 클릭**하면 주황 테두리가 보통 **안 생겨요.**

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `cursor: pointer;` | 마우스를 올렸을 때 손가락 모양으로. "누를 수 있어요" 신호 |
| `:hover` (호버) | 마우스가 **올라가 있는 동안** |
| `:focus-visible` (포커스 비저블) | 포커스를 받았고, 브라우저가 "**포커스를 보여 줘야 한다**"고 판단할 때. 보통 **키보드(Tab)** 로 왔을 때예요 |
| `outline: 3px solid orange;` | 상자 바깥에 3px 두께, 실선, 주황 **외곽선**. `px` 는 화면의 점 하나 크기(W07에서 자세히) |

### 💡 왜 `:focus-visible` 을 쓸까?
마우스를 못 쓰고 **키보드로만** 다니는 사람에게는 "지금 어디에 있는지" 보이는 테두리가 꼭 필요해요. 그런데 `:focus` 로 테두리를 주면 마우스로 클릭할 때도 매번 보여서 디자이너들이 지우고 싶어 하죠. `:focus-visible` 은 **키보드로 올 때처럼 필요할 때만** 보여 줘서 둘 다 만족시켜요. 주요 브라우저 모두 2022년 3월부터 지원해요(MDN Baseline). 다만 글자를 치는 **입력칸**은 마우스로 클릭해도 보일 수 있어요(브라우저가 판단).

> ⚠️ 포커스 테두리를 `outline: none;` 으로 **지우기만 하면 안 돼요.** 키보드 사용자가 길을 잃어요. 바꾸고 싶으면 오늘처럼 **다른 모양으로 바꿔** 주세요.

### 🔧 바꿔보기
- Step 5의 `.site-nav a` 규칙 **아래**에 새 규칙 `.site-nav a:hover { text-decoration: underline; }` 를 쳐 보세요. 링크에 마우스를 올릴 때만 밑줄이 생겨요.
- Step 7의 `outline: 3px solid orange;` 에서 `solid` 를 `dashed` 로 바꾸고 Tab으로 와 보세요. 테두리가 **점선**이 돼요. 확인했으면 `solid` 로 돌려 두세요.

---

## 4. 상속과 우선순위

### 4-1. 상속 — 부모에게 주면 자식도 받는 것

### 개념 이해
CSS에는 **물려받기** 규칙이 있어요. **글자에 관한 스타일**(글자색, 글꼴, 글자 크기, 줄 간격, 정렬 등)은 부모에게 주면 **안쪽 자식들에게 내려가요.** 이것을 **상속**이라고 해요. 반대로 **상자에 관한 스타일**(테두리, 배경, 여백, 너비 등)은 내려가지 않아요.

| 상속되는 것 (글자) | 상속 안 되는 것 (상자) |
|---|---|
| `color`, `font-family`, `font-size`, `font-weight`, `line-height`, `text-align` | `border`, `background-color`, `margin`, `padding`, `width` |

### ✍️ 따라 치기 — Step 8. 상속
이번엔 두 군데를 고쳐요.

① **Step 1의 `body` 규칙 안**, `background-color` 줄 **바로 아래**에 한 줄을 넣어요.

```css
body {
  background-color: aliceblue;
  color: darkslategray;   /* ← 새로 추가 */
}
```

② `style.css` **맨 아래에 이어서** 새 규칙을 칩니다.

```css
.product-card {
  border: 2px solid lightgray;
  background-color: white;
}
```

### 🤔 예상해 보기
`body` 에 `color: darkslategray;`(짙은 청회색)를 줬어요. 저장하기 전에 맞혀 보세요.
1. 상품 종류 `상의`, `신발`(`<span>`)은 무슨 색일까요?
2. 공지 문단(`<p>`)은 `darkslategray` 로 바뀔까요?
3. 카드 안의 `린넨 셔츠` 글자에도 회색 테두리가 따로 생길까요?

<details>
<summary>정답 보기</summary>

1. **짙은 청회색**이 돼요. `<span>` 에는 따로 준 색이 없어서 `body` 의 색을 **상속**받아요.
2. **안 바뀌어요.** 회색(dimgray) 그대로예요. `p` 에 **직접 준 규칙**(Step 2)이 있으면, 물려받은 값보다 직접 준 값이 항상 이겨요.
3. **안 생겨요.** `border` 는 상속되지 않아서 **카드 상자에만** 테두리가 생겨요.
</details>

### 🔍 결과 확인
- 상품 카드 두 개가 **흰 바탕 + 연회색 테두리** 상자가 돼요.
- `상의`, `신발` 글자가 짙은 청회색이에요.
- 상품 이름(청록), 가격(토마토)은 자기 규칙이 있어서 그대로예요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `color: darkslategray;` (body 안) | 페이지 전체의 **기본 글자색**. 따로 색을 안 준 요소는 모두 이 색 |
| `border: 2px solid lightgray;` | 두께 2px, 실선, 연회색 테두리. 순서대로 "두께 모양 색" |

### 💡 왜 상속이 편할까?
`body` 에 글자색·글꼴을 **한 번만** 주면 페이지 전체가 같은 느낌이 돼요. 자주 쓰는 서식을 한 번 정해 두고 쓰는 것처럼, 기본값은 `body` 에, 다른 것만 따로 고르는 게 CSS의 기본 습관이에요.

---

### 4-2. 우선순위 — 규칙이 부딪치면 누가 이길까?

### 개념 이해
한 요소에 같은 속성(예: `color`)을 주는 규칙이 여러 개면, 브라우저는 **두 단계**로 이긴 쪽을 정해요.

1. **점수(명시도)가 높은 쪽**이 이긴다.
2. 점수가 **같으면 더 아래(나중)에 쓴 쪽**이 이긴다.

점수는 **(아이디, 클래스, 태그)** 세 칸으로 세요. 왼쪽 칸부터 비교하고, 왼쪽 칸이 크면 오른쪽 칸은 보지도 않아요.

| 선택자 | 아이디 | 클래스 (가상 클래스 포함) | 태그 | 점수 |
|---|---|---|---|---|
| `p` | 0 | 0 | 1 | 0-0-1 |
| `.notice` | 0 | 1 | 0 | 0-1-0 |
| `.filter-btn:hover` | 0 | 2 | 0 | 0-2-0 |
| `.filter-btn.is-active` | 0 | 2 | 0 | 0-2-0 |
| `.site-nav a` | 0 | 1 | 1 | 0-1-1 |
| `#event-banner` | 1 | 0 | 0 | 1-0-0 |

- 띄어쓰기(자손), 쉼표(그룹)는 점수에 **안 들어가요.** 그룹 `h2, h3` 는 `h2`(0-0-1), `h3`(0-0-1) 각각 따로 계산해요.
- 클래스가 아무리 많아도(0-15-0) 아이디 하나(1-0-0)를 못 이겨요. 그래서 아이디로 모양을 주면 나중에 덮어쓰기 어려워요.
- 상속받은 값은 점수 경쟁에 **끼지도 못해요.** 직접 준 규칙이 있으면 무조건 그게 이겨요(4-1의 공지 문단).

### ✍️ 따라 치기 — Step 9. 같은 점수면 나중 것이 이긴다
`style.css` 맨 아래에 이어서 칩니다.

```css
.notice {
  color: darkgreen;
}

.highlight {
  color: crimson;
}
```

### 🤔 예상해 보기
두 번째 공지는 `<p class="notice highlight">` 예요. `.notice`(0-1-0)와 `.highlight`(0-1-0)를 **둘 다** 받아요. 초록일까요, 빨강일까요? 그리고 HTML에서 `class="highlight notice"` 로 **순서를 바꾸면** 결과가 달라질까요?

<details>
<summary>정답 보기</summary>

- **진한 빨강(crimson)** 이에요. 점수가 같으니 `style.css` 에서 **더 아래에 쓴** `.highlight` 가 이겨요.
- HTML의 class 순서를 바꿔도 **똑같이 빨강**이에요. 순서를 따지는 곳은 HTML이 아니라 **CSS 파일 안의 규칙 순서**예요.
</details>

### 🔍 결과 확인
첫 번째 공지는 **진한 초록**, 두 번째 공지는 **진한 빨강**이에요. 둘 다 Step 2의 `p { color: dimgray; }` 를 받지만, 클래스(0-1-0)가 태그(0-0-1)보다 점수가 높아서 회색은 졌어요.

### 🔧 바꿔보기
- `.notice` 규칙 세 줄을 잘라내서(`Ctrl + X`) `.highlight` 규칙 **아래**로 옮겨 붙여(`Ctrl + V`) 보세요. 두 번째 공지가 **초록**으로 바뀌어요. 점수가 같으면 정말 "나중 것"이 이기죠? 확인했으면 원래 순서(`.notice` 가 위)로 돌려 두세요.

### ✍️ 따라 치기 — Step 10. 점수가 높으면 이긴다
`style.css` 맨 아래에 이어서 칩니다. 두 클래스를 **띄어쓰기 없이 붙여** 써요.

```css
.filter-btn.is-active {
  background-color: navy;
  color: white;
}
```

### 🔍 결과 확인
`전체` 버튼(`class="filter-btn is-active"`)만 **남색 바탕에 흰 글자**가 돼요. `상의`, `신발` 은 흰 버튼 그대로예요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `.filter-btn.is-active` | `filter-btn` 과 `is-active` 를 **둘 다** 가진 요소. 점수 0-2-0 |
| `background-color: navy;` | Step 7의 `.filter-btn { background-color: white; }`(0-1-0)보다 점수가 높아서 이겨요 |

### 🤔 예상해 보기
`전체` 버튼에 **마우스를 올리면** 연파랑(`.filter-btn:hover`)이 될까요, 남색 그대로일까요?

<details>
<summary>정답 보기</summary>

**남색 그대로**예요. `.filter-btn:hover` 도 클래스 1 + 가상 클래스 1 = **0-2-0** 으로 점수가 같아요. 점수가 같으니 **더 아래에 있는** `.filter-btn.is-active` 가 이겨요. "이미 고른 버튼은 마우스를 올려도 그대로" — 실제 쇼핑몰 필터 버튼에서 원하는 모양이에요.
</details>

### 💥 일부러 틀려 보기 — 인라인 스타일과 !important (해 보고 지우기)
`index.html` 의 `<p id="event-banner">` 줄을 아래처럼 잠깐 바꾸고 저장해 보세요.

```html
<p id="event-banner" style="color: blue;">오늘만 전 상품 무료 배송!</p>
```

- 글자가 **파랑**이 돼요. `style` 속성(인라인)은 아이디(1-0-0)보다도 세서, CSS 파일의 거의 모든 규칙을 이겨요.
- 이걸 이기려면 CSS에 `color: black !important;` 처럼 `!important`(임포턴트)를 붙여야 해요. 그러면 다른 사람이 또 `!important` 로 이기려 하고… 끝없는 싸움이 돼요. MDN도 `!important` 로 점수를 이기는 것을 **나쁜 습관**이라고 말해요.

확인했으면 `style="color: blue;"` 를 **지워서** 원래대로 돌려 두세요. 우리 수업에서는 인라인 스타일과 `!important` 를 쓰지 않아요.

### 💡 우선순위를 다루는 좋은 습관
1. 모양은 **클래스**로 준다(아이디·인라인 X).
2. 선택자는 **짧게**. 길수록 점수가 올라가 나중에 덮어쓰기 힘들어요.
3. 상태(`.is-active`, `:hover`)는 기본 모양 규칙 **아래에** 쓴다.

---

## 5. DevTools Styles 탭으로 확인하기

"왜 내 색이 안 먹지?" 싶을 때는 짐작하지 말고 **DevTools** 로 확인해요. (따라 치기가 아니라 확인 연습이에요. 코드는 치지 않아요.)

1. 두 번째 공지 문장(`할인은 장바구니에서…`)에 마우스 오른쪽 버튼 → **검사(Inspect)** 를 누르세요. **Elements** 패널이 열리고 그 `<p>` 가 선택돼요.
2. 오른쪽 **Styles** 탭을 보세요. 이긴 규칙이 **위에**, 진 규칙이 아래에 보여요.
   - `.highlight { color: crimson; }` — 이긴 규칙
   - `.notice { color: darkgreen; }` — `color` 줄에 **취소선**(가로줄)이 그어져 있어요. "졌어요"라는 뜻이에요.
   - `p { color: dimgray; }` — 이것도 취소선
   - 아래쪽 **Inherited from body** 칸에는 `body` 에서 물려받을 수 있는 값이 보여요.
3. 규칙 오른쪽의 `style.css:62` 같은 글자는 "**style.css 파일의 몇 번째 줄**"이라는 뜻이에요. 누르면 그 파일이 열려요. (줄 번호는 여러분 파일에 따라 달라요.)
4. `.highlight` 규칙의 `color: crimson;` 줄에 마우스를 올리면 왼쪽에 **체크박스**가 생겨요. 체크를 끄면 그 줄이 잠깐 꺼지고, 다음 순서인 `.notice` 의 초록이 적용돼요. 다시 켜 두세요.
5. 이번엔 Elements 패널에서 `<button class="filter-btn">상의</button>` 를 클릭하고, Styles 탭 위쪽의 **:hov** 를 누르세요. 상태 목록에서 **focus-visible** 에 체크하면, Tab을 누르지 않아도 주황 테두리를 **고정해서** 볼 수 있어요. 확인했으면 체크를 꺼 두세요.

> ⚠️ DevTools에서 바꾼 것은 **지금 화면에서만 잠깐** 바뀌어요. 새로고침하면 사라져요. 진짜로 고치려면 VS Code에서 `style.css` 를 고치고 저장하세요.

---

## 실습 과제

### 기본 과제 — MY SHOP에 첫 옷 입히기
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `index.html` 을 Live Server로 엽니다. 그다음 `style.css` 의 **TODO** 를 순서대로 채우세요. `index.html` 은 고치지 않아요.
`/* TODO ... */` 는 주석(메모)이에요. 지우지 말고, **그 아래 빈 줄에** 규칙을 치세요.

할 일 요약:
1. 태그 선택자로 `body` 배경색·글자색 정하기
2. 자손 선택자로 `.header` 안의 `h1` 만 남색으로
3. 클래스 선택자로 `.product-price` 를 토마토색·굵게
4. 그룹 선택자로 `.product-category` 와 `.result-count` 를 회색으로
5. `.product-card` 에 흰 배경과 테두리 (상속 안 되는 것 확인)
6. `.filter-btn` 기본 모양과 `:hover` 모양
7. `.filter-btn:focus-visible` 로 키보드 포커스 테두리
8. `.filter-btn.is-active` 로 `전체` 버튼 강조하고, 마우스를 올려도 안 바뀌는 이유를 주석으로 적기

### 도전 과제 — 우선순위 퍼즐
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 을 Live Server로 열고 `exercises/challenge.css` 만 고쳐요. (힌트만 있어요!)
- 먼저 **저장·확인하지 말고**, 주어진 규칙 네 개만 보고 네 줄의 색을 예상해 주석에 적어요. 그다음 화면으로 확인해요.
- 목록 줄에 마우스를 올리면 배경이 바뀌게 하세요.
- HTML과 주어진 규칙은 **건드리지 않고**, `!important` 없이 `실버 회원` 만 주황으로 바꾸세요. 힌트: 점수표를 각 규칙 옆에 적어 보세요. `li.grade` 처럼 태그와 클래스를 붙여 쓸 수 있는데, `li.grade` 만으로는 0-1-1 이라 `.grade-list .grade`(0-2-0)를 못 이겨요. 가운데 칸(클래스)이 더 커지게 만들어 보세요.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

CSS는 틀려도 빨간 오류 메시지가 거의 안 나와요. **"적용이 안 된다"** 는 증상으로 나타나요.

| 증상 | 원인 | 해결 |
|---|---|---|
| CSS를 아무리 고쳐도 화면이 그대로 | ① `<link>` 의 `href` 파일 이름 오타 ② `style.css` 저장 안 함 ③ `<link>` 를 `<head>` 밖에 씀 | 파일 이름 철자 확인, `Ctrl + S`, Console 탭의 `404 (Not Found)` 확인 |
| 클래스로 준 스타일만 안 먹음 | 선택자 앞의 **점(`.`)** 빠짐, 또는 HTML과 철자가 다름(`product-prise`) | DevTools Elements에서 실제 class 이름 확인 후 똑같이 |
| 어느 줄부터 아래 규칙이 전부 안 먹음 | `}` 를 안 닫음 — 다음 규칙까지 한 덩어리로 읽혀 망가짐 | `{` 와 `}` 짝 맞추기. VS Code에서 `{` 옆을 클릭하면 짝이 강조돼요 |
| 한 줄만 안 먹음 | 그 **앞 줄** 끝의 `;` 빠짐 → 두 줄이 한 값으로 읽힘 | 선언마다 `;` |
| 색이 안 바뀜, Styles 탭에 취소선 | 점수가 더 높거나 더 아래에 있는 규칙에 짐 | 4절 점수표로 비교. 선택자를 늘리기보다 순서·클래스를 정리 |
| `.a.b` 와 `.a .b` 결과가 다름 | 붙여 쓰면 "둘 다 가진", 띄어 쓰면 "안에 있는" | 뜻에 맞게 띄어쓰기 |
| Tab으로 이동해도 테두리가 안 보임 | `outline: none;` 으로 지웠거나, `:focus-visible` 오타 | 지우지 말고 다른 모양으로 바꾸기, 철자 확인 |

## 오늘의 체크리스트
- [ ] `<link rel="stylesheet" href="style.css">` 를 `<head>` 안에 넣을 수 있다
- [ ] 선택자 `p`, `.product-price`, `#event-banner`, `.site-nav a`, `h2, h3` 가 각각 무엇을 고르는지 말할 수 있다
- [ ] `:hover` 와 `:focus-visible` 의 차이를 설명할 수 있다
- [ ] 글자색은 상속되고 테두리는 상속되지 않는다는 것을 화면으로 확인했다
- [ ] 두 규칙이 부딪칠 때 (아이디, 클래스, 태그) 점수 → 순서로 이긴 쪽을 맞힐 수 있다
- [ ] DevTools Styles 탭에서 취소선으로 진 규칙을 찾을 수 있다

## 다음 시간 예고
오늘은 `navy`, `tomato` 같은 이름으로만 색을 골랐죠? 디자이너가 넘겨준 시안의 색은 `#2563EB` 처럼 정확한 값이에요.
다음 시간(W07)에는 **px·rem 같은 단위**, **hex·rgb 색과 투명도**, 웹 폰트 **Noto Sans KR** 을 연결해 글자 크기·굵기·줄 간격까지 시안처럼 맞춰 봅니다.
