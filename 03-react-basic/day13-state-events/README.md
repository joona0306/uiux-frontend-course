# Day 13. state와 이벤트 — 누르면 바뀌는 화면

> 📅 과정 51일차 · [109일 목차](../../README.md)

> Figma 프로토타입에서 버튼에 **On click → Change to** 를 걸면 눌렀을 때 Variant가 바뀌죠?
> React에서는 **이벤트**(누르기)로 **state**(기억하는 값)를 바꾸면, React가 화면을 **알아서 다시 그려요.**
> 오늘은 카운터, 좋아요 버튼, 다크 모드 토글을 만듭니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step3-use-state/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요. 그 Step에서 안 바뀐 파일은 앞 Step 것과 같아요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.

## 오늘의 목표
- [ ] `onClick`으로 버튼에 동작(함수)을 연결할 수 있다.
- [ ] `useState`로 state를 만들고, set 함수로 바꿔 화면을 다시 그리게 할 수 있다.
- [ ] 일반 변수로는 화면이 안 바뀌고 state로는 바뀌는 이유를 설명할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 이벤트 (Event) | 사용자가 한 일. 클릭, 입력 등 (Day 06) |
| 이벤트 핸들러 (Event handler) | 이벤트가 일어나면 실행할 함수. 이름은 보통 `handle` + 무엇 (`handleClick`) |
| `onClick` | "눌렀을 때" 속성. Day 06의 `addEventListener('click', ...)` 를 JSX에서 쓰는 모양 |
| state (스테이트, 상태) | 컴포넌트가 **기억**하고, 바뀌면 **화면을 다시 그리게** 하는 값 |
| `useState` (유즈스테이트) | state를 만드는 React 함수. 이렇게 `use` 로 시작하는 React 함수를 **Hook(훅)** 이라고 불러요 |
| set 함수 | `setCount` 처럼 state를 바꾸는 함수. 부르면 React가 컴포넌트를 다시 그려요 |
| 다시 그리기 (Re-render, 리렌더) | React가 컴포넌트 함수를 **다시 실행**해 새 JSX를 만들고, 바뀐 부분만 화면에 반영하는 일 |
| 배열 구조 분해 | `const [a, b] = 배열;` — 배열의 0번, 1번 값을 이름 붙여 꺼내기 (Day 04) |
| 토글 (Toggle) | 켜짐 ↔ 꺼짐을 번갈아 바꾸기 |
| `!` (논리 부정) | 참/거짓을 **반대로**. `!true` → `false` |
| 삼항 연산자 `? :` | `조건 ? 참일 때 값 : 거짓일 때 값` (Day 02) |

---

## 준비하기

1. VS Code로 `react-basic` 폴더를 엽니다. 어제 개발 서버가 켜져 있으면 `Ctrl + C` 로 끄고, 터미널이 `react-basic` 에 있는지 확인합니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Which linter to use?` → **Oxlint**, `Install with npm and start now?` → **No**)

```bash
npm create vite@latest day13-state -- --template react
cd day13-state
npm install
npm run dev
```

3. 첫 화면 비우기
   - `src/App.jsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.jsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.jsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.jsx 는 아래 4번에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고 강의 자료 `examples/index.css` 를 **통째로 복사해 붙여 넣기**
   - `src/components` 폴더 만들기 (Day 12처럼 `src` 오른쪽 클릭 → **New Folder**)
4. `src/App.jsx` 의 내용을 **전부 지우고** 아래를 칩니다. Step 1에서 만들 `Counter` 를 미리 불러 둬요.

```jsx
import Counter from './components/Counter.jsx';

function App() {
  return (
    <div className="page">
      <h1>Day 13 상태 연습</h1>
      <section className="section">
        <h2>카운터</h2>
        <Counter />
      </section>
    </div>
  );
}

export default App;
```

> 저장하면 아직 `Counter.jsx` 가 없어서 `Failed to resolve import "./components/Counter.jsx"` 오류 창이 떠요. 정상이에요. Step 1에서 파일을 만들면 사라져요.

---

## 1. 이벤트 — 누르면 함수 실행하기

### 개념 이해
Day 06에서는 이렇게 썼어요. (**읽기만 하세요.**)

```js
const button = document.querySelector('.btn');
button.addEventListener('click', handleClick);
```

