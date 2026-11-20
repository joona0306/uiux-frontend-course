# Day 12. 컴포넌트와 props — 화면을 부품으로 나누기

> 📅 과정 99~100일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 90분 · 훈련생 실습 총 310분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 버튼을 **컴포넌트**로 만들어 두고, **인스턴스**를 여러 개 놓은 다음 글자만 바꿔 쓰죠?
> React도 똑같아요. 화면 조각을 **컴포넌트**로 만들고, 바꿀 내용은 **props** 로 넘겨요.
> 오늘은 `Button`, `Card` 컴포넌트를 만들어 조립하고, 각 컴포넌트가 **어떤 props를 받는지 타입으로 적는 법**도 배워요. Figma 컴포넌트 속성 패널에 "이 칸은 글자, 이 칸은 primary/secondary 중 하나"라고 정해 두는 것과 같아요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step3-props/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.
> 📖 처음 보는 TypeScript 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 화면 조각을 컴포넌트 함수로 만들고, 별도 파일로 나눠 `import`/`export` 할 수 있다.
- [ ] props로 컴포넌트에 값을 넘기고, `type 이름Props = { ... }` 로 props의 모양(타입)을 적을 수 있다.
- [ ] `children`으로 컴포넌트 안쪽 내용을 받아 `Card`처럼 감싸는 컴포넌트를 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 컴포넌트 (Component) | 화면 조각을 돌려주는 **함수**. 이름은 **대문자**로 시작. Figma의 메인 컴포넌트 |
| 렌더링 (Rendering) | 컴포넌트 함수를 실행해 화면에 그리는 일 |
| `<Button />` | 컴포넌트를 **사용**하는 모양. Figma에서 인스턴스를 하나 놓는 것 |
| props (프롭스, properties의 줄임) | 부모가 자식 컴포넌트에 넘겨주는 값들. Figma 인스턴스의 **속성 패널** |
| 부모 / 자식 컴포넌트 | `App` 안에서 `<Button />` 을 쓰면 App 이 부모, Button 이 자식 |
| 구조 분해 (Destructuring) | `{ name }` 처럼 객체에서 필요한 값만 꺼내는 문법 (Day 04) |
| 기본값 (Default value) | `variant = 'primary'` 처럼, 값을 안 넘겼을 때 대신 쓰는 값 |
| `children` (칠드런) | `<Card>` 와 `</Card>` **사이에** 넣은 내용. 이름이 정해진 특별한 prop |
| `import` / `export default` | 다른 파일의 값을 가져오기 / 이 파일의 대표 값으로 내보내기 (Day 07) |
| 경로 `./` | "지금 이 파일이 있는 폴더에서부터" |
| `toLocaleString()` | 숫자를 `9,900` 처럼 쉼표 찍힌 글자로 바꿔 주는 함수 (실습 과제에서 써요) |
| `type 이름 = { ... }` (타입 별칭) | 객체의 **모양에 이름 붙이기**. `type GreetingProps = { name: string };` = "Greeting 은 글자 name 을 받아요"라는 props 설명서 |
| `이름Props` | props 타입 이름 짓는 관례. 컴포넌트 이름 + `Props` (`ButtonProps`, `CardProps`) |
| `?` (선택 props) | `variant?:` 처럼 이름 뒤에 붙이면 "**안 넘겨도 되는** 값". 안 넘기면 `undefined` |
| 유니언 (Union) `A \| B` | "A **또는** B". `'primary' \| 'secondary'` = 이 두 글자 중 하나만 받아요. Figma Variant 속성의 값 목록과 같아요 |
| `ReactNode` (리액트 노드) | JSX 에 넣을 수 있는 모든 것(글자, 태그, 컴포넌트). `children` 의 타입 |
| `import type` | 값이 아니라 **타입만** 가져오기. 실행 코드에는 남지 않아요 |
| `interface 이름 { ... }` (인터페이스) | `type` 과 거의 같은 일을 하는 다른 표기. 실무 코드에서 아주 많이 보여요 (Step 5) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 9분 (합계 14분)

Day 11의 `react-basic` 폴더에서 오늘 프로젝트를 새로 만듭니다.

1. VS Code로 `react-basic` 폴더를 엽니다. (**File → Open Folder…**)
2. 혹시 어제 개발 서버가 켜져 있으면 그 터미널에서 `Ctrl + C` 로 끕니다.
3. 터미널이 `react-basic` 폴더에 있는지 확인하고(아니면 `cd ..` 로 올라오기), 아래를 칩니다.

```bash
npm create vite@latest day12-components -- --template react-ts
```

`--template react-ts` 는 Day 11에서 고른 **React → TypeScript** 와 같은 뜻이에요. `Which linter to use?` → **Oxlint**, `Install with npm and start now?` → **No** 를 고릅니다. 그다음 한 줄씩:

```bash
cd day12-components
npm install
npm run dev
```

4. Day 11 Step 4처럼 **첫 화면을 비웁니다.**
   - `src/App.tsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.tsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.tsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.tsx 는 Step 1에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고, 강의 자료 `examples/index.css` 의 내용을 **통째로 복사해 붙여 넣기** (오늘 주제는 CSS가 아니라서 미리 준비했어요)

```
react-basic/
├─ day11-profile/
└─ day12-components/     ← 오늘 프로젝트
   └─ src/
      ├─ components/     ← Step 2에서 만들 폴더 (컴포넌트 파일 모음)
      ├─ App.tsx
      ├─ index.css
      └─ main.tsx
