# Day 06. 이벤트 — 누르면 반응하는 화면

> 📅 과정 71~72일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 88분 · 훈련생 실습 총 312분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma 프로토타입에서 **"On click → Open overlay"** 를 연결하던 것, 기억나죠?
> 오늘은 그 연결을 코드로 합니다. **"이 버튼이 클릭되면(이벤트) → 이 함수를 실행해(동작)"**.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `addEventListener`로 클릭·입력·제출 이벤트에 동작을 연결할 수 있다.
- [ ] 이벤트 객체(`event.target`, `event.preventDefault()`)를 써서 누른 요소를 알아내고 기본 동작을 막을 수 있다.
- [ ] 탭 메뉴, 모달, 다크 모드 토글을 직접 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 이벤트 (Event) | 화면에서 **일어난 일**. 클릭, 글자 입력, 폼 제출, 키 누르기 등. Figma 프로토타입의 **트리거**(On click, On drag…) |
| `addEventListener` (애드 이벤트 리스너) | "이 요소에서 이 일이 일어나면 이 함수를 불러 줘"라고 **예약**하는 메서드 |
| 이벤트 리스너 / 핸들러 | 이벤트가 일어나면 불리는 함수. Figma의 **액션**(Navigate to, Open overlay…) |
| `click` | 마우스로 누를 때 (키보드 Enter/Space로 버튼을 누를 때도) |
| `input` (인풋) 이벤트 | 입력칸의 글자가 **바뀔 때마다** (한 글자 칠 때마다) |
| `submit` (서브밋) 이벤트 | `<form>`이 **제출될 때** (제출 버튼 클릭, 입력칸에서 Enter) |
| 이벤트 객체 (`event`) | 일어난 일의 **정보 꾸러미**. 무엇을 눌렀는지(`target`), 무슨 이벤트인지(`type`) 등이 들어 있다 |
| 기본 동작 (Default action) | 브라우저가 원래 하는 일. 링크를 누르면 이동, 폼을 제출하면 **페이지를 새로 엶** |
| `preventDefault()` (프리벤트 디폴트) | "기본 동작은 하지 마"라고 막는 메서드 |
| 모달 (Modal) | 화면 위에 뜨는 창. 뒤는 어둡게 덮인다. Figma의 **Overlay** |
| `value` (밸류) | 입력칸에 **지금 들어 있는 글자** |
| `change` (체인지) 이벤트 | 값이 **확정될 때 한 번** (입력칸에서 빠져나갈 때, `<select>`에서 고를 때) |
| `keydown` (키다운) 이벤트 | 키보드 키를 **누를 때** (도전 과제) |
| `event.key` | 누른 키의 이름. Esc 키는 `'Escape'`, Enter 키는 `'Enter'` (도전 과제) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

1. 바탕화면(또는 수업 폴더)에 `js-day06` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day06-events/examples/`에서 **`style.css`만 복사**해 `js-day06` 폴더에 붙여 넣습니다. (오늘 화면 디자인이에요. 탭·모달·다크 모드 모양이 미리 들어 있어요.)
3. `index.html`, `main.js` 두 파일을 새로 만듭니다.

```
js-day06/
├─ index.html   ← 직접 침 (Step마다 조금씩 추가)
├─ main.js      ← 직접 침
└─ style.css    ← 복사
```

> 오늘은 HTML도 **Step마다 조금씩 추가**해요. "어디에 넣는지"를 꼭 확인하세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 이벤트와 addEventListener — 누르면 동작하게

> ⏱ [첫날 1~2교시] 강사 설명 총 14분 · 훈련생 실습 총 43분 (합계 57분)

### 개념 이해

⏱ 강사 설명 5분

Figma 프로토타입은 **"어떤 레이어에서 + 어떤 트리거가 일어나면 + 어떤 액션"** 세 가지로 연결하죠. 코드도 똑같아요.

| Figma 프로토타입 | JavaScript |
|---|---|
| 어떤 레이어에서 | `likeButton` (querySelector로 찾은 요소) |
| On click (트리거) | `'click'` (이벤트 이름) |
| Navigate to… (액션) | `() => { ... }` (실행할 함수) |

```js
요소.addEventListener('이벤트 이름', () => {
  // 그 일이 일어날 때마다 실행할 코드
});
```

중요한 점: 함수 안 코드는 **지금 바로 실행되지 않아요.** 버튼을 누를 때마다 그때그때 실행돼요. 예약만 해 두는 거예요.

### ✍️ 따라 치기 — Step 1. 페이지 뼈대 만들기

⏱ 훈련생 실습 17분

`index.html`에 직접 칩니다. (`!` + Tab → `lang="ko"`로 고치고 안쪽만 쳐도 돼요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS Day 06 — 이벤트</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="header">
    <h1>MINJI PORTFOLIO</h1>
  </header>

  <main class="container">
  </main>

  <script src="main.js"></script>
</body>
</html>
```