React에서는 요소를 **찾을 필요 없이**, JSX에 바로 `onClick` 을 씁니다.

```jsx
<button onClick={handleClick}>+1</button>
```

| Day 06 (JS) | React |
|---|---|
| `querySelector` 로 버튼 찾기 | 필요 없음 |
| `addEventListener('click', 함수)` | `onClick={함수}` |
| `'input'`, `'submit'` | `onChange`, `onSubmit` (Day 15) |

### ✍️ 따라 치기 — Step 1. 클릭 이벤트 연결하기
`src/components/Counter.jsx` 파일을 새로 만들고 먼저 함수 부분을 칩니다.

```jsx
function Counter() {
  function handleClick() {
    console.log('버튼을 눌렀어요!');
  }
```

**바로 아래에** return 부분과 export 를 칩니다.

```jsx
  return (
    <div className="counter">
      <p className="counter-number">0</p>
      <button className="btn" type="button" onClick={handleClick}>
        +1
      </button>
    </div>
  );
}

export default Counter;
```

### 🔍 결과 확인
큰 숫자 `0` 과 파란 `+1` 버튼이 보여요. **F12 → Console** 을 열고 버튼을 3번 누르면 `버튼을 눌렀어요!` 가 찍혀요. (같은 문장이 반복되면 콘솔이 왼쪽에 `3` 처럼 **횟수만** 표시하기도 해요.)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `function handleClick() {...}` | 컴포넌트 **안에** 만든 함수 = 이벤트 핸들러 |
| `onClick={handleClick}` | "누르면 `handleClick` 을 실행해 줘" — 함수 **이름만** 넘겨요 |
| `onClick` | `on` + `Click`. 두 번째 단어 첫 글자가 대문자 (HTML의 `onclick` 과 달라요) |

---

## 2. 일반 변수로는 왜 안 될까?

### ✍️ 따라 치기 — Step 2. 일반 변수로 숫자 바꿔 보기
이번 Step은 **일부러 안 되는 코드**예요. `src/components/Counter.jsx` 의 `function Counter() {` 부터 `handleClick` 함수 끝 `}` 까지를 아래로 바꿉니다.

```jsx
function Counter() {
  let count = 0;

  function handleClick() {
    count = count + 1;
    console.log('count:', count);
  }
```

그리고 return 안의 `<p className="counter-number">0</p>` 에서 `0` 을 `{count}` 로 바꿉니다.

```jsx
      <p className="counter-number">{count}</p>
```

### 🤔 예상해 보기
버튼을 3번 누르면 **화면의 숫자**와 **콘솔**에 무엇이 나올까요? 먼저 적어 보세요.

### 🔍 결과 확인
```
count: 1
count: 2
count: 3
```
콘솔의 숫자는 올라가는데 **화면은 계속 `0`** 이에요!

### 💡 왜 화면이 안 바뀔까?
React는 화면을 다시 그릴 **때**를 정해 둬요. 일반 변수 `count` 가 바뀌어도 React는 **그 사실을 몰라요.** 그래서 다시 그리지 않고, 화면은 처음 그린 `0` 그대로예요.

Day 08에서 데이터를 바꾸고 `render()` 를 **안 부르면** 화면이 그대로였던 것과 같아요. React에서 `render()` 역할을 하는 게 바로 **state의 set 함수**예요.

---

## 3. useState — React가 기억하고 다시 그리는 값

### 개념 이해
```jsx
const [count, setCount] = useState(0);
```

| 조각 | 뜻 |
|---|---|
| `useState(0)` | "처음 값이 0인 state를 하나 만들어 줘" |
| `count` | **지금 값.** 읽기만 해요 (`count = 1` 처럼 직접 바꾸지 않아요) |
| `setCount` | 값을 바꾸는 함수. 부르면 → **React가 다시 그려요** |
| `const [ , ]` | `useState` 가 돌려주는 배열 `[지금 값, 바꾸는 함수]` 를 **배열 구조 분해**로 꺼내기 |

버튼을 누르면 이런 순서로 일어나요.