```
(`tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts` 는 Day 11에서 본 그대로예요. 고치지 않아요.)

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 컴포넌트 — 화면 부품 만들기

> ⏱ [첫날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 29분 (합계 41분)

### 개념 이해

⏱ 강사 설명 7분

Figma와 React를 나란히 놓고 보면 이렇습니다.

| Figma | React | 예 |
|---|---|---|
| 메인 컴포넌트 | 컴포넌트 **함수** | `function Button() { ... }` |
| 인스턴스 | 컴포넌트 **사용** | `<Button />` |
| 인스턴스 속성 패널 (텍스트, Variant) | **props** | `<Button label="저장" variant="secondary" />` |
| 메인을 고치면 모든 인스턴스가 바뀜 | 함수를 고치면 모든 `<Button />` 이 바뀜 | |
| 프레임 안에 레이어 넣기 | **children** | `<Card> 안쪽 내용 </Card>` |

Day 11의 `App` 도 사실 컴포넌트였어요. 오늘은 컴포넌트를 **여러 개** 만들어 조립합니다.

### ✍️ 따라 치기 — Step 1. 첫 컴포넌트 만들기

⏱ 훈련생 실습 17분

`src/App.tsx` 의 내용을 **전부 지우고** 먼저 `Greeting` 컴포넌트를 칩니다.

```tsx
function Greeting() {
  return <p className="greeting">안녕하세요! 반가워요.</p>;
}
```

**바로 아래에** `App` 을 칩니다. `<Greeting />` 을 세 번 써요.

```tsx
function App() {
  return (
    <div className="page">
      <h1>Day 12 컴포넌트</h1>
      <Greeting />
      <Greeting />
      <Greeting />
    </div>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`Day 12 컴포넌트` 제목 아래에 `안녕하세요! 반가워요.` 가 **세 줄** 보여요. 함수는 한 번 만들었는데 화면엔 세 번! 이게 인스턴스예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `function Greeting() { return ...; }` | 컴포넌트 = JSX를 돌려주는 함수 |
| `<Greeting />` | 컴포넌트 **사용**. 함수 이름을 태그처럼 쓰고, 안쪽 내용이 없으면 `/>` 로 닫아요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `Greeting` 함수 안의 `안녕하세요! 반가워요.` 를 `좋은 아침이에요!` 로 바꿔 보세요. 화면의 **세 줄이 한꺼번에** 바뀌죠? 메인 컴포넌트를 고친 것과 같아요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

`App` 안의 `<Greeting />` 하나를 `<greeting />` (소문자)으로 바꾸고 저장한 뒤 **F12 → Console** 을 보세요.

```
The tag <greeting> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.
```

화면에는 두 줄만 보여요. React는 **소문자 태그는 HTML 태그**(`<p>`, `<div>`)로, **대문자는 컴포넌트**로 알아들어요. `<greeting>` 이라는 HTML 태그는 없으니 "컴포넌트라면 대문자로 시작하세요"라고 알려 주는 거예요. 다시 `<Greeting />` 으로 고쳐 두세요.

---

## 2. 파일 나누기 — import와 export

> ⏱ [첫날 2교시] 강사 설명 총 9분 · 훈련생 실습 총 19분 (합계 28분)

### 개념 이해

⏱ 강사 설명 3분

컴포넌트가 많아지면 `App.tsx` 하나가 너무 길어져요. Figma에서 페이지를 나누듯, **컴포넌트 하나 = 파일 하나**로 나눠요. 파일 이름은 컴포넌트 이름과 똑같이(`Greeting.tsx`) 짓습니다. JSX가 들어 있으니 확장자는 Day 11에서 배운 대로 **`.tsx`** 예요.

```
src/components/Greeting.tsx  ──export default Greeting──>  (내보내기)
src/App.tsx                  <──import Greeting from──    (가져오기)
```

### ✍️ 따라 치기 — Step 2. 컴포넌트를 파일로 나누기

⏱ 훈련생 실습 10분

1. VS Code 탐색기에서 `src` 폴더를 오른쪽 클릭 → **New Folder** → `components`
2. `components` 폴더를 오른쪽 클릭 → **New File** → `Greeting.tsx`
3. `src/components/Greeting.tsx` 에 칩니다.

```tsx
function Greeting() {
  return <p className="greeting">안녕하세요! 반가워요.</p>;
}

export default Greeting;
```

4. `src/App.tsx` 에서 `function Greeting() { ... }` 세 줄을 **지우고**, 파일 **맨 위 첫 줄**에 아래 한 줄을 칩니다.

```tsx
import Greeting from './components/Greeting.tsx';
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면은 Step 1과 **똑같아요.** 세 줄이 그대로 보이면 성공. 코드가 어디 있는지만 바뀌었어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `export default Greeting;` | "이 파일의 **대표**는 Greeting 이에요" 하고 내보내기 |
| `import Greeting from '...'` | 그 파일의 대표 값을 `Greeting` 이라는 이름으로 가져오기 |
| `'./components/Greeting.tsx'` | `./` = App.tsx 가 있는 `src` 폴더에서 출발 → `components` 폴더 → `Greeting.tsx`. 확장자 `.tsx` 까지 써요 (Vite가 만든 `main.tsx` 도 `'./App.tsx'` 처럼 써요) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 6분

`Greeting.tsx` 의 `export default Greeting;` 줄을 지우고 저장하세요.

1. **저장 직후**: 화면은 **그대로** 보여요. 하지만 콘솔에는 빨간 글씨가 생겨요. 새 파일을 끼워 넣다가 실패해서, 브라우저가 **예전 화면을 그대로 두고 있는** 거예요.
   ```
   [vite] Failed to reload /src/components/Greeting.tsx. This could be due to syntax errors or importing non-existent modules. (see errors above)
   ```
2. **F5(새로고침)** 를 누르면: 화면이 **하얗게** 되고 콘솔에 이렇게 나와요. (`?t=` 뒤 숫자는 매번 달라요)
   ```
   Uncaught SyntaxError: The requested module '/src/components/Greeting.tsx?t=1794608505747' does not provide an export named 'default'
   ```

"Greeting.tsx 파일이 대표(default)로 내보낸 게 없어요"라는 뜻이에요. 가져올 게 없으니 **App 전체가 실행되지 못해** 화면이 통째로 비어요.
다시 `export default Greeting;` 을 써서 저장하고, **F5 를 한 번 더** 누르세요. (하얀 화면 상태에서는 고쳐도 저절로 돌아오지 않아요.)

> 💡 "저장했는데 화면이 그대로네?" 싶을 때는 **콘솔부터** 보세요. 화면이 예전 모습일 뿐, 이미 오류가 났을 수 있어요.

> 💡 반대로 `App.tsx` 의 `import` 줄을 빼먹으면 `Uncaught ReferenceError: Greeting is not defined` ("Greeting 이란 이름은 없어요")가 나요. **쓰는 파일마다 import** 가 필요해요.
> 이런 실수는 `npm run build`(Day 11)도 잡아 줘요. export 가 없으면 `error TS1192: Module '"…/src/components/Greeting"' has no default export.`, import 를 빼먹으면 `error TS2304: Cannot find name 'Greeting'.` 이 나와요. (`…` 자리에는 내 컴퓨터의 폴더 경로가 길게 나와요.)

---

## 3. props — 인스턴스마다 다른 내용 넣기

> ⏱ [첫날 2~3교시] 강사 설명 총 13분 · 훈련생 실습 총 31분 (합계 44분)

### 개념 이해

⏱ 강사 설명 4분

세 줄이 모두 똑같으면 쓸모가 적죠. Figma 인스턴스에서 **텍스트 속성**만 바꾸듯, 컴포넌트를 쓸 때 **속성(props)** 을 넘겨 내용을 바꿔요.

```
App (부모)                                Greeting (자식)
<Greeting name="민지" />   ──props──>    function Greeting({ name }: GreetingProps)
                          { name: '민지' }      → 안녕하세요, 민지님!
```

넘긴 속성들은 **객체 하나**(`{ name: '민지' }`)로 묶여 자식 함수의 첫 번째 매개변수로 들어가요. 그걸 Day 04에서 배운 **구조 분해** `{ name }` 로 꺼내 씁니다.

TypeScript에서는 여기에 하나를 더해요. **"이 컴포넌트는 어떤 props를 받는지"** 를 `type` 으로 적어 두는 거예요. Figma 컴포넌트 속성 패널에 "name 칸은 Text 속성"이라고 정해 두는 것과 같아요. 이 설명서가 있으면 잘못 쓴 곳을 `npm run build` 가 찾아 줘요.

### ✍️ 따라 치기 — Step 3. props로 내용 바꾸기

⏱ 훈련생 실습 13분

`src/components/Greeting.tsx` 의 함수 부분을 아래처럼 고칩니다. 함수 **위에** props 설명서 `GreetingProps` 를 먼저 쓰고, 함수 괄호 안에서 그 이름을 붙여요. (`export default Greeting;` 은 그대로)

```tsx
type GreetingProps = {
  name: string;
};

function Greeting({ name }: GreetingProps) {
  return <p className="greeting">안녕하세요, {name}님! 반가워요.</p>;
}
```

`src/App.tsx` 의 `<Greeting />` 세 줄을 아래처럼 고칩니다.

```tsx
      <Greeting name="민지" />
      <Greeting name="지수" />
      <Greeting name="현우" />
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
안녕하세요, 민지님! 반가워요.
안녕하세요, 지수님! 반가워요.
안녕하세요, 현우님! 반가워요.
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `name="민지"` | HTML 속성 쓰듯 props 넘기기. **문자열**은 따옴표 `"..."` |
| `type GreetingProps = { ... };` | props의 **모양에 이름 붙이기**. 끝에 `;` 를 붙여요 |
| `name: string;` | "name 칸에는 글자(string)가 와요". Day 11의 `: string` 과 같은 표기. 칸이 여러 개면 한 줄에 하나씩 `;` 로 끝내요 |
| `function Greeting({ name }: GreetingProps)` | 넘어온 props 객체에서 `name` 만 꺼내고, 그 객체의 모양은 `GreetingProps` 라고 알려 주기 |
| `{name}` | 꺼낸 값을 JSX 안에 넣기 (Day 11의 중괄호) |

> 💡 `: GreetingProps` 를 빼고 `function Greeting({ name })` 로만 쓰면 화면은 똑같이 나와요. 하지만 `npm run build` 를 하면 `error TS7031: Binding element 'name' implicitly has an 'any' type.` ("name 이 무슨 타입인지 몰라서 아무거나(any)로 됐어요")가 나와요. 우리 프로젝트는 **엄격 검사(strict)** 가 켜져 있어서(TypeScript 7 기본값이라 `tsconfig.app.json` 에 `strict` 글자는 없어요), props에는 꼭 타입을 붙여야 해요.

> 💡 **문자열이 아닌 값**(숫자, 변수, 참/거짓)은 따옴표 대신 **중괄호**로 넘겨요. 예: `price={9900}`, `name={myName}`. `price="9900"` 이라고 쓰면 Day 01에서 본 것처럼 **글자** `'9900'` 이 넘어가요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`App.tsx` 에서 `<Greeting name="현우" />` 아래에 `<Greeting />` (name 없이) 한 줄을 쳐 보세요. 저장하기 전에, 화면에 뭐가 나올지 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

`안녕하세요, 님! 반가워요.` — name 을 안 넘기면 `name` 은 `undefined` 이고, React는 `undefined` 를 **아무것도 안 그려요.** 브라우저 화면에는 오류 없이 이상한 문장이 나오죠. `npm run dev` 는 타입을 검사하지 않고 실행만 하기 때문이에요.
</details>

### 💥 일부러 틀려 보기 — 타입 오류

⏱ 훈련생 실습 8분

위의 `<Greeting />` 줄을 **그대로 둔 채**, 개발 서버 터미널은 두고 **새 터미널**(`+`)을 열어 빌드해 보세요. (새 터미널은 `react-basic` 에서 열리니 먼저 `cd day12-components`)

```bash
npm run build
```

```
src/App.tsx:10:8 - error TS2741: Property 'name' is missing in type '{}' but required in type 'GreetingProps'.

10       <Greeting />
          ~~~~~~~~

  src/components/Greeting.tsx:2:3 - 'name' is declared here.
    2   name: string;
        ~~~~


Found 1 error in src/App.tsx:10
```

Day 11에서 배운 순서대로 읽어 봐요.
- `src/App.tsx:10:8` → App.tsx 의 **10번째 줄 8번째 칸**. 물결 `~~~~` 이 `Greeting` 아래에 있어요. (줄 번호는 내가 친 빈 줄 개수에 따라 조금 다를 수 있어요)
- `TS2741` → 오류 번호. "**꼭 필요한 props가 빠졌어요**" 오류예요.
- `Property 'name' is missing in type '{}' but required in type 'GreetingProps'` → "넘긴 props(`{}`, 아무것도 없음)에 `name` 이 없는데, `GreetingProps` 에서는 꼭 필요하다고 했어요"
- 아래 `'name' is declared here.` → "그 규칙은 Greeting.tsx 2번째 줄에 적혀 있어요"라고 **설명서 위치**까지 알려 줘요.

화면에서는 그냥 넘어갔던 실수를, 빌드가 **올리기 전에** 잡아 준 거예요. 확인했으면 `<Greeting />` 줄을 지우고 `npm run build` 를 다시 쳐 보세요. 오류 없이 마지막에 `✓ built in ...` 이 나오면 성공이에요. (VS Code 편집기에서도 그 줄에 빨간 밑줄로 보일 수 있어요.)

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `<Greeting name="현우" />` 의 `"현우"` 를 여러분 이름으로 바꿔 보세요.
- `Greeting.tsx` 의 `반가워요.` 를 `오늘도 화이팅!` 으로 바꾸면 몇 줄이 바뀔까요? (세 줄 전부)

---

## 4. Button 컴포넌트 — 선택 props와 유니언 타입

> ⏱ [첫날 3~4교시] 강사 설명 총 14분 · 훈련생 실습 총 40분 (합계 54분)

### 개념 이해

⏱ 강사 설명 7분

F04에서 Figma 버튼 컴포넌트에 **`variant` 속성**(primary / secondary)을 만들었죠. React에서는 `variant` 라는 prop으로 받아 **클래스 이름**을 바꿔요. 아무것도 안 넘기면 `primary` 가 되게 **기본값**도 정해 둡니다.

| Figma (F04) | React 타입 | 넘기는 props | 붙는 클래스 |
|---|---|---|---|
| Text 속성 `label` | `label: string;` | `label="저장하기"` | (버튼 글자) |
| Variant 속성 `variant` = primary | `variant?: 'primary' \| 'secondary';` | (안 넘김 → 기본값) | `btn btn-primary` |
| Variant 속성 `variant` = secondary | 〃 | `variant="secondary"` | `btn btn-secondary` |

Figma에서 Variant 드롭다운에 **정해 둔 값만** 고를 수 있듯, `'primary' | 'secondary'` 는 "이 두 글자 중 하나만 받아요"라는 타입이에요. 이걸 **유니언**이라고 불러요.

### ✍️ 따라 치기 — Step 4. Button 컴포넌트 만들기

⏱ 훈련생 실습 20분

`src/components/Button.tsx` 파일을 새로 만들고 칩니다. 먼저 props 설명서부터.

```tsx
type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary';
};
```

**바로 아래에** 컴포넌트를 칩니다.

```tsx
function Button({ label, variant = 'primary' }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} type="button">
      {label}
    </button>
  );
}

export default Button;
```

`src/App.tsx` 맨 위, `import Greeting ...` **바로 아래에** 한 줄 추가합니다.

```tsx
import Greeting from './components/Greeting.tsx';
import Button from './components/Button.tsx';   // ← 새로 추가
```

`src/App.tsx` 의 `<Greeting name="현우" />` **바로 아래에** 빈 줄 하나를 두고 두 줄을 추가합니다.

```tsx
      <Greeting name="현우" />

      <Button label="저장하기" />                      {/* ← 새로 추가 */}
      <Button label="취소" variant="secondary" />      {/* ← 새로 추가 */}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

저장하기 전에, `<Button label="저장하기" />` 의 `<button>` 에는 클래스가 정확히 무엇이 붙을지 적어 보세요. (힌트: variant 를 안 넘겼어요)
<details>
<summary>정답 보기</summary>

`btn btn-primary` — variant 를 안 넘겨서 기본값 `'primary'` 가 들어가요. F12 → **Elements** 탭에서 버튼을 찾아 직접 확인해 보세요.
</details>

### 🔍 결과 확인

⏱ 훈련생 실습 3분

인사말 아래에 **검은 바탕 흰 글자 `저장하기`** 버튼과 **흰 바탕 검은 글자 `취소`** 버튼이 나란히 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `variant?:` | `?` = **선택 props**. 안 넘겨도 돼요. `label` 에는 `?` 가 없으니 꼭 넘겨야 해요 |
| `'primary' \| 'secondary'` | **유니언** — `\|` 는 "또는". 이 두 글자 말고 다른 글자는 못 받아요 |
| `{ label, variant = 'primary' }: ButtonProps` | `variant` 를 안 넘기면(= `undefined`) 대신 `'primary'` 를 써요 (기본값) |
| ``className={`btn btn-${variant}`}`` | 템플릿 리터럴로 클래스 이름 만들기 → `'btn btn-secondary'` |
| `type="button"` | HTML 그대로. 폼 안에 있어도 제출 버튼이 되지 않게 (Day 15에서 중요해져요) |

### 💥 일부러 틀려 보기 — 정해 두지 않은 variant

⏱ 훈련생 실습 9분

`<Button label="취소" variant="secondary" />` **바로 아래에** 한 줄을 추가하고 저장하세요.

```tsx
      <Button label="삭제" variant="danger" />
```

브라우저에는 **빨간 `삭제` 버튼**이 잘 보여요. (`examples/index.css` 에 `.btn-danger` 가 준비돼 있거든요.) 그런데 새 터미널에서 `npm run build` 를 치면:

```
src/App.tsx:14:26 - error TS2322: Type '"danger"' is not assignable to type '"primary" | "secondary" | undefined'.

14       <Button label="삭제" variant="danger" />
                            ~~~~~~~

  src/components/Button.tsx:3:3 - The expected type comes from property 'variant' which is declared here on type 'IntrinsicAttributes & ButtonProps'
    3   variant?: 'primary' | 'secondary';
        ~~~~~~~


Found 1 error in src/App.tsx:14
```

- `TS2322` → "**타입이 안 맞아요**". 가장 자주 보는 오류 번호예요.
- `Type '"danger"' is not assignable to type '"primary" | "secondary" | undefined'` → "`'danger'` 는 `'primary'`, `'secondary'`, `undefined`(안 넘김) 중 어디에도 **넣을 수 없어요**"
- 아래 줄은 "그 규칙은 Button.tsx 3번째 줄 `variant` 에서 왔어요"라는 뜻이에요. (`IntrinsicAttributes` 는 React가 덧붙이는 이름이라 지금은 넘어가도 돼요.)

Figma에서 Variant 목록에 없는 값을 고를 수 없는 것과 같아요. 정말 danger 가 필요하면 **설명서에 값을 추가**하면 돼요. `Button.tsx` 3번째 줄을 `variant?: 'primary' | 'secondary' | 'danger';` 로 고치고 다시 `npm run build` → 오류가 사라져요.
확인했으면 App.tsx 의 `삭제` 버튼 줄을 지우고, `| 'danger'` 도 지워 처음 모양으로 돌려 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `Button.tsx` 의 `variant = 'primary'` 를 `variant = 'secondary'` 로 바꾸면 `저장하기` 버튼은 어떻게 될까요? 확인했으면 `'primary'` 로 돌려 두세요.
- `ButtonProps` 의 `variant?:` 에서 `?` 를 지우고 `npm run build` 를 쳐 보세요. 어느 버튼에서 무슨 오류 번호가 나올까요? (variant 를 안 넘긴 `저장하기` 버튼에서 `TS2741` — 이제 꼭 넘겨야 하는 props가 됐거든요.) 확인했으면 `?` 를 다시 붙여 두세요.

---

## 5. children — 안쪽 내용을 받는 컴포넌트

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 15분 · 훈련생 실습 총 31분 (합계 46분)

### 개념 이해

⏱ 강사 설명 3분

카드처럼 **틀은 같고 안쪽 내용이 자유로운** 컴포넌트가 있어요. Figma에서 Auto Layout 프레임 안에 아무 레이어나 넣는 것처럼요. 이럴 때는 `<Card>` 와 `</Card>` **사이**에 내용을 넣고, 컴포넌트는 그걸 **`children`** 이라는 prop으로 받아요.

```tsx
<Card title="이번 주 공지">               ← title 은 일반 props
  <p>금요일 오후에 미니 발표가 있어요.</p>   ← 이 사이 전부가 children
</Card>
```

### ✍️ 따라 치기 — Step 5. children으로 안쪽 내용 받기

⏱ 훈련생 실습 23분

`src/components/Card.tsx` 파일을 새로 만들고 칩니다. `children` 의 타입 `ReactNode` 는 React가 만들어 둔 타입이라 **맨 위에서 가져와요.**

```tsx
import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
}
```

> 이번엔 `type CardProps = { ... };` 대신 **`interface CardProps { ... }`** 로 써 봐요. 실무 코드에서 아주 많이 보이는 모양이에요. `=` 가 없고 닫는 `}` 뒤에 `;` 를 안 붙이는 것만 다르고, 하는 일은 같아요.

**바로 아래에** 컴포넌트를 칩니다.

```tsx
function Card({ title, children }: CardProps) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default Card;
```

`src/App.tsx` 맨 위 import 들 **아래에** 한 줄 추가합니다.

```tsx
import Card from './components/Card.tsx';
```

`src/App.tsx` 의 `<Button label="취소" ... />` **바로 아래에** 추가합니다.

```tsx
      <div className="card-list">
        <Card title="이번 주 공지">
          <p>금요일 오후에 미니 발표가 있어요.</p>
        </Card>
      </div>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

