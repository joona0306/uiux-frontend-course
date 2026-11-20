# Day 11. React 시작 — Vite로 프로젝트 만들고 JSX 쓰기

> 📅 과정 97~98일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 98분 · 훈련생 실습 총 302분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 08에서는 데이터가 바뀔 때마다 `render()`를 **직접 불러** 화면을 다시 그렸죠?
> React는 그 "다시 그리기"를 대신해 주는 도구예요. Figma에서 **메인 컴포넌트**를 고치면 인스턴스가 저절로 바뀌는 것처럼요.
> 오늘은 React 프로젝트를 만들고, React에서 화면을 쓰는 문법 **JSX** 를 배워 프로필 카드를 만듭니다.
> React 코드는 처음부터 **TypeScript**(타입스크립트)로 써요. JS 단원에서 배운 코드에 "이 값은 글자예요, 숫자예요" 같은 **타입**을 붙인 것이에요. 실무 React 코드도, Figma Make·AI가 주는 코드도 대부분 TypeScript예요.
> 📖 처음 보는 TS 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step4-clear-app/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요. Step 1~3과 Step 10은 설치·터미널 작업이라 폴더가 없어요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] Node.js LTS를 설치하고 터미널에서 `node -v`로 버전을 확인할 수 있다.
- [ ] `npm create vite@latest`로 React 프로젝트를 만들고 `npm run dev`로 브라우저에 띄울 수 있다.
- [ ] JSX 규칙 4가지(하나의 부모, `className`, 닫는 태그, `{}` 안의 JS)를 지켜 프로필 카드를 만들 수 있다.
- [ ] 변수에 `: string`, `: number` 타입을 붙이고, `npm run build` 가 알려 주는 타입 오류(`TS2322` 등)를 읽고 고칠 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| React (리액트) | 화면을 **컴포넌트(부품)** 단위로 만들고, 데이터가 바뀌면 화면을 알아서 다시 그려 주는 JavaScript 도구 |
| 라이브러리 (Library) | 남이 만들어 둔 코드 묶음. 가져다 쓰기만 하면 된다. React도 라이브러리 |
| Node.js (노드) | 브라우저 **밖**(내 컴퓨터)에서 JavaScript를 실행해 주는 프로그램. React 개발 도구들이 이 위에서 돈다 |
| LTS (Long Term Support) | "오래 지원하는 안정 버전". 수업과 실무에서는 항상 LTS를 쓴다 |
| npm (엔피엠) | Node.js와 함께 설치되는 **도구 다운로드 관리자**. 앱스토어처럼 필요한 패키지를 받아 준다 |
| 패키지 (Package) | npm으로 받는 코드 묶음 하나. `react`, `vite` 등 |
| 터미널 (Terminal) | 글자로 컴퓨터에 명령을 내리는 창. VS Code 안에도 있다 |
| 명령어 (Command) | 터미널에 치는 한 줄 지시. 예: `node -v` |
| Vite (비트, 프랑스어로 "빠르다") | React 프로젝트를 만들고, 개발 중에 화면을 띄워 주는 도구 |
| 개발 서버 (Dev server) | 내 컴퓨터 안에서만 도는 작은 웹 서버. Live Server와 비슷한 역할 |
| `localhost` (로컬호스트) | "바로 이 컴퓨터"를 뜻하는 주소. `http://localhost:5173` = 내 컴퓨터의 5173번 문 |
| 컴포넌트 (Component) | 화면 조각을 만드는 **함수**. 오늘은 `App` 하나만 쓰고, Day 12에서 여러 개로 나눠요 |
| JSX (제이에스엑스) | JavaScript 안에 HTML처럼 생긴 화면 코드를 쓰는 문법 |
| TypeScript (타입스크립트, TS) | JavaScript + **타입**. 타입 부분은 실행할 때 지워지고, 남는 것은 우리가 아는 JS예요 |
| 타입 (Type) | 값의 종류(모양) 설명서. `string`(글자), `number`(숫자), `boolean`(참/거짓) 등 |
| 타입 표기 (Type annotation) | 변수 이름 뒤에 `: string` 처럼 붙여 "이 상자에는 글자만"이라고 적는 것 |
| 추론 (Inference) | 타입을 안 적어도 TS가 **처음값을 보고 알아서** 타입을 정하는 것. `const career = 2` → 숫자 |
| `.tsx` / `.ts` | TypeScript 파일 확장자. JSX(화면 코드)가 있으면 `.tsx`, 없으면 `.ts` |
| `tsc` (티에스씨) | TypeScript 검사기(컴파일러). 코드의 타입이 맞는지 검사해요. `npm run build` 가 먼저 실행해요 |
| 타입 오류 | 타입이 안 맞는다는 알림. `src/App.tsx:3:9 - error TS2322: ...` 처럼 **파일:줄:칸**, **오류 번호(TS숫자)**, 설명이 나와요 |
| `npm run build` | 배포용 결과물(`dist/`)을 만드는 명령. 우리 프로젝트에서는 **타입 검사(`tsc -b`)를 먼저** 하고, 통과해야 만들어요 |
| 프래그먼트 (Fragment) | `<>` `</>`. 화면에 아무 흔적도 남기지 않는 "투명 포장지" |
| HMR (Hot Module Replacement) | 저장하면 새로고침 없이 바뀐 부분만 화면에 바로 반영되는 기능 |
| `{/* */}` | JSX 안에서 쓰는 주석. 일반 JS 주석 `//`은 JSX 태그 사이에서는 못 쓴다 |
| `export default` | "이 파일의 대표 값으로 내보내기". Day 07 모듈에서 배운 그 `export` |
| `public/` 폴더 | 사진 같은 파일을 **그대로** 내놓는 폴더. `public/images/profile-1.jpg` 는 브라우저에서 `/images/profile-1.jpg` 주소로 열려요 |
| 커밋 메시지 이름표 | 커밋 메시지 앞에 붙이는 종류 표시. `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서). Day 27에서 정한 팀 규칙 그대로 써요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

0. 강의 자료 폴더에서 오늘 자료는 `03-react-basic/day11-react-start/` 안에 있어요. `examples/`(완성본), `exercises/`(실습 프로젝트), `solutions/`(정답 프로젝트)를 수업 중에 씁니다.
1. 바탕화면(또는 수업 폴더)에 **`react-basic`** 폴더를 새로 만듭니다. Day 11~16의 React 프로젝트를 모두 이 폴더 **안에** 하나씩 만들 거예요.
   > ⚠️ **경로 확인**: 탐색기 주소창에서 전체 경로를 보세요. 경로에 **`OneDrive`** 나 **한글 폴더 이름**(예: `바탕 화면`)이 보이면, 바탕화면 대신 **짧은 영문 경로**를 권해요. 예: `C:\dev\react-basic`. React 프로젝트는 `node_modules` 에 파일이 수천 개 들어가서, OneDrive가 동기화하면 설치가 느려지거나 "파일이 사용 중" 같은 잠김 오류가 날 수 있어요. (Day 09 `js-practice` 를 `C:\dev` 에 만들었다면 그 옆에 만들면 돼요.)
2. VS Code 메뉴 **File → Open Folder…** 로 `react-basic` 폴더를 엽니다.
3. VS Code 메뉴 **Terminal → New Terminal** 을 누르면 아래쪽에 터미널이 열려요. (단축키 `` Ctrl + ` `` — 숫자 1 왼쪽 키)

```
react-basic/          ← 오늘 만들 폴더 (프로젝트를 모아 두는 상자)
└─ day11-profile/     ← 오늘 Step 2에서 Vite가 만들어 줄 프로젝트 (= Git 저장소 하나)
```

> 📷 오늘 쓰는 사진 2장(`landscape.jpg`, `profile-1.jpg`)은 강의 자료의 **`docs/shared/images/`** 폴더에 있어요. 인터넷 사진 사이트 대신 이 파일을 복사해 써요. 복사하는 방법은 Step 6 바로 앞에서 알려 줄게요.

> 💡 터미널에 명령어를 칠 때는 **한 줄 치고 Enter**. 앞에 붙은 `$` 나 `PS C:\...>` 는 터미널이 보여 주는 안내 표시라서 치지 않아요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. React는 왜 필요할까?