```
① 클릭 → handleClick 실행 → setCount(0 + 1)
② React: "state가 바뀌었네! Counter 를 다시 그리자"
③ Counter 함수를 처음부터 다시 실행 → 이번엔 useState 가 1 을 돌려줌 → count = 1
④ 새 JSX <p>1</p> 를 만들고, 이전 화면과 비교해 바뀐 글자만 실제 화면에 반영
```

Figma로 비유하면 **"Variant 바꾸기"** 예요. 우리는 "지금 Variant(state)는 이거야"라고만 알려 주고, 화면 갈아 끼우기는 React가 해요.

### ✍️ 따라 치기 — Step 3. useState로 카운터 만들기
1. `src/components/Counter.jsx` **맨 위 첫 줄**에 import 를 추가합니다.

```jsx
import { useState } from 'react';
```

2. `let count = 0;` 줄을 아래로 바꿉니다.

```jsx
  const [count, setCount] = useState(0);
```

3. `handleClick` 함수 안의 두 줄(`count = count + 1;`, `console.log(...)`)을 지우고 한 줄로 바꿉니다.

```jsx
  function handleClick() {
    setCount(count + 1);
  }
```

### 🔍 결과 확인
`+1` 을 누를 때마다 화면 숫자가 `1`, `2`, `3` … 으로 올라가요! 🎉

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `import { useState } from 'react';` | react 패키지에서 `useState` 만 골라 가져오기 (Day 07의 이름 있는 import) |
| `setCount(count + 1)` | "다음 값은 `count + 1` 이야. 다시 그려 줘" |

### 💥 일부러 틀려 보기
`onClick={handleClick}` 대신, 함수를 바로 **부르는** 모양으로 써 보세요.

```jsx
      <button className="btn" type="button" onClick={setCount(count + 1)}>
```

저장하면 화면이 하얘지고 콘솔에 빨간 글씨가 나와요.

```
Uncaught Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.
```

`setCount(count + 1)` 처럼 **괄호를 붙이면 그리는 도중에 바로 실행**돼요. 실행 → 다시 그리기 → 또 실행 → 또 다시 그리기… 끝없이 돌아서 React가 "너무 많이 다시 그렸어요(무한 반복)"라며 멈춘 거예요.
→ `onClick` 에는 **함수 이름**(`handleClick`)이나 **화살표 함수**(`() => setCount(count + 1)`)를 넘겨요. 다시 `onClick={handleClick}` 으로 고쳐 두세요.

### 💡 set 함수는 "다음 그림"을 예약해요
아래는 **읽기만 하세요.**
```jsx
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  console.log(count);
}
```
`count` 가 0일 때 누르면 화면은 2가 아니라 **1**, 콘솔은 **0** 이에요. 이번 그림에서 `count` 는 계속 0이라 두 줄 모두 `setCount(0 + 1)` 이 되거든요. state는 **지금 그림의 사진(스냅숏)** 이라고 기억하세요. (한 번에 여러 번 올려야 할 때는 `setCount((c) => c + 1)` 처럼 쓰는 방법이 있어요. 오늘은 몰라도 괜찮아요.)

### ✍️ 따라 치기 — Step 4. 빼기·초기화 버튼 추가하기
`src/components/Counter.jsx` 의 return 안에서 `<button ...>+1</button>` 부분을 아래처럼 `<div className="counter-buttons">` 로 감싸고, 앞뒤로 버튼을 하나씩 추가합니다. 먼저 `-1` 버튼과 원래 `+1` 버튼:

```jsx
      <div className="counter-buttons">
        <button className="btn" type="button" onClick={() => setCount(count - 1)}>
          -1
        </button>
        <button className="btn" type="button" onClick={handleClick}>
          +1
        </button>
```

**바로 아래에** 초기화 버튼과 닫는 `</div>`:

```jsx
        <button className="btn btn-light" type="button" onClick={() => setCount(0)}>
          초기화
        </button>
      </div>
```

### 🔍 결과 확인
`-1`, `+1`, `초기화`(회색) 버튼이 나란히 보여요. `+1` 세 번 → `3`, `-1` 한 번 → `2`, `초기화` → `0`.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `onClick={() => setCount(count - 1)}` | 짧은 동작은 **화살표 함수**로 그 자리에 써요. 누를 때 **비로소** 실행돼요 |
| `setCount(0)` | 계산 없이 값을 바로 넣어도 돼요 |