버튼 아래에 흰 카드 하나가 보이고, 굵은 제목 `이번 주 공지` 아래에 회색 글씨 `금요일 오후에 미니 발표가 있어요.` 가 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `import type { ReactNode } from 'react';` | react 에서 **타입만** 가져오기. `type` 을 빼먹으면 `npm run build` 에서 `error TS1484: 'ReactNode' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.` 이 나요 ("타입은 import type 으로 가져오세요") |
| `interface CardProps { ... }` | props 설명서를 만드는 **또 다른 표기**. `type CardProps = { ... };` 와 거의 같은 일을 해요. 팀·라이브러리마다 둘 중 하나를 골라 쓰니 **둘 다 읽을 수 있으면** 돼요. 우리 수업은 기본으로 `type` 을 쓰고, 실무에서 만날 `interface` 를 여기서 한 번 써 봐요 |
| `children: ReactNode;` | "사이에 넣는 내용은 JSX 에 넣을 수 있는 무엇이든(글자, 태그, 컴포넌트)" |
| `{ title, children }: CardProps` | 일반 props(`title`)와 사이 내용(`children`)을 함께 꺼내기 |
| `{children}` | 사이에 넣은 내용을 **이 자리에** 그려 줘 |
| `<Card ...> ... </Card>` | 안쪽 내용이 있으니 `/>` 가 아니라 여는 태그·닫는 태그로 써요 |