> ⏱ [첫날 1교시] 강사 설명 9분

### 개념 이해

⏱ 강사 설명 6분

Day 08 상품 카드 앱을 떠올려 보세요. 검색어를 칠 때마다, 카테고리 버튼을 누를 때마다, 하트를 누를 때마다 **"데이터 바꾸기 → `render()` 불러서 화면 지우고 다시 그리기"** 를 우리가 직접 했어요.

아래는 Day 08 방식을 줄인 모습이에요. (**읽기만 하세요.** Day 08 `main.js` 의 Step 7 부분이에요.)

```js
let searchText = '';

searchInput.addEventListener('input', (event) => {
  searchText = event.target.value.trim(); // 1. 상태(변수) 바꾸고
  render();                               // 2. 잊지 말고 직접 다시 그리기!
});
```

`render()`를 한 곳이라도 빼먹으면 **데이터와 화면이 서로 달라져요.** 기능이 늘수록 "어디서 `render()`를 불러야 하지?"를 계속 신경 써야 하죠.

React에서는 이렇게 씁니다. (**읽기만 하세요.** Day 13~16에서 직접 쳐 봐요.)

```tsx
const [searchText, setSearchText] = useState('');

<input className="search" value={searchText} onChange={(event) => setSearchText(event.target.value)} />
// setSearchText 로 상태만 바꾸면 → React가 알아서 화면을 다시 그린다
```

| | Day 08 (JS + DOM) | React |
|---|---|---|
| 화면 만들기 | `createElement`로 요소를 하나씩 만들고 `append`, `querySelector`로 찾기 | JSX로 "이런 모양이야"라고 **선언** |
| 데이터가 바뀌면 | 우리가 `render()`를 **직접** 부름 | React가 **알아서** 다시 그림 |
| 화면 나누기 | `createProductCard()` 같은 함수로 요소 만들기 | **컴포넌트**(부품) 단위로 나눔 |
| Figma로 비유 | 인스턴스를 하나하나 손으로 고치기 | 메인 컴포넌트만 고치면 인스턴스가 따라 바뀜 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

우리는 "데이터가 이럴 때 화면은 이런 모양"만 적고, **언제 다시 그릴지는 React에게 맡겨요.** 그래서 Day 08 앱을 React로 다시 만드는 Day 16에는 `render()`도, `querySelector`도 사라집니다.

---

## 2. Node.js 설치하기