### 🔧 바꿔보기
- `-1` 버튼의 `count - 1` 을 `count - 10` 으로 바꾸면? 버튼 글자도 `-10` 으로 바꿔 보세요.
- Step 3의 `useState(0)` 에서 `0` 을 `100` 으로 바꾸고 저장 → 새로고침하면 처음 숫자는? (`100`. 단, `초기화` 는 여전히 `0` 으로 만들어요. 왜일까요?)

---

## 4. 좋아요 토글 — 참/거짓 state

### 개념 이해
state에는 숫자뿐 아니라 **참/거짓**도 담을 수 있어요. 좋아요는 "눌렀다/안 눌렀다" 두 가지뿐이니 `true`/`false` 가 딱이에요.

```
liked = false  →  ♡ 좋아요 0  (회색 테두리)
   클릭: setLiked(!liked)
liked = true   →  ♥ 좋아요 1  (빨간 테두리)
```

### ✍️ 따라 치기 — Step 5. 좋아요 토글 만들기
`src/components/LikeButton.jsx` 를 새로 만들고 칩니다.

```jsx
import { useState } from 'react';

function LikeButton() {
  const [liked, setLiked] = useState(false);

  function handleClick() {
    setLiked(!liked);
  }
```

**바로 아래에** return 과 export 를 칩니다.

```jsx
  return (
    <button
      className={liked ? 'like-btn is-liked' : 'like-btn'}
      type="button"
      onClick={handleClick}
    >
      {liked ? '♥' : '♡'} 좋아요 {liked ? 1 : 0}
    </button>
  );
}

export default LikeButton;
```

`src/App.jsx` 맨 위 `import Counter ...` **아래에** 한 줄, 그리고 카운터 `</section>` **아래에** 섹션 하나를 추가합니다.

```jsx
import LikeButton from './components/LikeButton.jsx';
```

```jsx
      <section className="section">
        <h2>좋아요</h2>
        <LikeButton />
      </section>
```

### 🤔 예상해 보기
좋아요 버튼을 **두 번** 누르면 어떤 모양일까요? 먼저 적고 눌러 보세요.

### 🔍 결과 확인
처음 `♡ 좋아요 0` → 한 번 누르면 빨간 테두리 `♥ 좋아요 1` → 또 누르면 다시 `♡ 좋아요 0`.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `useState(false)` | 처음엔 안 누른 상태 |
| `setLiked(!liked)` | 지금과 **반대로**. false → true → false … |
| `liked ? 'like-btn is-liked' : 'like-btn'` | 삼항 연산자로 클래스 이름 **고르기** |
| `{liked ? '♥' : '♡'}` | 글자도 state에 따라 고르기 |

### 💡 왜 이렇게 쓸까?
Day 06에서는 `classList.toggle('is-liked')` 로 **클래스를 직접** 바꿨어요. React에서는 "liked가 참이면 클래스는 이것"이라고 **규칙만** 쓰고, liked만 바꿔요. 클래스·하트·숫자 세 곳이 **항상 같은 state를 보고** 있어서 서로 어긋날 일이 없어요.

### 🔧 바꿔보기
- Step 5의 `useState(false)` 에서 `false` 를 `true` 로 바꾸고 저장 → F5 하면 처음 모양은? (→ 빨간 `♥ 좋아요 1` 에서 시작) 확인했으면 `false` 로 돌려 두세요.
- Step 5의 `{liked ? 1 : 0}` 을 `{liked ? 101 : 100}` 으로 바꿔 보세요. "원래 100명이 눌렀고 나도 누르면 101" 같은 화면이 돼요.

---

## 5. 컴포넌트마다 따로 가지는 state

### ✍️ 따라 치기 — Step 6. 좋아요 버튼 여러 개 놓기
`src/App.jsx` 의 `<LikeButton />` 아래에 두 줄을 더 추가합니다.

```jsx
        <LikeButton />
        <LikeButton />     {/* ← 새로 추가 */}
        <LikeButton />     {/* ← 새로 추가 */}
```

### 🤔 예상해 보기
**두 번째** 버튼만 누르면, 첫 번째와 세 번째 버튼은 어떻게 될까요?