### 💡 왜 children을 쓸까?

⏱ 강사 설명 3분

카드 안에 글만 넣을지, 사진을 넣을지, 버튼을 넣을지 매번 달라요. 그걸 전부 props로 만들면 끝이 없죠. `children` 을 쓰면 Card는 **틀(테두리·여백·제목)** 만 책임지고, 안쪽은 쓰는 사람이 자유롭게 채워요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- Step 5에서 친 `<p>금요일 오후에 미니 발표가 있어요.</p>` **아래에** `<p>장소는 3층 세미나실이에요.</p>` 를 한 줄 더 넣어 보세요. Card.tsx 는 하나도 안 고쳤는데 카드 안에 두 줄이 보여요. 사이에 넣은 **전부**가 children 이니까요. 확인했으면 이 줄은 지워 두세요.
- `<Card title="이번 주 공지">` 의 `title` 을 `"오늘의 공지"` 로 바꿔 보세요. 제목만 바뀌고 안쪽 내용은 그대로예요.

---

## 6. 컴포넌트 조립하기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 3분 · 훈련생 실습 총 20분 (합계 23분)

### ✍️ 따라 치기 — Step 6. Card 안에 Button 넣기

⏱ 훈련생 실습 13분

`src/App.tsx` 에서
1. Step 4에서 넣은 `<Button label="저장하기" />`, `<Button label="취소" ... />` 두 줄을 **지웁니다.**
2. `<div className="card-list">` 안을 아래처럼 바꿉니다. 첫 번째 카드에는 Button 을 하나 추가하고, 두 번째 카드를 새로 만들어요.