Live Server로 열면 흰 헤더에 **MINJI PORTFOLIO**만 보여요.

### ✍️ 따라 치기 — Step 2. 클릭하면 숫자 올리기

⏱ 훈련생 실습 13분

먼저 `index.html`의 `<main class="container">`와 `</main>` **사이에** 칩니다.

```html
    <section class="section">
      <h2>이 포트폴리오가 마음에 드나요?</h2>
      <button class="like-btn" type="button">♡ 0</button>
    </section>
```

이제 `main.js`에 칩니다.

```js
const likeButton = document.querySelector('.like-btn');
let likeCount = 0;

likeButton.addEventListener('click', () => {
  likeCount = likeCount + 1;
  likeButton.textContent = `♥ ${likeCount}`;
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

저장하고 **버튼을 누르기 전에**, 버튼 글자는 무엇일까요? 세 번 누르면요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 누르기 전: `♡ 0` (함수는 예약만 됐고 아직 실행 안 됐어요)
- 한 번 누를 때마다: `♥ 1` → `♥ 2` → `♥ 3`

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `let likeCount = 0;` | 누를 때마다 **바뀌는** 숫자라 `let` |
| `addEventListener('click', ...)` | "클릭되면" |
| `() => { ... }` | "이걸 실행해" (화살표 함수, Day 03) |
| `likeCount = likeCount + 1;` | 지금 숫자에 1을 더해 다시 넣기 |
| `` likeButton.textContent = `♥ ${likeCount}` `` | 바뀐 숫자로 버튼 글자 다시 쓰기 (Day 05) |

### 💡 왜 이렇게 쓸까? — "값 바꾸기 → 화면 다시 쓰기"

⏱ 강사 설명 3분

`likeCount`(값)를 먼저 바꾸고, 그 값으로 화면 글자를 **다시 써요.** 화면 글자를 직접 읽어서 계산하지 않아요. 이 순서(값 → 화면)가 Day 08 앱과 React의 핵심 생각이 됩니다.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 2의 `'click'`을 `'clik'`으로 틀리게 고치고 저장한 뒤 눌러 보세요. **오류도 안 나고, 아무 일도 안 일어나요.** 브라우저는 "clik이라는 이벤트를 기다리는 중"일 뿐이라 틀렸다고 알려 주지 않아요. **눌러도 반응이 없으면 이벤트 이름 철자부터 확인하세요.** 다시 `'click'`으로 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 2의 `likeCount = likeCount + 1;`에서 `+ 1`을 `+ 10`으로 고치면? → 누를 때마다 10씩
- Step 2의 `let likeCount = 0;`에서 `0`을 `99`로 고치면? → 첫 클릭에 `♥ 100` (버튼 처음 글자 `♡ 0`은 HTML 글자라 그대로예요)

---

## 2. 이벤트 객체 — 무슨 일이 일어났는지 알아보기

> ⏱ [첫날 2교시] 강사 설명 총 10분 · 훈련생 실습 총 12분 (합계 22분)

### 개념 이해

⏱ 강사 설명 6분

이벤트가 일어나면 브라우저는 리스너 함수에 **정보 꾸러미(이벤트 객체)** 를 넣어서 불러 줘요. 함수 괄호 안에 이름(보통 `event`)을 적으면 받을 수 있어요.

| 자주 쓰는 것 | 뜻 |
|---|---|
| `event.type` | 무슨 이벤트인지 (`'click'`, `'input'`…) |
| `event.target` | 이벤트가 **실제로 일어난 요소** (누른 요소, 글자를 친 입력칸) |
| `event.preventDefault()` | 기본 동작 막기 (4절) |
| `event.key` | 누른 키 이름 (키보드 이벤트에서. 도전 과제) |

### ✍️ 따라 치기 — Step 3. 이벤트 객체 살펴보기

⏱ 훈련생 실습 9분

Step 2의 `main.js`를 고칩니다. ① `addEventListener('click', () => {`의 `()`를 `(event)`로 바꾸고, ② 함수 안 맨 끝(`likeButton.textContent = ...` 줄 아래)에 두 줄을 추가해요.

```js
likeButton.addEventListener('click', (event) => {   // ← () 를 (event) 로
  likeCount = likeCount + 1;
  likeButton.textContent = `♥ ${likeCount}`;
  console.log(event.type);   // ← 새로 추가
  console.log(event.target); // ← 새로 추가
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

버튼을 누르면 콘솔에 `click`과 `<button class="like-btn" type="button">♥ 1</button>`처럼 **누른 버튼 요소**가 나와요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `(event) =>` | 브라우저가 넣어 주는 정보 꾸러미를 `event`라는 이름으로 받기. 이름은 `e`, `evt`로 써도 되지만 오늘은 `event`로 통일 |
| `event.target` | 이벤트가 일어난 요소. 지금은 `likeButton`과 같은 요소예요 |

---

## 3. input 이벤트 — 입력할 때마다 반응하기

> ⏱ [첫날 2~3교시] 강사 설명 총 7분 · 훈련생 실습 총 24분 (합계 31분)

### 개념 이해

⏱ 강사 설명 3분

`input` 이벤트는 입력칸 글자가 **바뀔 때마다** 일어나요. 한 글자 칠 때마다, 지울 때마다요. 입력칸에 지금 든 글자는 `입력칸.value`로 읽어요.

### ✍️ 따라 치기 — Step 4. 입력할 때마다 미리보기

⏱ 훈련생 실습 16분

`index.html`에서 Step 2의 `</section>` **바로 아래**(아직 `</main>` 안)에 칩니다.

```html
    <section class="section">
      <h2>방명록</h2>
      <form class="guest-form">
        <input class="name-input" type="text" name="visitor" placeholder="이름을 입력하세요">
        <p class="preview">안녕하세요, 손님!</p>
        <button class="submit-btn" type="submit">남기기</button>
      </form>
      <p class="form-message"></p>
    </section>
```

`main.js` 맨 아래에 이어서 칩니다.

```js
const nameInput = document.querySelector('.name-input');
const previewText = document.querySelector('.preview');

nameInput.addEventListener('input', (event) => {
  const typed = event.target.value;
  previewText.textContent = `안녕하세요, ${typed}님!`;
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

입력칸에 `민지`를 한 글자씩 치면, 미리보기 문구는 몇 번 바뀔까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

글자를 칠 때마다 바로바로 `안녕하세요, 민지님!` 처럼 바뀌어요. (한글은 받침을 조합하는 중에도 여러 번 바뀔 수 있어요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `'input'` | 글자가 바뀔 때마다. 비슷한 `'change'`는 입력칸에서 **빠져나갈 때 한 번만** 일어나요 |
| `event.target.value` | 이벤트가 일어난 입력칸(`target`)에 지금 든 글자(`value`) |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 글자를 다 지우면 `안녕하세요, 님!`이 돼서 어색하죠. Step 4의 `previewText.textContent = ...` 줄을 아래처럼 고쳐 보세요 (삼항 연산자, Day 02). → 다 지우면 `안녕하세요, 손님!`
  ```js
  previewText.textContent = typed === '' ? '안녕하세요, 손님!' : `안녕하세요, ${typed}님!`;
  ```

---

## 4. submit 이벤트와 preventDefault — 폼 제출 다루기

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 28분 (합계 40분)

### 개념 이해

⏱ 강사 설명 3분

`<form>` 안의 `type="submit"` 버튼을 누르거나 입력칸에서 **Enter**를 치면 폼이 **제출(submit)** 돼요. `submit` 이벤트는 버튼이 아니라 **`<form>` 요소에서** 일어나요.

문제는 폼의 **기본 동작**이에요. 원래 폼은 입력값을 서버로 보내려고 **페이지를 새로 열어요.** 우리는 서버가 없으니, 이 기본 동작을 막고 JS로 직접 처리해야 해요.

### ✍️ 따라 치기 — Step 5. submit 이벤트 받기

⏱ 훈련생 실습 8분

`main.js` 맨 아래에 이어서 칩니다. (일부러 `preventDefault` **없이** 먼저 써 봐요.)

```js
const guestForm = document.querySelector('.guest-form');

guestForm.addEventListener('submit', (event) => {
  console.log('제출!', nameInput.value);
});
```

### 💥 일부러 틀려 보기 — 새로고침되는 폼

⏱ 훈련생 실습 4분

입력칸에 `민지`를 치고 **남기기**를 눌러 보세요.
- 화면이 **깜빡이며 새로고침**되고, 입력칸이 비어요.
- 주소창 끝에 `?visitor=...` 같은 글자가 붙어요(브라우저에 따라 한글이 `%EB%AF%BC...`처럼 보이기도 해요). (`name="visitor"`인 입력칸의 값을 주소에 붙여 보낸 거예요)
- 콘솔의 `제출! 민지`는 순식간에 **사라져요.** 페이지가 새로 열리면서 콘솔도 지워지기 때문이에요. (Console 톱니바퀴 설정의 **Preserve log**를 켜면 남겨 둘 수 있어요)

이게 폼의 기본 동작이에요. 다음 Step에서 막아 봅시다.

### ✍️ 따라 치기 — Step 6. preventDefault로 새로고침 막기

⏱ 훈련생 실습 13분

세 군데를 고칩니다.
1. Step 5의 `const guestForm = ...` 줄 **바로 아래**에 한 줄 추가:
   ```js
   const formMessage = document.querySelector('.form-message');
   ```
2. 리스너 함수 안 **맨 위**에 `event.preventDefault();` 추가
3. `console.log('제출!', ...)` 줄 **아래**에 `if...else` 추가

다 고치면 리스너 부분은 이렇게 돼요.

```js
guestForm.addEventListener('submit', (event) => {
  event.preventDefault(); // ← 새로 추가
  console.log('제출!', nameInput.value);

  if (nameInput.value === '') {
    formMessage.textContent = '이름을 입력해 주세요.';
  } else {
    formMessage.textContent = `${nameInput.value}님, 방명록 고마워요!`;
    nameInput.value = '';
    previewText.textContent = '안녕하세요, 손님!';
  }
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 주소창의 `?visitor=...`를 지우고 다시 연 다음, 빈칸으로 **남기기** → `이름을 입력해 주세요.`
- `민지` 입력 후 **남기기**(또는 Enter) → 새로고침 없이 `민지님, 방명록 고마워요!`, 입력칸은 비고 미리보기는 `안녕하세요, 손님!`으로
- 콘솔의 `제출! 민지`도 이제 사라지지 않아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `event.preventDefault()` | "폼 기본 동작(페이지 새로 열기)은 하지 마" |
| `nameInput.value === ''` | 입력칸이 비었는지 (빈 문자열과 같은지) |
| `nameInput.value = ''` | 입력칸 **비우기** (값 넣기도 `=`로) |
| `previewText.textContent = '안녕하세요, 손님!'` | 코드로 `value`를 바꾸면 `input` 이벤트가 **안 일어나요.** 그래서 미리보기는 직접 되돌려요 |

### 💡 왜 버튼 click이 아니라 form submit일까?

⏱ 강사 설명 3분

`submit`은 버튼 클릭과 **입력칸 Enter** 둘 다 잡아 줘요. 사용자는 Enter를 자주 치거든요. 그래서 폼은 항상 `<form>`의 `submit`에 리스너를 답니다.

---

## 5. 탭 메뉴 — "전부 끄고, 누른 것만 켜기"

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 32분 (합계 41분)

### 개념 이해

⏱ 강사 설명 3분

Figma에서 탭 컴포넌트를 만들 때 `Active` Variant는 **하나만** 있죠. 코드도 같은 규칙이에요.

```
버튼:  [작업]  소개   연락처        ← is-active 클래스는 딱 하나
내용:  작업 내용 (보임)  소개 (숨김)  연락처 (숨김)   ← hidden 은 하나 빼고 전부
```

누를 때마다 ① **전부 끄고** ② **누른 것만 켜면** 돼요. 버튼과 내용은 **같은 번호(index)끼리 짝**이에요.

### ✍️ 따라 치기 — Step 7. 탭 메뉴 만들기

⏱ 훈련생 실습 12분

`index.html`에서 방명록 `</section>` **바로 아래**(아직 `</main>` 안)에 칩니다.

```html
    <section class="section">
      <div class="tabs">
        <button class="tab-btn is-active" type="button">작업</button>
        <button class="tab-btn" type="button">소개</button>
        <button class="tab-btn" type="button">연락처</button>
      </div>
      <div class="tab-panel"><p>모바일 쇼핑 앱 리디자인, 카페 브랜딩</p></div>
      <div class="tab-panel" hidden><p>사용자를 먼저 생각하는 UI 디자이너 민지입니다.</p></div>
      <div class="tab-panel" hidden><p>minji@example.com</p></div>
    </section>
```

저장하면 탭 버튼 3개와 첫 번째 내용만 보여요. `hidden` 속성(Day 05)이 붙은 두 내용은 숨어 있어요.

### ✍️ 따라 치기 — Step 8. 탭 버튼에 이벤트 달기

⏱ 훈련생 실습 13분

`main.js` 맨 아래에 이어서 칩니다. 먼저 찾기:

```js
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
```

바로 아래에 이어서:

```js
tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((otherButton) => otherButton.classList.remove('is-active'));
    tabPanels.forEach((panel) => {
      panel.hidden = true;
    });
    button.classList.add('is-active');
    tabPanels[index].hidden = false;
  });
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

**소개**를 누르면 주황 밑줄이 `소개`로 옮겨 가고 `사용자를 먼저 생각하는 UI 디자이너 민지입니다.`가 보여요. **연락처**, **작업**도 눌러 보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `tabButtons.forEach((button, index) => {` | 버튼 3개에 하나씩 리스너 달기. `index`는 0, 1, 2 (Day 04) |
| `tabButtons.forEach(... remove('is-active'))` | ① 모든 버튼 끄기 |
| `panel.hidden = true` | ① 모든 내용 숨기기 |
| `button.classList.add('is-active')` | ② 누른 버튼만 켜기 |
| `tabPanels[index].hidden = false` | ② 같은 번호 내용만 보이기 |

> 💡 리스너 함수 안의 `button`과 `index`는 **리스너를 달 때의 값을 기억해요.** 그래서 두 번째 버튼의 리스너는 언제 불려도 `index`가 1이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `index.html`의 탭에 `<button class="tab-btn" type="button">수상</button>` 버튼을 `.tabs` 안 맨 끝(`연락처` 버튼 아래)에, `<div class="tab-panel" hidden><p>2026 UI 공모전 입선</p></div>` 내용을 마지막 `tab-panel` 아래에 추가해 보세요. JS는 한 줄도 안 고쳐도 네 번째 탭이 동작해요. (`querySelectorAll`이 알아서 4개를 찾으니까요)

---

## 6. 모달 — 열기, 닫기, 배경 눌러 닫기

> ⏱ [둘째 날 1교시] 강사 설명 총 7분 · 훈련생 실습 총 36분 (합계 43분)

### 개념 이해

⏱ 강사 설명 3분

Figma의 **Open overlay / Close overlay**예요. `style.css`에 이미 이렇게 적혀 있어요.

```css
.modal { display: none; ... }          /* 평소엔 숨김 */
.modal.is-open { display: flex; }      /* is-open 이 붙으면 보임 */
```

그래서 JS는 `is-open` 클래스만 **붙이면 열기, 떼면 닫기**예요.

### ✍️ 따라 치기 — Step 9. 모달 열고 닫기

⏱ 훈련생 실습 20분

먼저 `index.html`. 탭 `</section>` **바로 아래**(아직 `</main>` 안)에 열기 버튼을 칩니다.

```html
    <section class="section">
      <h2>대표 작업</h2>
      <button class="open-modal-btn" type="button">자세히 보기</button>
    </section>
```

이번엔 `</main>` **바로 아래**, `<script>` 줄 **위**에 모달을 칩니다. (모달은 화면 전체를 덮으니 `<main>` 밖에 둬요.)

```html
  <div class="modal">
    <div class="modal-box">
      <h2>모바일 쇼핑 앱 리디자인</h2>
      <p>장바구니까지 가는 단계를 5단계에서 3단계로 줄였어요.</p>
      <button class="close-modal-btn" type="button">닫기</button>
    </div>
  </div>
```

`main.js` 맨 아래에 이어서 칩니다.

```js
const modal = document.querySelector('.modal');
const openModalButton = document.querySelector('.open-modal-btn');
const closeModalButton = document.querySelector('.close-modal-btn');

openModalButton.addEventListener('click', () => {
  modal.classList.add('is-open');
});

closeModalButton.addEventListener('click', () => {
  modal.classList.remove('is-open');
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

**자세히 보기** → 화면이 어두워지고 가운데 흰 상자가 떠요. **닫기** → 사라져요.

### ✍️ 따라 치기 — Step 10. 배경 클릭으로 닫기

⏱ 훈련생 실습 8분

보통 모달은 **어두운 배경**을 눌러도 닫히죠. `main.js` 맨 아래에 이어서 칩니다.

```js
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.classList.remove('is-open');
  }
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`if` 없이 `modal.classList.remove('is-open');`만 쓰면 어떻게 될까요? 힌트: 흰 상자(`.modal-box`)는 `.modal` **안에** 들어 있어요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 어두운 배경 클릭 → 닫힘
- 흰 상자 안(제목, 글자) 클릭 → 안 닫힘
- 예상해 보기 정답: `if`가 없으면 **흰 상자 안을 눌러도 닫혀요.** 안쪽 요소를 클릭해도 그 바깥 요소(`.modal`)의 click 리스너까지 불리기 때문이에요. 그래서 `event.target`(실제로 누른 요소)이 `.modal` **자신**일 때만 닫아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `modal.addEventListener('click', ...)` | 모달 영역(배경 + 그 안 전부)을 누르면 |
| `event.target === modal` | 실제로 누른 게 **배경 자체**인가? (흰 상자 안 글자를 눌렀다면 `target`은 `<p>`나 `<h2>`) |

---

## 7. 다크 모드 토글

> ⏱ [둘째 날 1~2교시] 강사 설명 총 8분 · 훈련생 실습 총 16분 (합계 24분)

### 개념 이해

⏱ 강사 설명 3분

다크 모드는 Figma의 **Variable 모드 전환**(Light ↔ Dark)과 같아요. 색은 CSS에 `body.dark { ... }`로 미리 만들어 두고, JS는 `<body>`에 `dark` 클래스를 **붙였다 뗐다(toggle)** 만 해요.

### ✍️ 따라 치기 — Step 11. 다크 모드 토글

⏱ 훈련생 실습 10분

`index.html`의 `<h1>MINJI PORTFOLIO</h1>` **바로 아래**(아직 `</header>` 안)에 버튼을 칩니다.

```html
    <button class="theme-btn" type="button">🌙 다크 모드</button>
```

`main.js` 맨 아래에 이어서 칩니다.

```js
const themeButton = document.querySelector('.theme-btn');

themeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeButton.textContent = isDark ? '☀️ 라이트 모드' : '🌙 다크 모드';
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

버튼을 누르면 배경이 어두워지고 버튼 글자가 `☀️ 라이트 모드`로. 다시 누르면 원래대로.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `document.body` | `<body>` 요소 (자주 써서 바로 꺼낼 수 있게 되어 있어요) |
| `classList.toggle('dark')` | 없으면 붙이고, 있으면 떼기. 그리고 **지금 붙어 있으면 `true`, 아니면 `false`를 돌려줘요** |
| `isDark ? '☀️ 라이트 모드' : '🌙 다크 모드'` | 다크 모드가 켜졌으면 "라이트로 돌아가기" 버튼으로 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `style.css`의 `body.dark { background: #1d1d1f; ... }`에서 `#1d1d1f`를 `#0b1e3a`(남색)로 고쳐 보세요. JS는 그대로인데 다크 모드 색이 바뀌어요. "모양은 CSS, 전환은 JS"로 나눈 덕분이에요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 111분

### 기본 과제 — 상품 상세 페이지 인터랙션

⏱ 훈련생 실습 70분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고 `exercise.js`의 **TODO**를 순서대로 채우세요. `index.html`을 Live Server로 열어 직접 눌러 보며 확인합니다. (`style.css`는 이미 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

할 일 요약:
1. 다크 모드 버튼 — `body`에 `dark` 토글, 버튼 글자 바꾸기
2. 수량 `−`/`+` 버튼 — 1보다 작아지지 않게
3. 탭 메뉴(상품 정보 / 리뷰 / 배송)
4. 리뷰 입력칸 글자 수 `7/50` 표시 (`input` 이벤트)
5. 리뷰 폼 제출 — `preventDefault`, 빈칸 안내, `<li>`로 리뷰 추가

### 도전 과제 — 이미지 갤러리 모달

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고, `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요! 이번엔 HTML 파일이 따로 있어서 주석을 풀 필요가 없어요.) 썸네일 사진 3장은 `exercises/images/` 폴더에 들어 있어요. `challenge.html`을 다른 곳으로 옮겨서 하려면 `images` 폴더도 같이 옮겨 `challenge.html` 바로 옆에 두세요.
- 썸네일을 누르면 모달이 열리고, 그 썸네일의 큰 이미지와 설명이 보이기
- 닫기 버튼, 어두운 배경 클릭, **키보드 Esc 키** 세 가지로 닫기 (`keydown` 이벤트와 `event.key`)
- 닫는 코드를 `closeModal` 함수 하나로 묶어 보기. 리스너에는 `() => { closeModal(); }`처럼 넘겨도 되고, **함수 이름만** `addEventListener('click', closeModal)`처럼 넘겨도 돼요. 이름 뒤에 `()`를 붙여 `closeModal()`로 넘기면 그 자리에서 **바로 실행**돼 버리니 주의!

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 이벤트 버그 짝 디버깅 (재현 순서 쓰기)

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 짝 디버거 | **재현 순서**를 쓰는 습관 |

1. **맥락 주기**: 일부러 버그를 만들어요(예: 버튼이 두 번 실행).
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
재현: ① [동작] ② [동작]. 기대: [무엇]. 실제: [무엇]. 콘솔 오류: [그대로].
원인 가설 2개와 확인 방법만 줘. 고친 코드는 아직 주지 마.
[코드]
```

3. **검증**: 가설을 중단점·console.log로 **직접 확인**하고 내가 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| 눌러도 아무 반응 없음, 오류도 없음 | 이벤트 이름 오타 (`'clik'`, `'sumbit'`) | 이벤트 이름 철자 확인 |
| `Uncaught SyntaxError: missing ) after argument list` (**다른 출력도 전부 사라짐**) | `addEventListener(...)` 끝을 `});`가 아니라 `};`로 닫음 (괄호 빠짐) | 리스너 끝은 항상 `});` |
| `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` | 선택자 오타, 또는 그 HTML을 아직 안 침 | 선택자·HTML 확인 |
| 폼 제출하면 화면이 깜빡이고 콘솔이 지워짐, 주소에 `?visitor=...` | `event.preventDefault()`를 안 씀 | 리스너 함수를 `(event) =>`로 받고, 맨 위에 `event.preventDefault();` |
| 모달 상자 안을 눌러도 닫힘 | 배경 클릭 리스너에 `event.target === modal` 확인이 없음 | Step 10처럼 `if`로 확인 |
| `hidden`을 붙였는데도 보임 | CSS에서 그 요소에 `display: flex` 같은 값을 줬으면 CSS가 이겨요 | 그런 요소는 `classList`로 보이기/숨기기 (모달처럼) |
| 코드로 입력칸을 비웠는데 미리보기/글자 수가 그대로 | `value`를 코드로 바꾸면 `input` 이벤트가 안 일어남 | 화면 글자도 직접 되돌리기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `요소.addEventListener('이벤트', 함수)`의 세 부분을 Figma 프로토타입에 빗대어 설명할 수 있다
- [ ] `click`, `input`, `submit`이 각각 언제 일어나는지 안다
- [ ] `event.target`으로 실제로 누른 요소를 알 수 있다
- [ ] 폼에서는 `event.preventDefault()`로 새로고침을 막는다
- [ ] 탭 메뉴를 "전부 끄고, 누른 것만 켜기"로 만들 수 있다
- [ ] 모달과 다크 모드를 `classList`로 만들 수 있다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 배운 `addEventListener` 와 `classList` 만으로도 쇼핑몰에서 흔히 보는 UI를 꽤 많이 만들 수 있어요.
다음 시간(JS 인터랙션 ①)에는 오늘 배운 이벤트로 **모바일 메뉴(햄버거 버튼)**, **탭**, **아코디언(자주 묻는 질문)** 을 만들어요. 키보드로도 쓸 수 있게 `aria-expanded` 같은 접근성 표시도 함께 붙입니다.