### 🔍 결과 확인
두 번째만 `♥ 좋아요 1` 이 되고, 나머지는 `♡ 좋아요 0` 그대로예요.

### 💡 왜 그럴까?
Figma에서 인스턴스 하나의 Variant를 바꿔도 다른 인스턴스는 그대로죠? `<LikeButton />` 도 쓸 때마다 **자기만의 `liked` state** 를 따로 가져요. 함수(설계도)는 하나지만, 기억은 인스턴스마다 따로예요.

### 🔧 바꿔보기
- `<LikeButton />` 을 한 줄 더 추가해 4개로 만들어 보세요. 새 버튼도 처음엔 `♡ 좋아요 0` 이고, 다른 버튼과 따로 움직여요.
- 카운터도 `<Counter />` 를 하나 더 놓아 보세요. (카운터 `<section>` 안, `<Counter />` 아래) 한쪽만 올려도 다른 쪽은 그대로죠? 확인했으면 두 바꿔보기에서 추가한 줄(LikeButton 1줄, Counter 1줄)은 지워 두세요.

---

## 6. 다크 모드 토글 — 화면 전체를 바꾸는 state

### ✍️ 따라 치기 — Step 7. 다크 모드 토글 만들기
`src/App.jsx` 를 고칩니다. 먼저 **맨 위 첫 줄**에 import 를 추가해요.

```jsx
import { useState } from 'react';
```

`function App() {` **바로 아래에** state 를 만듭니다.

```jsx
function App() {
  const [isDark, setIsDark] = useState(false);   // ← 새로 추가
```

return 안의 `<div className="page">` 와 `<h1>...</h1>` 두 줄을 아래로 바꿉니다. (`<h1>` 을 `<header>` 로 감싸고 버튼을 추가해요.)

```jsx
    <div className={isDark ? 'page dark' : 'page'}>
      <header className="page-header">
        <h1>Day 13 상태 연습</h1>
        <button className="theme-btn" type="button" onClick={() => setIsDark(!isDark)}>
          {isDark ? '☀️ 라이트 모드' : '🌙 다크 모드'}
        </button>
      </header>
```

### 🔍 결과 확인
오른쪽 위 `🌙 다크 모드` 를 누르면 배경이 검게, 글자가 밝게 바뀌고 버튼이 `☀️ 라이트 모드` 가 돼요. 다시 누르면 원래대로. 카운터 숫자와 좋아요 상태는 **그대로 유지**돼요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `className={isDark ? 'page dark' : 'page'}` | `.page.dark` CSS가 적용되면 어두운 색 (`examples/index.css` 참고) |
| `onClick={() => setIsDark(!isDark)}` | 좋아요와 같은 토글 |

### 💡 왜 카운터 숫자는 안 사라질까?
App이 다시 그려지면 그 안의 Counter, LikeButton도 다시 그려지지만, React는 **같은 자리의 같은 컴포넌트는 state를 기억**해 둬요. 그래서 다크 모드를 바꿔도 숫자와 하트는 그대로예요.

### 🔧 바꿔보기
- Step 7의 `useState(false)` 를 `useState(true)` 로 바꾸면 처음 화면은? (어두운 화면에서 시작)
- 다크 모드 버튼 글자를 `{isDark ? '밝게' : '어둡게'}` 로 바꿔 보세요.

---

## 실습 과제

### 기본 과제 — 장바구니 수량 선택기 + 공지 접기
강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
`src/components/QuantityPicker.jsx` 와 `src/App.jsx` 의 **TODO** 를 번호 순서대로 채우세요.

할 일 요약:
1. `QuantityPicker.jsx`: `useState` import 하기
2. `QuantityPicker.jsx`: `quantity` state 만들기 (처음 값 1) + 화면의 `1` 을 `{quantity}` 로
3. `+` 버튼: 10보다 작을 때만 1 늘리기 (`if`)
4. `-` 버튼: 1보다 클 때만 1 줄이기
5. 합계 `합계 78,000원` 보여 주기 (`(price * quantity).toLocaleString()`)
6. `App.jsx`: `isOpen` state로 공지 열기/닫기 (버튼 글자와 `className` 바꾸기)