```tsx
        <Card title="이번 주 공지">
          <p>금요일 오후에 미니 발표가 있어요.</p>
          <Button label="자세히 보기" />            {/* ← 새로 추가 */}
        </Card>
```

**바로 아래에** (첫 번째 `</Card>` 다음 줄) 두 번째 카드를 칩니다.

```tsx
        <Card title="과제 제출">
          <p>오늘 작업을 커밋하고 푸시하세요.</p>
          <Button label="제출하기" />
          <Button label="나중에" variant="secondary" />
        </Card>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

카드 두 장이 나란히 보여요. 첫 번째 카드 아래쪽에 `자세히 보기` 검은 버튼, 두 번째 카드에 `제출하기`(검은), `나중에`(흰) 버튼.

마지막으로 새 터미널에서 `npm run build` 를 쳐 보세요. `tsc -b` 가 모든 파일의 타입을 검사한 뒤 Vite가 결과물을 만들어요. 오류 줄 없이 마지막에 `✓ built in ...` 이 나오면 **오늘 코드가 타입까지 맞다**는 뜻이에요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`App.tsx` 만 읽어도 **화면 구성이 한눈에** 보여요. "공지 카드 안에 버튼 하나, 과제 카드 안에 버튼 둘." 세부 모양(테두리, 색)은 각 컴포넌트 파일이 책임지죠. Figma에서 인스턴스를 조립해 화면을 만드는 것과 같아요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 세 번째 카드 `<Card title="오늘의 할 일">` 을 직접 만들어 보세요. 안쪽에는 `<p>` 와 `<Button label="완료" variant="secondary" />` 를 넣어요.
- `Card.tsx` 의 `<h2 className="card-title">` 앞에 `📌 ` 를 붙이면(`📌 {title}`) 몇 개의 카드가 바뀔까요? (모든 카드)


---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 121분

### 기본 과제 — 요금제 카드 화면

⏱ 훈련생 실습 76분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
`src/components/Button.tsx`, `src/components/PlanCard.tsx`, `src/App.tsx` 의 **TODO** 를 번호 순서대로 채우세요. (CSS는 준비돼 있어요.)

할 일 요약:
1. `Button.tsx`: `type ButtonProps` 만들기(`label` 글자, `variant` 는 선택 `'primary' | 'secondary'`) → props 받아(기본값 `'primary'`) 클래스와 글자 바꾸기
2. `PlanCard.tsx`: `Button` import, `ReactNode` 를 `import type` 으로 가져오기
3. `PlanCard.tsx`: `type PlanCardProps` 만들기 (`name` 글자, `price` 숫자, `buttonLabel` 글자, `buttonVariant` 선택 유니언, `children` ReactNode)
4. `PlanCard.tsx`: props 받아 카드 모양 만들기 (가격은 `price.toLocaleString()` 으로 쉼표)
5. `App.tsx`: `PlanCard` import 하기
6. `App.tsx`: Basic(0원) / Pro(9,900원) / Team(29,000원) 카드 3개 만들기 (기능 목록은 children 으로)

> 시작 파일은 그대로 `npm run build` 가 통과해요. TODO 1~4를 채우는 동안 화면이나 콘솔, 빌드에 오류가 나는 건 정상이에요. 끝까지 채우면 사라져요.
> 다 채웠으면 `npm run build` 로 타입까지 확인하세요. `price="9900"` 처럼 따옴표로 넘겼다면 `error TS2322: Type 'string' is not assignable to type 'number'.` 이 나와요.

### 도전 과제 — 팀원 소개 카드

⏱ 훈련생 실습 25분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- Day 11 프로필 카드를 `ProfileCard` 컴포넌트로, 팀원 3명 (props 타입도 직접 만들기)
- 기본 과제를 끝낸 **`exercises/` 프로젝트에 이어서** 만들어요. 사진 3장(`profile-1.jpg` ~ `profile-3.jpg`)은 `exercises/public/images/` 에 이미 들어 있어요. (내 `day12-components` 프로젝트에서 하고 싶다면, `public/images/` 폴더를 만들고 강의 자료 `docs/shared/images/` 에서 이 세 파일을 복사하면 돼요. Day 11 "사진 파일 준비하기"와 같은 방법)
- 딱지 글자를 **children** 으로 받는 `Badge` 컴포넌트 — 딱지가 없는 카드도 있으니 `ProfileCard` 의 children 은 `?` 로

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 계획 모드로 컴포넌트 나누기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **계획 모드·권한 모드란?** Claude Code는 `Shift + Tab` 으로 모드를 바꿔요. **계획(plan) 모드**는 파일을 읽고 계획만 세우며, 내가 승인하기 전에는 파일을 바꾸지 못해요. 공식 문서 기준 요즘 기본으로 시작하는 **auto 모드**는 별도 검토 모델이 확인한 뒤 바로 파일을 바꿀 수 있어요. 그래서 수업에서는 **계획 모드로 시작**해요(터미널: `claude --permission-mode plan`).
>
> 자세한 표: [기능 사전](../../docs/AI-실무-설계.md#claude-code-기능-사전-수업에서-쓰는-것만)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **계획 모드(Shift+Tab)** 로 계획 먼저 검토 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) Shift+Tab 으로 계획 모드(plan)를 켜요. 계획 모드에서는 파일을 바꾸지 않고 계획만 세워요. `Shift + Tab` 을 눌러 **아래쪽 모드 표시가 `plan` 이 될 때까지** 바꿔요(여러 번 눌러야 할 수 있어요).
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
App.tsx 의 카드 부분을 Card 컴포넌트로 나누는 계획을 세워 줘. props 타입 이름과 바뀔 파일 목록을 먼저 보여 줘.
```