> ⏱ [첫날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 14분 (합계 23분)

### 개념 이해

⏱ 강사 설명 3분

지금까지는 Chrome이 JS를 실행했어요. React 개발 도구(Vite, npm)는 **내 컴퓨터에서** 돌아야 해서, 브라우저 밖에서 JS를 실행해 주는 **Node.js** 가 필요해요. Node.js를 설치하면 **npm** 도 함께 깔립니다.

### ✍️ 따라 하기 — Step 1. Node.js 설치 확인하기

⏱ 훈련생 실습 7분

1. 브라우저로 **https://nodejs.org** 에 들어갑니다.
2. 첫 화면이나 **Download** 메뉴에서 **LTS** 라고 적힌 버전을 고릅니다. (2026년 11월 14일 확인 기준 **v26.13.1 (LTS)**. 여러분이 볼 때는 숫자가 더 클 수 있어요. 숫자보다 **"LTS" 글자**를 보고 고르세요.)
3. 운영체제에 맞는 설치 파일을 받아 실행합니다.
   - Windows: `.msi` 파일 (예: `node-v26.13.1-x64.msi`)
   - macOS: `.pkg` 파일 (예: `node-v26.13.1.pkg`)
4. 설치 화면은 **Next(계속)** 만 눌러 기본값으로 끝까지 진행합니다.
5. **VS Code를 완전히 껐다가 다시 켭니다.** (켜 둔 채로 설치하면 VS Code 터미널이 Node.js를 못 찾아요.)
6. VS Code 터미널에 아래 두 줄을 **한 줄씩** 칩니다.

```bash
node -v
npm -v
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
v26.13.1
11.20.0
```
`v`로 시작하는 숫자(Node.js 버전)와 npm 버전이 나오면 성공! 숫자는 설치한 시점에 따라 달라도 괜찮지만, **`node -v` 가 `v22.22` 이상(또는 `v24` 이상)인지 꼭 확인하세요.** 오늘 쓰는 Vite는 20.19 이상(22 버전이면 22.12 이상)이면 되지만(vite.dev 공식 문서), Day 17에 쓰는 React Router는 22.22 이상이 필요해요. 지금 LTS(v26.x)를 설치했다면 걱정 없어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 명령어 | 뜻 |
|---|---|
| `node` | Node.js 프로그램을 불러요 |
| `-v` | version(버전)의 줄임. "몇 버전이니?" |
| `npm -v` | npm 도 잘 깔렸는지 버전을 물어봐요 |

### ⚠️ Windows: `npm -v` 에서 "스크립트를 실행할 수 없다"는 빨간 글씨가 나오면

⏱ 강사 설명 2분 · 훈련생 실습 4분

VS Code 터미널(Windows 기본은 **PowerShell**)에서 `npm -v` 를 쳤을 때 `...\npm.ps1 파일을 로드할 수 없습니다` 와 함께 "이 시스템에서 스크립트를 실행할 수 없다"는 뜻의 빨간 글씨(영어로는 `running scripts is disabled on this system`)가 나올 수 있어요. `node -v` 는 되는데 `npm -v` 만 안 된다면 이 경우예요.

PowerShell에는 **실행 정책**(Execution Policy)이라는 안전장치가 있어요. Microsoft 공식 문서(about_Execution_Policies)에 따르면 Windows PC에서 아무 정책도 정해져 있지 않으면 `Restricted`(스크립트 실행 안 됨)가 적용돼서, npm 이 쓰는 `npm.ps1` 스크립트가 막혀요.

**해결 1 (권장)** — VS Code 터미널(PowerShell)에 아래 한 줄을 칩니다. (공용 PC·학원 PC라면 **먼저 강사에게 확인**하세요.)

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

| 조각 | 뜻 |
|---|---|
| `RemoteSigned` | 내 컴퓨터에서 만든 스크립트는 실행하고, 인터넷에서 받은 스크립트는 서명이 있어야 실행 |
| `-Scope CurrentUser` | **지금 로그인한 나에게만** 적용. 관리자 권한이 없어도 돼요 (관리자 권한은 컴퓨터 전체 `LocalMachine` 범위를 바꿀 때만 필요) |

치고 나면 터미널 오른쪽 위 휴지통 아이콘으로 터미널을 닫고, 새 터미널을 열어 `npm -v` 를 다시 쳐 보세요.

**해결 2 (설정을 바꾸기 싫을 때)** — PowerShell 대신 **Git Bash**(Day 09에서 Windows용 Git을 설치할 때 함께 깔린 터미널)를 VS Code 기본 터미널로 씁니다.
1. `Ctrl + Shift + P` → 위쪽 입력창에 `Terminal: Select Default Profile` 을 쳐서 고르기
2. 목록에서 **Git Bash** 고르기
3. 터미널 오른쪽 위 `+` 로 새 터미널 열기 → `npm -v`

---

## 3. Vite로 React 프로젝트 만들기

> ⏱ [첫날 1~2교시] 강사 설명 총 9분 · 훈련생 실습 총 18분 (합계 27분)

### 개념 이해

⏱ 강사 설명 3분

React 프로젝트에는 파일이 여러 개 필요해요. 하나하나 만들 필요 없이, **Vite가 뼈대를 한 번에 만들어 줍니다.** Figma에서 **템플릿으로 새 파일 만들기**를 누르는 것과 같아요.

### ✍️ 따라 하기 — Step 2. 프로젝트 만들기

⏱ 훈련생 실습 6분

VS Code 터미널이 `react-basic` 폴더에 있는지 확인하고(줄 앞에 `react-basic`이 보여야 해요), 아래 명령어를 칩니다.

```bash
npm create vite@latest
```

처음이면 `Need to install the following packages: create-vite@9.3.4 Ok to proceed? (y)` 처럼 물어볼 수 있어요. `y` 를 치고 Enter. 그다음 질문이 차례로 나옵니다. **방향키(↑ ↓)로 고르고 Enter** 를 눌러요.

| 질문 (영어) | 뜻 | 우리의 답 |
|---|---|---|
| `Project name:` | 프로젝트(폴더) 이름 | `day11-profile` 입력 후 Enter |
| `Select a framework:` | 어떤 도구로? | **React** |
| `Select a variant:` | 어떤 언어로? | **TypeScript** (맨 위 첫 번째. `TypeScript + React Compiler` 가 아니라 그냥 `TypeScript`) |
| `Which linter to use?` | 코드 검사 도구 | **Oxlint** (기본값) |
| `Install with npm and start now?` | 지금 바로 설치하고 켤까? | **No** (오늘은 직접 해 볼 거예요) |

### 🔍 결과 확인

⏱ 훈련생 실습 3분

마지막에 이런 안내가 나오면 성공이에요.

```
◇  Scaffolding project in C:\Users\...\react-basic\day11-profile...
│
└  Done. Now run:

  cd day11-profile
  npm install
  npm run dev
```

"이제 이 세 줄을 치세요"라는 안내예요. Step 3에서 그대로 칩니다.

> 💡 질문에 답하기 귀찮을 때는 `npm create vite@latest day11-profile -- --template react-ts` 처럼 이름과 템플릿을 한 번에 줄 수도 있어요. `react-ts` 가 "React + TypeScript" 라는 뜻이에요. (이 경우에도 linter와 설치 여부는 물어봐요.) Day 12부터는 이 방법을 씁니다.
>
> 질문 화면의 글자와 순서는 create-vite 9.3.4 기준이에요. 버전에 따라 조금 다를 수 있어요.

### ✍️ 따라 하기 — Step 3. 개발 서버 켜기

⏱ 훈련생 실습 6분

터미널에 **한 줄씩** 칩니다.

```bash
cd day11-profile
npm install
npm run dev
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`npm install` 이 끝나면 (처음에는 1분 가까이 걸릴 수 있어요):
```
added ○○ packages, and audited ○○ packages in 35s
...
found 0 vulnerabilities
```

`npm run dev` 를 치면:
```
  VITE v8.3.8  ready in 1414 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

(`○○` 자리 숫자는 컴퓨터와 그날 버전에 따라 달라요.)

`http://localhost:5173/` 을 **Ctrl 누른 채 클릭**(Mac은 Cmd + 클릭)하면 브라우저가 열려요. 화면 가운데에 **Get started** 라는 큰 제목, `Edit src/App.tsx and save to test HMR` 문장, **Count is 0** 버튼이 보이면 성공! 버튼을 누르면 숫자가 올라가요. 아래쪽에는 **Documentation**, **Connect with us** 칸이 있어요. (숫자 `1414 ms`, `35s` 는 컴퓨터마다 달라요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 명령어 | 뜻 |
|---|---|
| `cd day11-profile` | change directory. "`day11-profile` 폴더 **안으로 들어가**" |
| `npm install` | `package.json`에 적힌 패키지(React, Vite, TypeScript 등)를 내려받아 `node_modules` 폴더에 넣기. **프로젝트마다 처음 한 번** |
| `npm run dev` | `package.json`의 `"dev"` 명령(= `vite`)을 실행해 개발 서버 켜기 |

> ⚠️ 개발 서버가 켜져 있는 동안 그 터미널은 **계속 일하는 중**이에요. 다른 명령을 치려면 터미널 오른쪽 위 **`+`** 를 눌러 새 터미널을 여세요.
> 개발 서버를 끌 때는 그 터미널을 클릭하고 **`Ctrl + C`** 를 누릅니다. (Windows의 **Command Prompt** 터미널이라면 `일괄 작업을 끝내시겠습니까 (Y/N)?` 가 나올 수 있어요. 그때는 `Y` + Enter.) 다시 켤 때는 `npm run dev`.

---

## 4. 폴더 구조 살펴보기

> ⏱ [첫날 2~3교시] 강사 설명 총 16분 · 훈련생 실습 총 14분 (합계 30분)

### 개념 이해

⏱ 강사 설명 9분

VS Code 왼쪽 탐색기에서 `day11-profile` 폴더를 펼쳐 보세요.

```
day11-profile/
├─ node_modules/      ← npm install 이 받아 온 패키지들 (절대 직접 고치지 않아요)
├─ public/            ← 그대로 복사되는 파일 (favicon.svg, icons.svg)
├─ src/               ← ★ 우리가 코드를 쓰는 곳
│  ├─ assets/         ← 시작 화면용 그림 (hero.png, react.svg, vite.svg)
│  ├─ App.css         ← App 화면용 스타일
│  ├─ App.tsx         ← ★ 화면을 만드는 컴포넌트
│  ├─ index.css       ← 전체 공통 스타일
│  └─ main.tsx        ← 시작점: App 을 index.html 에 붙이는 파일
├─ .gitignore         ← Git에 안 올릴 목록 (node_modules 등)
├─ .oxlintrc.json     ← 코드 검사(Oxlint) 설정
├─ index.html         ← 브라우저가 처음 여는 HTML
├─ package.json       ← 프로젝트 정보 + 쓰는 패키지 목록 + 명령어(dev, build...)
├─ package-lock.json  ← 설치된 정확한 버전 기록 (npm install 이 만듦)
├─ README.md          ← Vite가 써 준 영어 설명서
├─ tsconfig.json      ← TypeScript 설정 (아래 두 파일을 묶는 목록)
├─ tsconfig.app.json  ← src/ 코드를 얼마나 엄격하게 검사할지 (엄격 검사 strict 는 TypeScript 7 기본값이라 파일에 글자로는 안 보여요)
├─ tsconfig.node.json ← vite.config.ts 검사 설정
└─ vite.config.ts     ← Vite 설정 (React 플러그인 연결)
```

화면이 뜨는 순서는 이래요.

```
index.html  ──>  src/main.tsx  ──>  src/App.tsx
<div id="root">   App 을 root 에      우리가 만드는
  (빈 상자)        붙여 줘!            화면 내용
```

`index.html`을 열어 보면 `<body>` 안에 `<div id="root"></div>` 하나와 `<script type="module" src="/src/main.tsx">` 만 있어요. Day 07에서 배운 **모듈 스크립트**죠. `src/main.tsx` 를 열어 보세요. (**읽기만 하세요.**)

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

| 코드 | 뜻 |
|---|---|
| `import App from './App.tsx'` | App.tsx 가 `export default` 로 내보낸 App 을 가져오기 (Day 07의 import) |
| `import './index.css'` | CSS 파일도 import 로 연결할 수 있어요. `<link>` 대신이에요 |
| `document.getElementById('root')!` | index.html 의 빈 상자 `<div id="root">` 찾기. 끝의 **`!`** 는 아래 설명 |
| `createRoot(...).render(<App />)` | "그 상자 안에 App 화면을 그려 줘" |
| `<StrictMode>` | 개발 중에 실수를 더 잘 찾아 주는 **검사 모드**. 화면에는 안 보여요 |

**끝의 `!` 는 무슨 뜻일까요?** (실무 코드에서 자주 보는 표기예요)
`getElementById` 는 그 id 가 없으면 `null`(없음)을 돌려줘요. 그래서 TypeScript는 "null 일 수도 있는데 괜찮아?" 하고 걱정해요. 뒤에 붙인 `!` 는 **"이건 절대 null 아니에요"라고 우기는 표시**(non-null 단언)예요. `index.html` 에 `<div id="root">` 가 꼭 있으니 여기서는 괜찮아요.
- 하지만 `!` 는 검사가 아니라 **약속**이에요. 틀리면(예: id 오타) 실행 중에 화면이 하얗게 멈춰요. 그래서 우리 코드에서는 `!` 를 이 한 곳에만 두고, 다른 곳에서는 Day 16처럼 `if (!값) return` 으로 **직접 확인**하는 방법을 써요.

> 💡 Vite가 만든 파일에는 줄 끝 `;`(세미콜론)이 없어요. 우리가 쓰는 코드에는 수업 규칙대로 붙입니다. **둘 다 정상 동작**해요. `main.tsx`는 앞으로도 고치지 않아요.
>
> 💡 **왜 확장자가 `.tsx` 일까?** `.ts` 는 TypeScript 파일, 끝의 `x` 는 "JSX(화면 코드)가 들어 있다"는 뜻이에요. 화면 코드가 없는 파일(예: Day 14의 `types.ts`)은 `.ts` 로 만들어요.

### ✍️ 따라 치기 — Step 4. 첫 화면 비우기

⏱ 훈련생 실습 8분

1. `src/App.tsx` 를 열고 내용을 **전부 지운 뒤** 아래를 직접 칩니다.

```tsx
function App() {
  return <h1>안녕, React!</h1>;
}

export default App;
```

2. `src/index.css` 를 열고 내용을 **전부 지운 뒤** 저장합니다. (빈 파일로 둬요.)
3. `src/App.css` 는 이제 쓰지 않으니 탐색기에서 오른쪽 클릭 → **Delete** 로 지웁니다. (`src/assets/` 폴더는 그대로 둬도 괜찮아요.)

### 🔍 결과 확인

⏱ 훈련생 실습 2분

저장(`Ctrl + S`)하면 브라우저가 **새로고침 없이** 바로 바뀌어요. 흰 화면에 **안녕, React!** 큰 제목 하나만 보이면 성공. 이게 **HMR** 이에요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `function App() { ... }` | **컴포넌트** = 화면 조각을 돌려주는 함수. 이름은 꼭 **대문자로 시작** |
| `return <h1>...</h1>;` | "내 화면 모양은 이거야" — HTML처럼 생긴 이 부분이 **JSX** |
| `export default App;` | main.tsx 가 가져갈 수 있게 App 을 내보내기 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

React에서 화면은 **함수가 돌려주는 값**이에요. 함수를 다시 부르면 화면도 다시 만들어지죠. Day 13에서 이 점이 "알아서 다시 그리기"의 비밀이 됩니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `<h1>` 안 글자를 `반가워요, React!` 로 바꾸고 저장해 보세요. 브라우저가 바로 바뀌나요?
- `<h1>` 을 `<h2>` 로 바꾸면(여는 태그와 닫는 태그 **둘 다**) 글자 크기가 어떻게 될까요? 확인했으면 `<h1>` 로 돌려 두세요.

---

## 5. JSX 규칙

> ⏱ [첫날 3교시~둘째 날 1교시] 강사 설명 총 22분 · 훈련생 실습 총 82분 (합계 104분)

⏱ 바로 아래 본문 — 강사 설명 5분

JSX는 HTML과 많이 닮았지만, 사실은 **JavaScript** 예요. 그래서 HTML과 다른 규칙이 4가지 있어요.

| 규칙 | HTML | JSX |
|---|---|---|
| ① 하나의 부모 | 태그를 나란히 여러 개 둬도 됨 | return 안 **맨 바깥은 하나**로 감싸기 |
| ② class | `class="box"` | `className="box"` |
| ③ 닫는 태그 | `<img>` 로 끝내도 됨 | `<img />` 처럼 **스스로 닫기** |
| ④ JS 값 넣기 | (못 함) | `{변수}` 처럼 **중괄호** |

### ✍️ 따라 치기 — Step 5. 하나의 부모로 감싸기

⏱ 훈련생 실습 9분

`src/App.tsx` 의 `function App() { ... }` 부분을 아래로 바꿉니다. (`export default App;` 줄은 그대로 둬요.)

```tsx
function App() {
  return (
    <div>
      <h1>안녕, React!</h1>
      <p>오늘은 JSX를 배워요.</p>
    </div>
  );
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

제목 아래에 `오늘은 JSX를 배워요.` 문장이 보여요. 여러 줄 JSX는 `return (` 와 `);` 처럼 **소괄호로 감싸요.**

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 6분

`<div>` 줄과 `</div>` 줄을 지우고 저장해 보세요. (`<h1>`, `<p>` 두 줄만 남게) 브라우저에 큰 오류 창이 뜹니다.

```
[plugin:vite:oxc] Transform failed with 1 error:

[PARSE_ERROR] Adjacent JSX elements must be wrapped in an enclosing tag.
   ╭─[ src/App.tsx:4:5 ]
 4 │     <p>오늘은 JSX를 배워요.</p>
   │ Help: Did you want a JSX fragment `<>...</>`?
```

- `Adjacent JSX elements must be wrapped in an enclosing tag` → "나란히 있는 JSX 태그들은 **감싸는 태그 하나**로 묶어야 해요"
- `src/App.tsx:4:5` → App.tsx 의 **4번째 줄 5번째 글자**에서 문제 발견
- `Help: Did you want a JSX fragment <>...</>?` → "프래그먼트 `<>...</>` 로 감싸려던 거 아니에요?" 라는 **힌트**까지 줘요.
- `PARSE_ERROR` 는 Day 01의 SyntaxError 처럼 **문법 오류**예요. 파일 전체를 읽지 못해서 **화면 전체가 멈춰요.**

이번엔 `<div>` 대신 **`<>`** 와 **`</>`** 로 감싸 저장해 보세요. 오류가 사라지죠? 이게 **프래그먼트** 예요. 화면에 `<div>` 같은 흔적을 남기지 않는 투명 포장지예요. 확인했으면 다시 `<div>` 와 `</div>` 로 돌려 두세요. (Step 6에서 이 `<div>`에 클래스를 붙일 거예요.)

> 💡 오류 창은 **고치고 저장하면 저절로 사라져요.** 브라우저 화면이 하얗게만 보이고 오류 창이 없으면, `npm run dev`가 켜진 **터미널**에도 같은 오류가 찍혀 있으니 확인하세요.

### 💡 왜 하나로 감싸야 할까?

⏱ 강사 설명 2분

JSX는 결국 JavaScript **값 하나**로 바뀌어요. 함수는 값을 **하나만** 돌려줄 수 있죠. 그래서 여러 태그를 돌려주려면 하나로 묶어야 해요.

### 📷 사진 파일 준비하기 (Step 6 전에 한 번만)

⏱ 훈련생 실습 12분

Step 6부터 사진을 넣어요. 사진 파일을 내 프로젝트로 먼저 복사해 둡니다.

1. VS Code 탐색기에서 `day11-profile/public/` 폴더에 마우스 오른쪽 클릭 → **New Folder…** → `images` 라고 이름 짓기.
2. 윈도우 파일 탐색기로 강의 자료의 `docs/shared/images/` 폴더를 열고, **`landscape.jpg`** 와 **`profile-1.jpg`** 두 파일을 방금 만든 `public/images/` 안으로 복사합니다. (VS Code 탐색기의 `images` 폴더 위로 끌어다 놓아도 돼요.)

```
day11-profile/
├─ public/
│  ├─ images/            ← 새로 만든 폴더
│  │  ├─ landscape.jpg   ← Step 6~7 풍경 사진
│  │  └─ profile-1.jpg   ← Step 8~9 프로필 사진
│  ├─ favicon.svg
│  └─ icons.svg
└─ src/ ...
```

> 💡 **왜 `public` 에 넣고, 주소는 `/images/...` 일까?**
> `public/` 폴더에 넣은 파일은 Vite가 **사이트 맨 위(루트) 주소**에 그대로 내놓아요. 그래서 `public/images/profile-1.jpg` 파일은 브라우저에서 `http://localhost:5173/images/profile-1.jpg` 로 열려요. 코드에는 앞부분(`http://localhost:5173`)을 빼고 **`/images/profile-1.jpg`** 처럼 `/` 로 시작하게 써요. 주소에 `public` 은 **쓰지 않아요.**
>
> 확인해 보기: 개발 서버가 켜진 상태에서 브라우저 주소창에 `http://localhost:5173/images/landscape.jpg` 를 쳐 보세요. 사진이 바로 보이면 제자리에 잘 넣은 거예요. 사진 대신 내 React 화면이 나오면 파일이 없거나 이름이 틀린 거예요. (Vite 개발 서버는 없는 파일을 물으면 `index.html` 을 대신 보내 줘요.)
>
> ⚠️ 주소에 `/public/images/...` 처럼 `public` 을 넣으면 개발 중에는 사진이 보여도 터미널에 노란 경고 `Files in the public directory are served at the root path.` 가 뜨고, 나중에 `npm run build` 로 만든 결과물(`dist/`)에는 `public` 폴더가 없어서 사진이 깨져요.

### ✍️ 따라 치기 — Step 6. className과 닫는 태그

⏱ 훈련생 실습 10분

`src/App.tsx` 의 `return (` 안을 아래처럼 고칩니다. `<div>` 에 `className="box"` 를 붙이고, `<p>` 아래에 `<img />` 를 추가해요.

```tsx
    <div className="box">                       {/* ← className 추가 */}
      <h1>안녕, React!</h1>
      <p>오늘은 JSX를 배워요.</p>
      <img src="/images/landscape.jpg" alt="풍경 사진" />  {/* ← 새로 추가 */}
    </div>
```

> `{/* ← ... */}` 표시는 설명용이에요. 치지 않아도 됩니다.

`src/index.css` 에는 아래를 칩니다. (className이 제대로 붙었는지 눈으로 확인하는 점선 테두리예요.)

```css
.box {
  padding: 20px;
  border: 2px dashed #aa3bff;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

보라색 **점선 테두리** 안에 제목, 문장, 풍경 사진이 보여요. (사진 대신 `풍경 사진` 글자만 보이면 사진 파일을 못 찾은 거예요. `alt` 덕분에 글자라도 나와요. 바로 위 "사진 파일 준비하기"대로 `public/images/landscape.jpg` 가 있는지, 파일 이름이 맞는지 확인하세요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `className="box"` | HTML의 `class`. JS에서 `class`는 이미 다른 뜻으로 쓰는 단어라 이름이 달라요 (Day 05의 `element.className`과 같은 이름) |
| `<img ... />` | 닫는 태그가 없는 태그는 끝에 `/` 를 붙여 **스스로 닫아요.** `<br />`, `<input />` 도 마찬가지 |

### 💥 일부러 틀려 보기 (두 가지)

⏱ 훈련생 실습 4분

1. `<img ... />` 끝의 `/` 를 지우고 저장해 보세요.
   ```
   [PARSE_ERROR] Expected corresponding JSX closing tag for 'img'.
   ```
   "img 를 열었으면 닫는 태그가 있어야 해요"라는 뜻이에요. 다시 `/` 를 붙여 두세요.
2. `className` 을 `class` 로 바꾸고 저장한 뒤, **F12 → Console** 을 보세요.
   ```
   Invalid DOM property `class`. Did you mean `className`?
   ```
   점선은 그대로 보이지만 콘솔이 "`className` 쓰려던 거죠?"라고 알려 줘요. 화면이 된다고 넘어가지 말고 **콘솔 빨간 글씨가 0개**가 되게 고치는 습관을 들이세요. 다시 `className` 으로 고쳐 두세요.
   (이 실수는 Step 10의 `npm run build` 타입 검사에서도 `Property 'class' does not exist on type ... Did you mean 'className'?` 로 잡혀요.)

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `index.css` 의 `.box` 에서 `#aa3bff` 를 `#ff3b30` 으로 바꾸면 테두리가 무슨 색이 될까요? (빨간색)
- `<img ... />` 아래에 `<br />` 와 `<input placeholder="이름" />` 을 추가해 보세요. 둘 다 `/>` 로 닫아야 해요.

### ✍️ 따라 치기 — Step 7. 중괄호 {} 안에 JS 쓰기

⏱ 훈련생 실습 11분

`src/App.tsx` 의 `function App() {` 바로 아래, **`return (` 위에** 변수 두 개를 만듭니다.

```tsx
function App() {
  const userName: string = '민지';   // ← 새로 추가
  const ruleCount: number = 3;       // ← 새로 추가

  return (
```

> 변수 이름 뒤의 `: string`, `: number` 는 처음 보죠? **타입 표기**예요. 이 Step 아래 "TypeScript 첫걸음"에서 설명해요. 일단 그대로 쳐 보세요.

그리고 `return (` 안의 `<h1>`, `<p>` 를 아래처럼 고치고 두 줄을 더해요. (`<img />` 는 Step 6 그대로)

```tsx
      <h1>안녕, {userName}님!</h1>
      <p>지금까지 배운 JSX 규칙: {ruleCount}개</p>
      <p>이번 Step까지 배우면 {ruleCount + 1}개</p>
      <p>{`${userName}님의 React 첫날`}</p>
      {/* JSX 안의 주석은 이렇게 중괄호와 함께 써요 */}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

저장하기 전에, 화면에 나올 네 줄을 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
안녕, 민지님!
지금까지 배운 JSX 규칙: 3개
이번 Step까지 배우면 4개
민지님의 React 첫날
```
주석 줄은 화면에 안 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `{userName}` | 중괄호 = "여기부터는 JavaScript!" 변수 값 `'민지'`가 들어가요 |
| `{ruleCount + 1}` | 중괄호 안에서는 **계산**도 돼요 → `4` |
| ``{`${userName}님의 ...`}`` | Day 03의 **템플릿 리터럴**도 그대로 쓸 수 있어요 |
| `{/* ... */}` | JSX 태그 사이의 주석. `//` 를 쓰면 글자 그대로 화면에 나와 버려요 |

> 💡 중괄호 안에는 **값이 되는 것**(변수, 계산, 함수 호출)만 넣을 수 있어요. `if`, `for` 같은 문장은 못 넣어요. 조건에 따라 보여 주는 법은 Day 14에서 배워요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 7의 `const userName: string = '민지';` 에서 `'민지'` 를 여러분 이름으로 바꿔 보세요. 화면의 **두 군데**(`안녕, ○○님!`, `○○님의 React 첫날`)가 한꺼번에 바뀌죠? 데이터를 한 곳에서만 고치면 되는 게 변수의 힘이에요.
- `<img ... />` 의 `alt="풍경 사진"` 을 ``alt={`${userName}님이 고른 풍경 사진`}`` 으로 바꿔 보세요. **속성값에도** `{}` 를 쓸 수 있어요. 이때는 따옴표 `"` 없이 `alt={...}` 처럼 써요.

### 🧩 TypeScript 첫걸음 — 타입 표기

⏱ 강사 설명 6분

JS 단원에서는 `const ruleCount = 3;` 처럼 썼죠. Step 7에서는 `const ruleCount: number = 3;` 처럼 이름 뒤에 **`: 타입`** 을 붙였어요. "이 상자에는 **숫자만** 넣어요"라는 약속이에요. Figma에서 텍스트 속성에는 글자만, 불리언 속성에는 켬/끔만 넣는 것과 비슷해요.

| 코드 | 뜻 |
|---|---|
| `const userName: string = '민지';` | `userName` 상자에는 **글자(string)** 만 |
| `const ruleCount: number = 3;` | `ruleCount` 상자에는 **숫자(number)** 만 |
| (참고) `: boolean` | 참/거짓(`true`/`false`)만. Day 13에서 써요 |

타입 부분(`: string`)은 **실행할 때 지워져요.** 브라우저가 실제로 실행하는 건 JS 단원에서 배운 코드 그대로예요. 타입은 "실행 전에 실수를 찾아 주는 설명서"예요.

### 💥 일부러 틀려 보기 — 타입 오류

⏱ 훈련생 실습 4분

Step 7의 `const ruleCount: number = 3;` 에서 `3` 을 따옴표로 감싸 `'3'` 으로 바꾸고 저장해 보세요.

```tsx
  const ruleCount: number = '3';
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

브라우저 화면의 `이번 Step까지 배우면 {ruleCount + 1}개` 줄은 어떻게 나올까요? 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 4분

브라우저에는 **오류 창이 안 뜨고**, 이렇게 나와요.
```
이번 Step까지 배우면 31개
```
글자 `'3'` 에 `1` 을 더하면 JS는 글자를 이어 붙여 `'31'` 을 만들어요(Day 01에서 본 글자 + 숫자). 화면은 멀쩡히 떠서 실수를 놓치기 쉬워요.

> ⚠️ `npm run dev`(개발 서버)는 빠르게 보여 주려고 **타입 검사를 하지 않아요.** 타입 부분을 지우고 바로 실행해요. 타입 검사는 `npm run build` 가 해요. (VS Code 편집기에서도 그 줄에 빨간 밑줄로 보일 수 있어요.)

개발 서버는 그대로 두고, 터미널 오른쪽 위 **`+`** 로 새 터미널을 열어 아래를 칩니다. (새 터미널은 `react-basic` 에서 열리니 먼저 `cd day11-profile`)

```bash
cd day11-profile
npm run build
```

```
src/App.tsx:3:9 - error TS2322: Type 'string' is not assignable to type 'number'.

3   const ruleCount: number = '3';
          ~~~~~~~~~


Found 1 error in src/App.tsx:3
```

**TS 오류 읽는 법** — 앞에서부터 네 조각으로 나눠 읽어요.

| 조각 | 뜻 |
|---|---|
| `src/App.tsx:3:9` | **어디서?** `src/App.tsx` 의 **3번째 줄, 9번째 칸** (Step 5의 JSX 오류와 같은 `파일:줄:칸` 모양) |
| `error TS2322` | **오류 번호.** `TS2322` = "타입이 안 맞아요". 번호로 검색하면 같은 오류를 겪은 사람들의 글이 나와요 |
| `Type 'string' is not assignable to type 'number'.` | **설명.** "string(글자)을 number(숫자) 자리에 넣을 수 없어요" |
| `~~~~~~~~~` | 문제가 있는 곳에 물결 밑줄 |

> 💡 다른 도구(자동 검사 기록 등)에서는 같은 오류가 `src/App.tsx(3,9): error TS2322: ...` 처럼 **괄호 모양**으로 보이기도 해요. 뜻은 똑같아요(3번째 줄, 9번째 칸).

`'3'` 을 다시 `3` 으로 고치고 `npm run build` 를 한 번 더 쳐 보세요. 오류 대신 `✓ built in ...` 이 나오면 통과예요. (`npm run build` 가 하는 일은 Step 10에서 자세히 봐요.)

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `const userName: string = '민지';` 의 `'민지'` 를 따옴표 없는 숫자 `7` 로 바꾸고 `npm run build` 를 쳐 보세요. 이번엔 어떤 오류일까요? → `Type 'number' is not assignable to type 'string'.` (반대 방향이에요) 확인했으면 `'민지'` 로 돌려 두세요.

---

## 6. 정적 프로필 카드 만들기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 7분 · 훈련생 실습 총 51분 (합계 58분)

이제 배운 규칙을 모아 프로필 카드를 만들어요. "정적"은 아직 **눌러도 바뀌지 않는** 화면이라는 뜻이에요. (움직이는 건 Day 13!)

### ✍️ 따라 치기 — Step 8. 프로필 카드 만들기

⏱ 훈련생 실습 18분

`src/App.tsx` 의 `function App() { ... }` 를 **통째로 지우고** 새로 씁니다. 먼저 데이터(변수)부터.

```tsx
function App() {
  const name = '김민지';
  const job = 'UI/UX 디자이너';
  const career = 2;
  const email = 'minji@example.com';
  const imageUrl = '/images/profile-1.jpg';
```

이어서 **바로 아래에** 화면 모양(JSX)의 앞부분을 칩니다.

```tsx
  return (
    <div className="profile-card">
      <img className="profile-image" src={imageUrl} alt={`${name} 프로필 사진`} />
      <h1 className="profile-name">{name}</h1>
      <p className="profile-job">{job}</p>
```

이어서 **바로 아래에** 나머지를 칩니다. 마지막 `}` 는 `function App() {` 를 닫는 괄호예요.

```tsx
      <p className="profile-career">
        경력 {career}년 차 · 내년이면 {career + 1}년 차
      </p>
      <a className="profile-email" href={`mailto:${email}`}>
        {email}
      </a>
    </div>
  );
}
```

맨 아래 `export default App;` 은 그대로 있어야 해요. 마지막으로 `src/index.css` 의 `.box { ... }` 를 **지웁니다**. (이제 안 써요.)

> 💡 **이번에는 `: string` 을 안 적었어요. 괜찮을까요?** 네! TypeScript는 처음값을 보고 타입을 **알아서 정해요.** 이걸 **추론**이라고 해요. `const career = 2;` 는 숫자, `const name = '김민지';` 는 글자로 정해져요. 그래서 실무 코드에서는 처음값이 있으면 타입을 거의 안 적어요. 우리도 앞으로 그렇게 하고, **처음값만으로 알 수 없을 때**(Day 12의 props, Day 16의 빈 배열 등)만 적어요.
> VS Code에서 `career` 이름 위에 마우스를 올려 보면 TS가 정한 타입이 보여요. `const` 는 값이 바뀌지 않으니 `2` 처럼 **값 그대로** 보일 수 있어요(정확히 2인 숫자라는 뜻).

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

저장하기 전에, 경력 문장(`<p className="profile-career">`)이 화면에 정확히 어떻게 나올지 적어 보세요. (힌트: `career` 는 2)

### 🔍 결과 확인

⏱ 훈련생 실습 2분

아직 스타일이 없어서 밋밋하지만, 위에서부터 **사진 → 김민지(큰 제목) → UI/UX 디자이너 → 경력 2년 차 · 내년이면 3년 차 → minji@example.com(파란 링크)** 순서로 보이면 성공.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `src={imageUrl}` | 속성값에 변수 넣기. 따옴표 없이 `{}` |
| ``href={`mailto:${email}`}`` | 글자와 변수를 섞을 때는 `{}` 안에 템플릿 리터럴 |
| `mailto:` | 누르면 메일 앱을 여는 링크 주소 형식 (HTML 그대로) |

### ✍️ 따라 치기 — Step 9. 프로필 카드 꾸미기

⏱ 훈련생 실습 23분

`src/index.css` 에 아래를 칩니다. (CSS는 이미 배운 문법이라 설명은 생략해요.)

```css
body {
  margin: 0;
  font-family: 'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  background: #f5f5f7;
  color: #1d1d1f;
}
```

이어서 **바로 아래에** 카드와 사진 스타일을 칩니다.

```css
.profile-card {
  width: 280px;
  margin: 60px auto;
  padding: 32px 24px;
  text-align: center;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 8%);
}
```

```css
.profile-image {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  background: #e5e5ea;
}
```

마지막으로 글자 스타일을 칩니다.

```css
.profile-name { margin: 16px 0 4px; font-size: 22px; }

.profile-job { margin: 0; color: #6e6e73; }

.profile-career { margin: 12px 0; font-size: 14px; }

.profile-email { font-size: 14px; color: #0071e3; text-decoration: none; }
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

회색 배경 가운데에 흰 카드, 동그란 사진, 가운데 정렬된 이름·직무·경력, 파란 이메일 링크가 보여요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`App.tsx` 는 **무엇을** 보여 줄지(구조와 데이터), `index.css` 는 **어떻게** 보일지(모양)를 맡아요. HTML과 CSS를 나눴던 것과 같은 생각이에요. 클래스 이름은 Figma 레이어 이름처럼 `profile-name` 같이 **뜻이 보이게** 지어요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 8의 `const career = 2;` 에서 `2` 를 `5` 로 바꾸면 경력 문장은 어떻게 될까요? → `경력 5년 차 · 내년이면 6년 차`
- `index.css` 의 `.profile-image` 에서 `border-radius: 50%;` 를 `12px` 로 바꾸면? → 동그라미가 모서리 둥근 사각형이 돼요.

---

## 7. 타입 검사하고 빌드하기

> ⏱ [둘째 날 2교시] 강사 설명 총 5분 · 훈련생 실습 총 8분 (합계 13분)

### ✍️ 따라 하기 — Step 10. npm run build 로 마무리 검사

⏱ 훈련생 실습 5분

회차가 끝날 때마다 하는 **마무리 검사**예요. 개발 서버 터미널은 그대로 두고, Step 7에서 연 **두 번째 터미널**(줄 앞에 `day11-profile` 이 보이는 곳)에 칩니다.

```bash
npm run build
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
> day11-profile@0.0.0 build
> tsc -b && vite build

vite v8.3.8 building client environment for production...
transforming...
✓ 16 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.46 kB │ gzip:  0.31 kB
dist/assets/index-○○○○.css        1.06 kB │ gzip:  0.48 kB
dist/assets/index-○○○○.js       220.68 kB │ gzip: 69.14 kB

✓ built in 1.26s
```
마지막에 **`✓ built in`** 이 나오면 통과예요. (크기·시간 숫자와 파일 이름의 `○○○○` 부분은 컴퓨터와 코드에 따라 달라요.) 왼쪽 탐색기에 `dist/` 폴더가 새로 생겨요. 배포할 때 쓰는 결과물이라 지금은 열어 보지 않아도 돼요. `.gitignore` 에 `dist` 가 있어서 Git에도 안 올라가요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `tsc -b` | **1단계: 타입 검사.** TypeScript 검사기(`tsc`)가 모든 `.ts`/`.tsx` 파일의 타입을 확인해요. 오류가 있으면 여기서 멈춰요 |
| `&&` | "앞이 성공하면 뒤를 실행" (Day 02의 "그리고" `&&` 와 같은 생각) |
| `vite build` | **2단계: 결과물 만들기.** 타입이 통과해야 `dist/` 를 만들어요 |

> 💡 **개발 서버 vs 빌드**: `npm run dev` 는 빨리 보여 주는 게 일이라 타입을 검사하지 않고, `npm run build` 는 꼼꼼히 검사해요. 그래서 **회차 끝, 커밋하기 전에 `npm run build` 로 확인**하는 습관을 들여요. 배포할 때(Day 24)도 이 검사를 통과해야 올라가요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 100분

### 기본 과제 — 나만의 프로필 카드

⏱ 훈련생 실습 63분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더는 **그대로 실행되는 Vite 프로젝트**예요.

1. VS Code **File → Open Folder…** 로 `exercises/` 폴더를 엽니다.
2. 터미널(**Terminal → New Terminal**)에서 `npm install` → `npm run dev` 를 칩니다.
3. `src/App.tsx` 의 **TODO** 를 순서대로 채웁니다. (CSS는 `src/index.css`에, 사진은 `public/images/profile-1.jpg` 에 준비돼 있어요. 사진 주소는 `'/images/profile-1.jpg'`.)
   `// TODO` 와 `{/* TODO */}` 는 주석이에요. 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

할 일 요약:
1. 이름·직무·경력 연수·이메일·사진 주소를 `const` 변수 5개로 만들기 (이름 뒤에 `: string`, `: number` 타입 붙이기)
2. `<img />` 로 사진 넣기 (`className`, `src`, `alt` 는 템플릿 리터럴, 스스로 닫기)
3. 이름은 `<h1>`, 직무는 `<p>` 에 `{}` 로 넣기
4. `경력 ○년 차 · 내년이면 ○년 차` 문장을 `{}` 계산으로 만들기
5. `mailto:` 이메일 링크 만들기
6. **먼저 `</div>` 아래의 `// TODO 6` 주석 네 줄을 지운 뒤**, 카드 **밖**에 `<p className="card-footer">` 를 추가하고, 나는 오류를 읽고 `<> </>` 로 고치기 (주석을 남긴 채 `<> </>` 로 감싸면 `// ...` 글자가 화면에 그대로 나와요)

### 도전 과제 — 포트폴리오 표지 카드

⏱ 훈련생 실습 17분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 정보를 **객체 하나**에 담고 `{cover.title}` 처럼 꺼내 쓰기
- 버튼처럼 보이는 링크 2개, 클래스 이름과 CSS 직접 정하기

다 했으면 `exercises/` 터미널에서 **`npm run build`** 로 마무리 검사를 하세요. `✓ built in` 이 나오면 통과예요. (TODO 1만 하고 아직 변수를 안 쓴 상태라면 `'myName' is declared but its value is never read.` 오류가 나요. 아래 오류 표 참고)

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev` 로 바로 실행). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — Claude Code 시작 — CLAUDE.md 만들기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **Claude Code란?** 프로젝트 폴더를 **직접 읽고, 파일을 고치고, 명령(빌드 등)을 실행**하는 AI 에이전트예요. 대화형 AI와 달리 붙여 넣지 않아도 되는 대신, 사람이 **계획 승인·diff 읽기·검증**을 맡아요.
>
> - **설치(수업 전 숙제)**: PowerShell에서 `irm https://claude.ai/install.ps1 | iex` (Mac: `curl -fsSL https://claude.ai/install.sh | bash`) → **새 터미널**을 열고 `claude --version` 으로 확인 → `claude` 를 실행해 로그인. **무료 플랜에는 Claude Code가 없어요** → [플랜 추천](../../docs/AI-실무-설계.md#플랜-추천)
>
> - **수업은 터미널 기준**이에요. VS Code 확장도 있지만 모드 바꾸기·되돌리기·플러그인 화면이 달라서, 수업 명령(`Shift+Tab`, `/rewind`, `/plugin`, `claude mcp add`)은 **VS Code 터미널의 `claude`** 에서 해요.
>
> - Claude Code는 내가 연 **폴더의 파일 내용을 읽어 서버로 보내요.** 비밀 키가 든 폴더에서는 Day 22에서 배우는 권한 설정을 먼저 해요.
>
> - **CLAUDE.md란?** 프로젝트 규칙·자주 쓰는 명령을 적어 두는 안내 파일이에요. Claude Code가 세션마다 읽어요. 단, **강제 설정이 아니라 "맥락"** 이라 꼭 지켜야 하는 규칙은 나중에 권한 설정(Day 22)·훅(Day 24)으로 막고, R03에서 팀 설정으로 묶어요.
>
> - 자세한 표: [기능 사전](../../docs/AI-실무-설계.md#claude-code-기능-사전-수업에서-쓰는-것만)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **/init 으로 CLAUDE.md** 만들고 직접 다듬기 |

1. **맥락 주기**: VS Code에서 오늘 프로젝트 폴더(`day11-profile`)를 열고, 터미널(`Ctrl + ``)에서 `claude` 를 실행해요. **설치·로그인은 수업 전에 끝내 둬요**(아래 💡 설치).
2. **요청(사양)**: 아래 순서대로 **한 칸씩** 입력해요.

   1) 먼저 이것만 입력하고 끝날 때까지 기다려요.

   ```text
   /init
   ```

   2) 끝나면 만들어진 `CLAUDE.md` 를 VS Code에서 열고, 맨 아래에 **직접** 쳐서 추가해요.

   ```markdown
   ## 수업 규칙
   - 이 프로젝트는 수업용. TypeScript, 함수 컴포넌트만.
   - 파일을 바꾸기 전에 계획을 먼저 보여 줘.
   - 끝나면 npm run build 로 확인.
   ```

3. **검증**: CLAUDE.md 를 **한 줄씩 읽고** 틀린 설명(없는 명령 등)을 고쳐요. 이 파일은 git에 커밋해 팀과 나눌 수 있어요.
4. **기록**: AI 사용 기록 + 커밋 메시지에 "CLAUDE.md 추가"를 적어요.

> 🧩 **안 될 때**: 플랜이 없어 Claude Code를 못 쓰면, 강사 화면의 `/init` 결과를 보고 **CLAUDE.md 를 손으로 똑같이 만들어요.** 검증(한 줄씩 읽고 틀린 곳 고치기)은 똑같이 하고, 기록에 "강사 시연 관찰"이라고 적어요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `node` 를 찾을 수 없다는 메시지 (PowerShell: `'node' 용어가 cmdlet, 함수, ... 이름으로 인식되지 않습니다`) | Node.js 미설치, 또는 설치 전에 켜 둔 VS Code | 설치 확인 후 **VS Code를 완전히 껐다 켜기** |
| PowerShell 터미널에서 `...npm.ps1 파일을 로드할 수 없습니다` 처럼 스크립트 실행이 막혔다는 빨간 글씨 | PowerShell 실행 정책이 스크립트를 막음 | Step 1 아래 안내대로 `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` (공용 PC는 강사 확인), 또는 기본 터미널을 **Git Bash** 로 바꾸기 |
| `npm error enoent Could not read package.json` | 프로젝트 폴더 **밖**에서 `npm install`/`npm run dev` 를 침 | `cd day11-profile` 로 들어간 뒤 다시 |
| `npm run build`: `error TS2322: Type 'string' is not assignable to type 'number'.` (화면은 나옴) | `: number` 상자에 `'3'` 같은 글자를 넣음 | 따옴표를 빼서 숫자로, 또는 타입을 값에 맞게 |
| `npm run build`: `error TS2322: Type '{ class: string; ... }' is not assignable to type ...` / `Property 'class' does not exist on type ... Did you mean 'className'?` | `class=` 를 씀 | `className=` 으로 |
| `npm run build`: `error TS6133: 'myName' is declared but its value is never read.` | 변수를 만들어 놓고 아직 JSX에서 안 씀 (우리 설정은 안 쓰는 변수도 오류로 알려 줘요) | 그 변수를 `{myName}` 처럼 쓰거나, 필요 없으면 지우기 |
| `npm run build`: `error TS2552: Cannot find name 'userNmae'. Did you mean 'userName'?` | 변수 이름 오타 | `Did you mean` 뒤의 이름으로 고치기 |
| `[PARSE_ERROR] Adjacent JSX elements must be wrapped in an enclosing tag.` (**화면 전체 멈춤**) | return 안 맨 바깥 태그가 둘 이상 | `<div>` 나 `<> </>` 로 감싸기 |
| `[PARSE_ERROR] Expected corresponding JSX closing tag for 'img'.` (**화면 전체 멈춤**) | `<img>`, `<input>`, `<br>` 를 안 닫음 | `<img />` 처럼 `/>` 로 닫기 |
| 콘솔: ``Invalid DOM property `class`. Did you mean `className`?`` (화면은 나옴) | `class=` 를 씀 | `className=` 으로 |
| 화면에 `{userName}` 이 아니라 `userName` 글자가 그대로 나옴 | 중괄호를 빼먹음 | `{userName}` |
| 화면이 하얗고 오류 창도 없음 | 문법 오류 상태에서 새로고침함, 또는 저장 안 함 | `npm run dev` 터미널의 빨간 글씨 확인, `Ctrl + S`, 고친 뒤 새로고침 |
| 사진 자리에 `alt` 글자(`풍경 사진` 등)나 깨진 그림 표시만 보임. F12 → **Network** 탭을 열고 새로고침 → 그 사진 이름을 눌러 응답(Response)을 보면 사진 대신 `<!doctype html>` 로 시작하는 글자가 와 있어요. (없는 파일을 물으면 Vite 개발 서버가 `index.html` 을 대신 보내요. 그래서 404 대신 이렇게 보여요) | 사진 파일을 못 찾음: `public/images/` 가 아닌 곳에 넣었거나(예: `src/images/`), 파일 이름이 다름(`profile1.jpg`, `.png` 등) | `public/images/` 안에 `docs/shared/images/` 의 파일이 **같은 이름**으로 있는지 확인. 주소는 `/images/파일이름.jpg` |
| 브라우저에서 `localhost에서 연결을 거부했습니다` 같은 연결 오류 | 개발 서버가 꺼져 있음 | 프로젝트 폴더에서 `npm run dev` |
| `git commit` 때 `Author identity unknown` … `*** Please tell me who you are.` | 이 PC에 내 이름·이메일이 설정되어 있지 않음 (공용 PC에서 지난 수업 끝에 지운 경우 등) | Day 09 Step 2대로 `git config --global user.name "..."`, `git config --global user.email "noreply주소"` 실행 후 다시 커밋 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `node -v`, `npm -v` 로 버전을 확인할 수 있다
- [ ] `npm create vite@latest` → `npm install` → `npm run dev` 순서를 안다
- [ ] `index.html` → `main.tsx` → `App.tsx` 로 화면이 이어지는 흐름을 설명할 수 있다
- [ ] `: string`, `: number` 타입 표기와 **추론**(안 적어도 TS가 정함)의 차이를 말할 수 있다
- [ ] TS 오류에서 `파일:줄:칸`, `TS번호`, 설명을 나눠 읽을 수 있다
- [ ] `npm run build` 가 타입 검사(`tsc -b`) 후 결과물을 만든다는 것을 알고, 통과(`✓ built in`)를 확인할 수 있다
- [ ] JSX 규칙 4가지를 지킬 수 있다 (하나의 부모, `className`, `/>`, `{}`)
- [ ] 개발 서버를 `Ctrl + C` 로 끄고 다시 켤 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day11-profile` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `day11-profile/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 📌 **커밋 메시지 약속 (Day 27 팀 규칙 다시 보기)** — 메시지 앞에 "무슨 종류의 변경인지" 짧은 이름표를 붙여요. 나중에 기록(`git log`)만 봐도 무엇을 했는지 한눈에 보여요. React 실습은 오늘부터 매번 이렇게 커밋해요.
>
> | 이름표 | 뜻 | 예 |
> |---|---|---|
> | `feat:` | 기능 추가 (feature) | `feat: 프로필 카드 만들기` |
> | `fix:` | 고침 (오류 수정) | `fix: 이메일 링크 오타 고침` |
> | `style:` | 모양만 바꿈 (CSS, 들여쓰기) | `style: 카드 그림자 조정` |
> | `docs:` | 문서 (README 등) | `docs: README에 실행 방법 추가` |

> 💡 **학원 공용 PC라면** 시작 전에 터미널에서 `git config user.email` 을 쳐 보세요. 내 noreply 이메일이 나오면 그대로 진행하고, **아무것도 나오지 않으면**(Day 09 수업 끝에 지웠다면) Day 09 Step 2(내 이름과 이메일 등록하기)를 다시 한 뒤 시작합니다.

**0. 마무리 검사** — 커밋 전에 Step 10처럼 `npm run build` 가 통과하는지 확인해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 새 터미널은 VS Code로 연 폴더인 `react-basic` 에서 열려요. **먼저 프로젝트 폴더로 들어갑니다.**

```bash
cd day11-profile
git init
git add .
git commit -m "feat: Vite로 React 시작, 정적 프로필 카드"
```

- 줄 앞에 `day11-profile` 가 보이는 상태에서 `git init` 을 쳐야 해요. 실수로 `react-basic` 에서 `git init` 했다면 Day 09 "자주 나는 오류" 표에서 **엉뚱한 폴더에서 `git init` 했을 때**(그 폴더의 숨긴 `.git` 폴더 하나만 지우기) 해결법을 강사와 함께 따라 하세요.
- `git add .` 할 때 `warning: in the working copy of '...', LF will be replaced by CRLF` 같은 경고가 여러 줄 나올 수 있어요. Windows의 줄바꿈 방식 안내일 뿐이라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — Day 10에서 한 것처럼 GitHub에서 **New repository** → 이름 `day11-profile` → **Add a README file(README 추가) 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/day11-profile.git
git branch -M main
git push -u origin main
```

- `git branch -M main` 은 "지금 브랜치 이름을 **main 으로 확실히 맞추기**"예요. 이미 main 이면 아무 일도 안 해요. (GitHub 안내 화면에도 나오는 줄이에요.)

GitHub 저장소 페이지를 새로고침해서 `src`, `package.json` 등이 보이고 **`node_modules` 는 없으면** 성공!

> 오늘 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push` 세 줄이면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 프로필 카드는 `App` 하나에 전부 들어 있었죠. 팀원 4명의 카드를 만들려면 같은 코드를 4번 복사해야 할까요?
다음 시간에는 Figma의 **컴포넌트와 인스턴스**처럼, 카드 하나를 **컴포넌트**로 만들고 **props** 로 내용만 바꿔 여러 번 쓰는 법을 배웁니다.