### 도전 과제 — 포트폴리오 탭 메뉴
`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- Day 06에서 JS로 만든 탭 메뉴를 React로
- Day 06과 같은 화면·클래스(`.tabs`, `.tab-btn`, `.tab-panel`)·문구, 처음 고른 탭은 `작업`
- 이번 state는 **문자열**(`'작업'`, `'소개'`, `'연락처'`), Day 06의 `hidden` 대신 고른 내용만 그리기

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 콘솔 값은 바뀌는데 화면은 그대로 | 일반 변수(`let`)를 바꿈 | `useState` 로 만들고 set 함수로 바꾸기 |
| 화면이 하얗고 콘솔: `Uncaught Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.` | `onClick={setCount(count + 1)}` 처럼 괄호를 붙여 바로 실행 | `onClick={handleClick}` 또는 `onClick={() => setCount(count + 1)}` |
| 화면이 하얗고 콘솔: `Uncaught ReferenceError: useState is not defined` | `useState` import 를 빠뜨림 | 파일 맨 위 `import { useState } from 'react';` |
| 버튼을 눌러도 아무 일 없음, 오류도 없음 | `onclick` (소문자 c) 으로 씀, 또는 핸들러 안에서 set 함수를 안 부름 | `onClick` 으로, set 함수 부르기 |
| `Uncaught TypeError: Assignment to constant variable.` | `count = count + 1` 처럼 state를 직접 바꿈 | `setCount(count + 1)` |
| 저장할 때마다 이상하게 숫자가 0으로 돌아감 | 저장하면 React가 컴포넌트를 새로 불러오면서 state가 처음 값으로 돌아갈 수 있어요 | 정상이에요. 다시 눌러 확인하세요 |

## 오늘의 체크리스트
- [ ] `onClick={handleClick}` 과 `onClick={handleClick()}` 의 차이를 말할 수 있다
- [ ] `const [값, set값] = useState(처음값);` 을 쓸 수 있다
- [ ] 일반 변수로는 화면이 안 바뀌는 이유를 Day 08의 `render()` 와 비교해 설명할 수 있다
- [ ] 참/거짓 state와 `!` 로 토글을 만들 수 있다
- [ ] 같은 컴포넌트를 여러 개 쓰면 state가 각자 따로라는 걸 안다

---

## 오늘 작업 커밋하기

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day13-state` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `day13-state/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 커밋 메시지는 Day 11에서 정한 약속대로 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 새 터미널은 VS Code로 연 폴더인 `react-basic` 에서 열려요. **먼저 프로젝트 폴더로 들어갑니다.**

```bash
cd day13-state
git init
git add .
git commit -m "feat: useState로 카운터·좋아요·다크 모드"
```

- 줄 앞에 `day13-state` 가 보이는 상태에서 `git init` 을 쳐야 해요. 실수로 `react-basic` 에서 `git init` 했다면 Day 09 "자주 나는 오류" 표에서 **엉뚱한 폴더에서 `git init` 했을 때**(그 폴더의 숨긴 `.git` 폴더 하나만 지우기) 해결법을 강사와 함께 따라 하세요.
- `git add .` 할 때 `warning: in the working copy of '...', LF will be replaced by CRLF` 같은 경고가 여러 줄 나올 수 있어요. Windows의 줄바꿈 방식 안내일 뿐이라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — Day 10에서 한 것처럼 GitHub에서 **New repository** → 이름 `day13-state` → **Add a README file(README 추가) 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/day13-state.git
git branch -M main
git push -u origin main
```

- `git branch -M main` 은 "지금 브랜치 이름을 **main 으로 확실히 맞추기**"예요. 이미 main 이면 아무 일도 안 해요. (GitHub 안내 화면에도 나오는 줄이에요.)

GitHub 저장소 페이지를 새로고침해서 `src`, `package.json` 등이 보이고 **`node_modules` 는 없으면** 성공!

> 오늘 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push` 세 줄이면 돼요.

## 다음 시간 예고
오늘은 화면에 컴포넌트를 하나하나 손으로 썼어요(`<LikeButton />` 세 줄). 상품이 100개면 100줄을 써야 할까요?
다음 시간에는 **배열과 `map`** 으로 목록을 한 번에 그리고, 조건에 따라 보이거나 숨기는 **조건부 렌더링**을 배워 `products.json` 의 상품 카드 목록을 만듭니다.