3. **검증**: 계획을 읽고 오늘 배운 방식과 다른 점을 말로 고쳐 달라고 한 뒤 승인해요. ⚠️ 승인 화면에서 `Shift + Tab` 은 **승인**이에요 — 고칠 게 있으면 먼저 `Esc`. 바뀐 파일은 VS Code 왼쪽 **소스 제어(Source Control)** 에서 눌러 diff 로 **한 줄씩** 읽고 `npm run build` 로 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 콘솔: `The tag <greeting> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.` | 컴포넌트를 소문자로 씀 | 함수 이름과 태그 모두 **대문자로 시작** |
| 저장 직후엔 화면 그대로 + 콘솔: `[vite] Failed to reload /src/components/Greeting.tsx. ...` → F5 하면 하얀 화면 + `Uncaught SyntaxError: The requested module '/src/components/Greeting.tsx?t=…' does not provide an export named 'default'` (빌드: `error TS1192: Module '"…/Greeting"' has no default export.`) | 컴포넌트 파일에 `export default` 가 없음 | 파일 맨 아래 `export default 이름;` 을 쓰고 저장 → **F5** |
| 화면 전체가 하얗고 콘솔: `Uncaught ReferenceError: Button is not defined` (빌드: `error TS2304: Cannot find name 'Button'.`) | 쓰는 파일에서 `import` 를 안 함 | 그 파일 맨 위에 `import Button from ...` |
| 화면 오류 창: `Failed to resolve import "./components/button.tsx" from "src/App.tsx". Does the file exist?` | import 경로·파일 이름 오타 (대소문자, 확장자 포함) | 탐색기의 실제 파일 이름과 똑같이 |
| 빌드: `error TS7031: Binding element 'name' implicitly has an 'any' type.` (화면은 정상) | props 에 타입을 안 붙임 (`function Greeting({ name })`) | 위에 `type GreetingProps = { name: string };` 를 만들고 `({ name }: GreetingProps)` |
| 빌드: `error TS2741: Property 'name' is missing in type '{}' but required in type 'GreetingProps'.` (화면은 `안녕하세요, 님!`) | 꼭 필요한 props 를 안 넘김 | 넘기거나, 정말 없어도 되는 값이면 타입에 `?` (`name?: string;`) |
| 빌드: `error TS2322: Type '"danger"' is not assignable to type '"primary" \| "secondary" \| undefined'.` | 유니언에 없는 값을 넘김 (오타 `"secondry"` 도 같은 종류의 오류) | 정해 둔 값 중 하나로. 새 값이 필요하면 타입에 `\| 'danger'` 추가 |
| 빌드: `error TS2322: Type 'string' is not assignable to type 'number'.` | 숫자 props 를 `price="9900"` 처럼 따옴표로 넘김 | 숫자는 `price={9900}` |
| 빌드: `error TS1484: 'ReactNode' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.` | 타입을 `import { ReactNode }` 로 가져옴 | `import type { ReactNode } from 'react';` |
| 글자 자리가 비어 있음 (`안녕하세요, 님!`) | props 이름이 서로 다름 (`<Greeting nmae="민지" />` 등) 또는 안 넘김 | 넘기는 쪽과 받는 쪽 이름을 똑같이 |
| 사진 자리에 `alt` 글자나 깨진 그림 표시만 보임. F12 → **Network** 탭을 열고 새로고침 → 그 사진 이름을 눌러 응답(Response)을 보면 사진 대신 `<!doctype html>` 로 시작하는 글자가 와 있어요. (없는 파일을 물으면 Vite 개발 서버가 `index.html` 을 대신 보내요. 그래서 404 대신 이렇게 보여요) | `public/images/` 에 사진이 없거나 파일 이름이 다름, 또는 `photo` props 값 오타 (`profile1` 등) | `public/images/` 안에 `profile-1.jpg` 처럼 **같은 이름**으로 있는지, 주소가 `/images/profile-1.jpg` 가 되는지 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 컴포넌트 이름을 대문자로 시작해야 하는 이유를 말할 수 있다
- [ ] 컴포넌트를 `src/components/이름.tsx` 로 나누고 `export default` / `import` 할 수 있다
- [ ] 문자열 props는 `"..."`, 숫자·변수 props는 `{...}` 로 넘긴다
- [ ] 컴포넌트 위에 `type 이름Props = { ... };` 를 만들고, 선택 props에 `?`, 정해 둔 값에 `'primary' | 'secondary'` 를 쓸 수 있다
- [ ] `{ label, variant = 'primary' }: ButtonProps` 처럼 props를 꺼내고 기본값을 줄 수 있다
- [ ] `children: ReactNode` 와 `import type` 으로 감싸는 컴포넌트(Card)를 만들 수 있다
- [ ] `type 이름 = { ... };` 와 `interface 이름 { ... }` 가 같은 일을 한다는 것을 알고 둘 다 읽을 수 있다
- [ ] `npm run build` 의 `TS2741`, `TS2322` 오류를 읽고 고칠 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day12-components` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `day12-components/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 커밋 메시지는 Day 11에서 정한 약속대로 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 새 터미널은 VS Code로 연 폴더인 `react-basic` 에서 열려요. **먼저 프로젝트 폴더로 들어갑니다.**

```bash
cd day12-components
git init
git add .
git commit -m "feat: Button·Card 컴포넌트와 props"
```

- 줄 앞에 `day12-components` 가 보이는 상태에서 `git init` 을 쳐야 해요. 실수로 `react-basic` 에서 `git init` 했다면 Day 09 "자주 나는 오류" 표에서 **엉뚱한 폴더에서 `git init` 했을 때**(그 폴더의 숨긴 `.git` 폴더 하나만 지우기) 해결법을 강사와 함께 따라 하세요.
- `git add .` 할 때 `warning: in the working copy of '...', LF will be replaced by CRLF` 같은 경고가 여러 줄 나올 수 있어요. Windows의 줄바꿈 방식 안내일 뿐이라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — Day 10에서 한 것처럼 GitHub에서 **New repository** → 이름 `day12-components` → **Add a README file(README 추가) 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/day12-components.git
git branch -M main
git push -u origin main
```

- `git branch -M main` 은 "지금 브랜치 이름을 **main 으로 확실히 맞추기**"예요. 이미 main 이면 아무 일도 안 해요. (GitHub 안내 화면에도 나오는 줄이에요.)

GitHub 저장소 페이지를 새로고침해서 `src`, `package.json` 등이 보이고 **`node_modules` 는 없으면** 성공!

> 오늘 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push` 세 줄이면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 만든 버튼은 눌러도 아무 일도 안 일어나요. 다음 시간에는 버튼을 누르면 숫자가 올라가고, 하트가 채워지고, 화면이 어두워지는 **상호작용**을 만듭니다. 핵심은 **`useState`** — React가 "알아서 다시 그리는" 비밀이에요.
