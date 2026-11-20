# Day 21. Next.js 시작 — 폴더가 곧 주소가 되는 React

> 📅 과정 125~126일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 94분 · 훈련생 실습 총 306분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> React(Vite)가 **부품 상자**라면, Next.js는 부품 상자에 **페이지 구조·이미지·글꼴·배포 설정까지 갖춘 작업 템플릿**이에요.
> 오늘은 폴더 하나를 만들 때마다 페이지가 하나씩 생기는 경험을 해 보고, 포트폴리오 사이트의 뼈대(Home / About / Projects)를 세웁니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

> 📘 Next.js도 Day 11부터 쓴 **TypeScript**(`.tsx`)로 만들어요. 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `create-next-app`으로 Next.js 프로젝트를 만들고 `npm run dev`로 띄울 수 있다.
- [ ] `app/` 안에 폴더와 `page.tsx`를 만들어 새 주소(페이지)를 추가할 수 있다.
- [ ] `layout.tsx`로 모든 페이지에 공통 메뉴를 넣고, `Link`로 페이지 사이를 이동할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| Next.js (넥스트제이에스) | React로 웹사이트를 만들 때 필요한 것(페이지 주소, 이미지 최적화, 배포 준비 등)을 미리 갖춰 둔 **프레임워크** |
| 프레임워크 (Framework) | "이 폴더에 이 이름으로 두면 알아서 해 줄게" 하는 **정해진 틀**. 규칙을 지키면 많은 일을 대신 해 준다 |
| 라우트 / 라우팅 (Route / Routing) | 주소(`/about`)와 화면을 짝지어 주는 것. Day 17의 React Router가 하던 일 |
| 파일 기반 라우팅 | 코드로 주소 목록을 적지 않고, **폴더 이름이 곧 주소**가 되는 방식 |
| App Router (앱 라우터) | `app/` 폴더를 쓰는 Next.js의 현재 방식. 옛날 방식(`pages/` 폴더, Pages Router)도 있지만 이 수업은 App Router만 쓴다 |
| `page.tsx` | "이 주소에서 보여 줄 화면" 파일. 이 이름이어야만 페이지가 된다 |
| `layout.tsx` | 여러 페이지를 **감싸는 공통 틀**(헤더·푸터 등) 파일 |
| `children` (칠드런) | layout이 감싸는 "안쪽 내용". 지금 주소의 `page.tsx` 화면이 이 자리에 들어온다 |
| `Metadata` (메타데이터 타입) | 탭 제목·설명을 적는 객체의 **모양 설명서**. Next.js가 만들어 둔 타입이라 `import type { Metadata } from 'next'` 로 가져온다 |
| `LayoutProps<'/'>` | "주소 `/` 의 layout이 받는 값(`children` 등)"을 나타내는 타입. Next.js가 `npm run dev`·`build` 때 자동으로 만들어 줘서 따로 import 하지 않아도 된다 |
| `Link` (링크) | Next.js가 주는 `<a>` 대신 쓰는 이동 컴포넌트. 페이지 전체를 새로 받지 않고 바뀐 부분만 바꾼다 |
| 개발 서버 (Dev server) | `npm run dev`로 켜는 "내 컴퓨터 안의 작은 웹 서버". 저장하면 화면이 바로 바뀐다 |
| `localhost:3000` | "내 컴퓨터(localhost)의 3000번 문(포트)"으로 들어가라는 주소 |
| `npx` | 패키지를 설치하지 않고 한 번만 내려받아 실행하는 명령 (`npm`과 함께 설치돼 있다) |
| 404 | "그런 페이지는 없어요" 라는 뜻의 번호 |
| `@/` | "프로젝트 맨 위 폴더부터"라는 뜻의 줄임 주소. `@/components/Header` = `프로젝트/components/Header.tsx` |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

0. 강의 자료 폴더에서 오늘 자료는 `05-nextjs/day21-next-start/` 안에 있어요. `examples/`(완성본), `exercises/`(과제 파일), `solutions/`(정답)를 수업 중에 씁니다.
1. **Node.js 버전 확인** — VS Code 메뉴 **Terminal → New Terminal**(단축키 ``Ctrl + ` ``)을 열고 아래를 칩니다.
   ```bash
   node -v
   ```
   `v20.9.0` 이상(예: Day 11에 설치한 LTS `v26.x`)이면 됩니다. Day 17에서 `v22.22` 이상인지 이미 확인했어요. 더 낮으면 Day 11에서 설치한 방법대로 nodejs.org에서 **LTS** 버전을 다시 설치하세요. (Next.js 16은 Node.js 20.9 이상이 필요해요.)
2. 바탕화면(또는 수업 폴더)에 `next-course` 폴더를 새로 만들고, VS Code **File → Open Folder…** 로 엽니다.
   > ⚠️ 이 폴더가 **이미 Git 저장소 안**(예: 예전에 `git init` 한 수업 폴더 안)이면 안 돼요. 오늘 만들 프로젝트가 자기만의 저장소를 갖도록, Git과 상관없는 새 폴더에서 시작하세요.
3. VS Code 아래쪽 터미널이 `...\next-course>` 에 있는지 확인합니다.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. Next.js는 왜 쓸까?

> ⏱ [첫날 1교시] 강사 설명 9분

### 개념 이해

⏱ 강사 설명 9분

Day 11~20에서 Vite로 React 앱을 만들 때, 페이지를 늘리려면 React Router를 설치하고 `<Route path="/about" ...>` 처럼 **주소 목록을 코드로** 적었죠. Next.js는 이런 "웹사이트에 꼭 필요한 일"을 규칙으로 정해 두고 대신 해 줍니다.

| 하고 싶은 일 | React + Vite (Day 11~20) | Next.js (오늘부터) |
|---|---|---|
| 프로젝트 만들기 | `npm create vite@latest` | `npx create-next-app@latest` |
| 페이지(주소) 추가 | React Router 설치 → `<Route>` 코드 작성 | `app/about/page.tsx` **파일만 만들면 끝** |
| 공통 헤더·푸터 | `App.tsx`에 직접 배치 | `app/layout.tsx` |
| 첫 화면 만드는 곳 | 브라우저가 JS를 받아서 그림 (처음엔 빈 HTML) | **서버가 HTML을 미리 만들어** 보냄 → 첫 화면이 빠르고 검색엔진이 내용을 읽기 쉬움 |
| 이미지·글꼴·페이지 제목 | 직접 처리 | `next/image`, `next/font`, `metadata` 기본 제공 (Day 22) |
| 배포 | 빌드 후 정적 호스팅 | Vercel(Next.js를 만든 회사)에 연결하면 거의 자동 (Day 24) |

> 💡 Figma로 비유하면: React는 **컴포넌트 라이브러리**, Next.js는 그 라이브러리를 쓰면서 **페이지 구조·내보내기 설정까지 정해 둔 팀 템플릿 파일**이에요. React 문법(JSX, 컴포넌트, props, useState)은 **그대로** 씁니다.

---

## 2. 프로젝트 만들기

> ⏱ [첫날 1~2교시] 강사 설명 총 28분 · 훈련생 실습 총 44분 (합계 72분)

### ✍️ 따라 치기 — 프로젝트 생성

⏱ 훈련생 실습 6분

터미널(`...\next-course>` 위치)에 아래 **한 줄**을 칩니다. 길지만 띄어쓰기에 주의해서 그대로 쳐 주세요.

```bash
npx create-next-app@latest next-portfolio --ts --tailwind --eslint --app --no-src-dir --no-react-compiler --no-cache-components --import-alias "@/*" --no-agents-md --use-npm
```

처음이면 `Need to install the following packages: create-next-app@... Ok to proceed? (y)` 가 나올 수 있어요. `y` 를 치고 Enter. 설치는 인터넷 속도에 따라 몇 분 걸려요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 18분

| 조각 | 뜻 |
|---|---|
| `npx create-next-app@latest` | Next.js 프로젝트 생성기의 최신판을 실행 |
| `next-portfolio` | 만들 폴더(프로젝트) 이름 |
| `--ts` | **TypeScript** 로 (파일 확장자가 `.tsx`·`.ts`). Day 11 Vite 템플릿 `react-ts` 와 같은 선택이에요 |
| `--tailwind` | Day 19에서 배운 **Tailwind CSS** 를 미리 연결 |
| `--eslint` | 코드 실수를 찾아 주는 검사 도구(ESLint) 포함 |
| `--app` | **App Router**(`app/` 폴더 방식) 사용 |
| `--no-src-dir` | `src/` 폴더 없이 `app/`을 맨 위에 둠 |
| `--no-react-compiler`, `--no-cache-components` | 아직 배우지 않은 고급 기능은 끔 |
| `--import-alias "@/*"` | `@/` 줄임 주소 사용 (위 용어 사전) |
| `--no-agents-md` | AI 도구용 안내 파일(AGENTS.md)은 만들지 않음 |
| `--use-npm` | 패키지 설치에 npm 사용 |

<details>
<summary>질문에 하나씩 답하는 방식으로 만들고 싶다면 (참고)</summary>

`npx create-next-app@latest` 만 치면 질문이 나와요. 방향키로 고르고 Enter.

| 질문 | 고를 답 |
|---|---|
| What is your project named? | `next-portfolio` |
| Would you like to use the recommended Next.js defaults? | **No, customize settings** (React Compiler 같은 고급 기능을 아래에서 직접 끄려고) |
| Would you like to use TypeScript? | **Yes** |
| Which linter would you like to use? | **ESLint** |
| Would you like to use React Compiler? | **No** |
| Would you like to use Tailwind CSS? | **Yes** |
| Would you like your code inside a `src/` directory? | **No** |
| Would you like to use App Router? (recommended) | **Yes** |
| Would you like to use Cache Components? | **No** |
| Would you like to customize the import alias (`@/*` by default)? | **No** |
| Would you like to include AGENTS.md ...? | **No** |

마지막에 Next.js 개선을 돕는 피드백 관련 질문이 나오면 **No** 를 고르세요.
</details>

### 🔍 결과 확인

⏱ 훈련생 실습 4분

끝나면 이런 줄들이 보여요.
```
Initialized a git repository.

Success! Created next-portfolio at C:\Users\...\next-course\next-portfolio
```
- `Initialized a git repository.` → create-next-app이 **Git 저장소와 첫 커밋까지** 만들어 줬다는 뜻이에요. (Day 09에서 `git config --global user.name`/`user.email`을 설정해 두었다면 나와요. 이 줄이 없으면 아래 "오늘 작업 커밋하기"에서 안내해요.)

이제 VS Code **File → Open Folder…** 로 `next-course\next-portfolio` 폴더를 **다시 엽니다.** (프로젝트 폴더를 직접 열어야 경로가 헷갈리지 않아요.) 터미널을 새로 열고 실행!

```bash
npm run dev
```
```
▲ Next.js 16.4.6 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://192.168.x.x:3000
✓ Ready in 2.3s
```
`Ctrl`을 누른 채 `http://localhost:3000` 을 클릭하면 브라우저에 Next.js 기본 화면이 나옵니다. (버전 숫자·시간은 조금 달라도 괜찮아요.)

> 💡 개발 서버를 끄려면 터미널을 클릭하고 `Ctrl + C`. 수업 중에는 **켜 둔 채로** 파일을 저장하면 화면이 바로 바뀌어요.

> 📄 **AI 코딩 도구**(Claude Code, Copilot 에이전트 같은 것) 안에서 `npm run dev` 를 켜면, 터미널에 ``✓ Generated AGENTS.md for AI agents. Set `agentRules: false` in next.config to disable.`` 줄이 보이고 폴더에 **`AGENTS.md`** 파일이 생길 수 있어요. Next.js 16.4는 AI 코딩 도구가 실행했다는 걸 알아챘을 때만 이 파일을 만들어요(공식 문서 `agentRules`). VS Code 터미널에서 직접 켜면 보통은 생기지 않아요. 생겼다면 AI 도구가 읽는 안내 파일이라 **우리 사이트 화면과는 상관없으니** 지우지 말고 그대로 두세요.

### 폴더 구경하기

⏱ 강사 설명 5분 · 훈련생 실습 9분

```
next-portfolio/
├─ app/                  ← ★ 오늘의 주인공. 이 안의 폴더 = 주소
│  ├─ favicon.ico        브라우저 탭 아이콘
│  ├─ globals.css        사이트 전체 CSS (Tailwind 연결)
│  ├─ layout.tsx          모든 페이지의 공통 틀
│  └─ page.tsx            주소 "/" (홈) 화면
├─ public/               그림 파일 등을 그대로 두는 곳
├─ node_modules/         설치된 패키지 (건드리지 않음, Git에도 안 올라감)
├─ .next/                npm run dev / build가 만드는 결과물 (건드리지 않음)
├─ next.config.ts       Next.js 설정 (Tailwind 연결 설정이 들어 있어요)
├─ package.json          프로젝트 정보와 명령어(dev, build, lint)
├─ tsconfig.json         TypeScript 설정 ("@/" 줄임 주소도 여기 있어요)
├─ next-env.d.ts         Next.js가 만들어 주는 타입 파일 (건드리지 않음)
├─ eslint.config.mjs     코드 검사 설정
├─ (AGENTS.md)           AI 코딩 도구 안에서 npm run dev 를 켰을 때만 생기는 안내 파일 (건드리지 않음)
└─ .gitignore            Git에 올리지 않을 목록
```
Vite 프로젝트에 있던 `index.html`, `src/main.tsx`가 **없죠?** Next.js는 `app/layout.tsx`가 HTML 뼈대 역할을 하고, 시작 코드는 Next.js가 알아서 만들어요.
Vite의 `tsconfig.json` + `tsconfig.app.json` + `tsconfig.node.json` 세 개와 달리, Next.js는 `tsconfig.json` **하나**예요. 설정은 오늘 건드리지 않아요. (`strict: true` 라서 Day 11 처럼 엄격하게 검사해요.)

### ✍️ 따라 치기 — Step 1. 홈 화면 바꾸기

⏱ 훈련생 실습 13분

파일 확장자가 `.tsx` 예요. **TypeScript(`ts`) + JSX(`x`)** 라는 뜻이고, Day 11~20에서 만든 `App.tsx` 와 같은 종류예요. 오늘 만들 컴포넌트는 값을 받지 않아서(props 없음) 타입을 적을 곳이 거의 없어요.

`app/page.tsx`를 열어 **내용을 전부 지우고** 아래를 칩니다.

```tsx
export default function HomePage() {
  return (
    <section>
      <p className="text-sm font-bold text-blue-600">UIUX DESIGNER</p>
      <h1 className="mt-2 text-4xl font-bold">안녕하세요, 민지입니다.</h1>
      <p className="mt-4 text-zinc-600">
        사용자의 불편을 찾아 화면으로 해결하는 디자이너입니다.
      </p>
    </section>
  );
}
```
(이름·소개 문장은 여러분 것으로 바꿔도 돼요.)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

저장(`Ctrl + S`)하면 브라우저가 알아서 바뀌고 `안녕하세요, 민지입니다.` 가 크게 보여요. 아직 왼쪽 위에 딱 붙어 있어도 괜찮아요(Step 5에서 정리).

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `export default function HomePage()` | 이 파일의 **대표 컴포넌트**를 내보내기. Next.js는 `page.tsx`의 대표 컴포넌트를 찾아 화면에 그려요. 받는 값이 없어서 `()` 안에 타입이 필요 없어요 |
| `className="text-4xl font-bold"` | Day 19의 Tailwind 클래스 그대로 (글자 크기 4xl, 굵게) |
| `text-zinc-600` | 회색 글자. `zinc`는 Tailwind 기본 회색 계열 이름 |

### ✍️ 따라 치기 — Step 2. 기본 스타일 정리하기

⏱ 훈련생 실습 6분

`app/globals.css`를 열면 색 변수와 다크 모드 설정 등이 들어 있어요. 오늘은 Tailwind만 쓰므로 **내용을 전부 지우고** 한 줄만 남깁니다.

```css
@import "tailwindcss";
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

컴퓨터가 다크 모드여서 배경이 검게 보였다면, 이제 흰 배경이 돼요. 이 한 줄이 "Tailwind 클래스를 쓸 수 있게 해 줘" 라는 연결 고리예요. (Tailwind 설정은 Day 24에서 자세히 봐요.)

---

## 3. 파일 기반 라우팅 — 폴더 = 주소

> ⏱ [첫날 2~3교시] 강사 설명 총 8분 · 훈련생 실습 총 45분 (합계 53분)

### 개념 이해

⏱ 강사 설명 5분

Next.js는 `app/` 안을 이렇게 읽어요. **폴더 이름이 주소**, 그 안의 **`page.tsx`가 화면**.

| 파일 위치 | 주소 |
|---|---|
| `app/page.tsx` | `/` |
| `app/about/page.tsx` | `/about` |
| `app/projects/page.tsx` | `/projects` |

Day 17에서는 이렇게 썼죠. (읽기만 하세요)
```tsx
<Route path="/about" element={<AboutPage />} />
```
Next.js에서는 이 줄이 필요 없어요. **`about` 폴더를 만드는 것 자체가 이 줄**이에요. Figma에서 페이지 목록에 페이지를 추가하는 것과 비슷해요.

### ✍️ 따라 치기 — Step 3. About 페이지 만들기

⏱ 훈련생 실습 16분

VS Code 왼쪽 탐색기에서 `app` 폴더를 **오른쪽 클릭 → New Folder** → `about`. 그 `about` 폴더를 오른쪽 클릭 → **New File** → `page.tsx`. 그리고 아래를 칩니다.

```tsx
export default function AboutPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">About</h1>
      <p className="mt-4 text-zinc-600">
        시각디자인을 공부했고, 지금은 UIUX 과정에서 코드를 배우고 있어요.
      </p>
    </section>
  );
}
```

이어서 같은 파일의 `</p>` 바로 아래(`</section>` 위)에 목록을 추가합니다.
```tsx
      <ul className="mt-6 list-disc pl-5 text-zinc-700">
        <li>Figma로 화면 설계하기</li>
        <li>HTML·CSS·JavaScript</li>
        <li>React와 Next.js</li>
      </ul>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

이 화면을 보려면 브라우저 주소창에 무엇을 쳐야 할까요? 먼저 적어 본 다음 확인하세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

주소창에 `localhost:3000/about` → `About` 제목과 점 목록 3줄이 보여요. **라우터 코드를 한 줄도 안 썼는데** 페이지가 생겼어요!

### ✍️ 따라 치기 — Step 4. Projects 페이지 만들기

⏱ 훈련생 실습 12분

같은 방법으로 `app/projects/page.tsx`를 만들고 칩니다.
```tsx
export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-4 text-zinc-600">
        작업 목록은 다음 시간(Day 22)에 데이터로 채워요.
      </p>
    </section>
  );
}
```
`localhost:3000/projects` 에서 확인하세요.

### 💥 일부러 틀려 보기 ①: 없는 주소

⏱ 훈련생 실습 4분

주소창에 `localhost:3000/contact` 를 쳐 보세요.
```
404
This page could not be found.
```
`app/contact/page.tsx`가 없으니 "그런 페이지 없어요(404)" 가 나와요. 브라우저 탭 제목은 바뀌지 않고 `Create Next App` 그대로예요. (탭 제목은 `layout.tsx`가 정하고 있어서예요. Step 5에서 바꿔요.)

### 💥 일부러 틀려 보기 ②: export default를 빼면?

⏱ 훈련생 실습 4분

`app/about/page.tsx` 첫 줄의 `export default ` 를 지우고(`function AboutPage() {` 만 남게) 저장한 뒤 `/about` 을 보세요. 화면에 빨간 오류 창이 뜨고, 터미널에도 이렇게 나와요.
```
⨯ Error: The default export is not a React Component in "/about/page"
```
"`/about/page` 파일에 대표로 내보낸(default export) React 컴포넌트가 없어요" 라는 뜻이에요. Next.js는 `page.tsx`의 **`export default`** 를 보고 화면을 찾기 때문이에요. 확인했으면 `export default `를 **다시 붙여** 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

- 주소 목록을 코드로 관리하지 않으니 **폴더 구조만 보면 사이트 지도가 보여요.** 디자이너가 IA(정보 구조도)를 보는 느낌이에요.
- 파일 이름이 **정해져 있어서**(`page.tsx`, `layout.tsx`) 누가 만들어도 같은 구조가 돼요. 협업(R06 팀 리허설·프로젝트 1·2)에서 큰 장점이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `app/about/page.tsx`의 `<h1>` 글자를 `About Me`로 바꾸고 저장 → 바로 바뀌는지 확인.
- `app/hello/page.tsx`를 새로 만들어 `<h1>Hello</h1>`만 보여 주는 `HelloPage` 컴포넌트를 만들어 보세요. `localhost:3000/hello` 에서 보이면 성공. 확인했으면 `hello` **폴더째 지워** 두세요. (지운 뒤 `/hello`는 다시 404)

---

## 4. layout.tsx — 모든 페이지의 공통 틀

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 40분 (합계 52분)

### 개념 이해

⏱ 강사 설명 3분

지금은 페이지를 옮겨 다니려면 주소창에 직접 쳐야 해요. 모든 페이지 위에 **메뉴(헤더)** 가 있으면 좋겠죠. 페이지마다 헤더를 복사하는 대신 `layout.tsx`에 **한 번만** 넣어요.

```
┌──────── app/layout.tsx ────────┐
│  헤더 (MINJI  Home About ...)   │
│ ┌───────── children ─────────┐ │
│ │  지금 주소의 page.tsx 화면     │ │  ← /about 이면 AboutPage
│ └────────────────────────────┘ │
│  푸터 (© 2026 민지)             │
└────────────────────────────────┘
```
Figma로 치면 **헤더·푸터가 고정된 공통 프레임**이고, 가운데 슬롯(`children`)에 페이지마다 다른 내용이 끼워지는 거예요.

### ✍️ 따라 치기 — Step 5. 레이아웃에 공통 메뉴 넣기

⏱ 훈련생 실습 25분

`app/layout.tsx`를 열면 create-next-app이 만든 코드(Geist 글꼴 등)가 있어요. **전부 지우고** 4조각으로 나눠 칩니다.

> ⚠️ **5-4까지 모두 친 다음에 저장해서 확인**하세요. 중간에 저장하면(자동 저장 포함) 빨간 오류가 나는데, 아직 덜 쳤으니 **정상**이에요.
> - 5-1만 치고 저장: `Error: The default export is not a React Component in "/layout"` (아직 `export default` 컴포넌트가 없어서)
> - 5-2까지 치고 저장: `Error: Expected '</', got '<eof>'` (열린 태그를 닫기 전에 파일이 끝나서)
>
> 5-4까지 치고 저장하면 사라져요.

**5-1. 맨 위** — 타입 가져오기, CSS 불러오기, 탭 제목
```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '민지의 포트폴리오',
  description: 'UIUX 디자이너 민지의 작업 모음',
};
```

**5-2. 그 아래** — 공통 틀 컴포넌트의 시작
```tsx
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="bg-zinc-50 text-zinc-900">
        <header className="border-b border-zinc-200 bg-white">
          <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
            <a href="/" className="text-lg font-bold">MINJI</a>
```

**5-3. 바로 이어서** — 메뉴
```tsx
            <ul className="flex gap-6 text-sm">
              <li><a href="/" className="hover:text-blue-600">Home</a></li>
              <li><a href="/about" className="hover:text-blue-600">About</a></li>
              <li><a href="/projects" className="hover:text-blue-600">Projects</a></li>
            </ul>
          </nav>
        </header>
```

**5-4. 바로 이어서** — 본문 자리, 푸터, 닫는 태그
```tsx
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="py-8 text-center text-sm text-zinc-500">© 2026 민지</footer>
      </body>
    </html>
  );
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 어느 페이지에 가든 위에 `MINJI   Home  About  Projects` 메뉴, 아래에 `© 2026 민지` 가 보여요.
- 메뉴를 눌러 페이지를 옮겨 다닐 수 있어요.
- 브라우저 탭 제목이 `민지의 포트폴리오` 예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `import type { Metadata } from 'next';` | `Metadata` 는 **타입**(모양 설명서)이라 `import type` 으로 가져와요. 실행할 때는 지워져요 (Day 12에서 배운 `import type`) |
| `import './globals.css';` | 사이트 전체 CSS 연결. layout에서 한 번 불러오면 모든 페이지에 적용 |
| `export const metadata: Metadata = {...}` | 탭 제목(`title`)과 검색 결과 설명(`description`). `<head>` 안을 Next.js가 대신 채워 줘요 (Day 22에서 자세히). `: Metadata` 를 붙이면 `title` 을 `titel` 로 잘못 써도 바로 알려 줘요 |
| `RootLayout({ children }: LayoutProps<'/'>)` | 맨 바깥(root) 틀. `children`으로 페이지 화면을 받아요 (Day 12의 children과 같은 것). `: LayoutProps<'/'>` 는 "주소 `/` 의 layout이 받는 값"이라는 타입이에요 (`<'/'>` 는 Day 16의 `useState<Product[]>` 처럼 **안에 넣는 값을 알려 주는 꺾쇠**) |
| `<html lang="ko">`, `<body>` | **맨 바깥 layout만** `<html>`과 `<body>`를 직접 써요. 한국어 사이트라 `ko` |
| `{children}` | 여기에 지금 주소의 `page.tsx`가 끼워져요 |
| `mx-auto max-w-3xl` | 가운데 정렬 + 최대 너비 (Day 19 Tailwind) |

### 💥 일부러 틀려 보기 — title 철자 틀리기

⏱ 훈련생 실습 5분

`metadata` 의 `title:` 을 `titel:` 로 바꾸고 저장하면 VS Code에서 `titel` 아래에 빨간 밑줄이 생겨요. 터미널에서 `npm run build` 를 치면 이렇게 나와요.
```
app/layout.tsx(15,3): error TS2561: Object literal may only specify known properties, but 'titel' does not exist in type 'Metadata'. Did you mean to write 'title'?
Failed to type check.
```
Vite와 달리 Next.js 빌드는 `파일(줄,칸): error TS번호: 설명` 모양으로 알려 줘요. 읽는 법은 같아요. "`Metadata` 타입에는 `titel` 이 없어요. `title` 아니에요?" 라는 뜻이에요. (`npm run dev` 는 타입 오류가 있어도 화면을 띄워 주지만 탭 제목은 바뀌지 않아요. 타입 검사는 VS Code 와 `npm run build` 가 해요.) 줄·칸 숫자는 내 파일에 따라 달라요. 확인했으면 `title` 로 되돌려 두세요.

### 🤔 방금 친 줄 중 하나를 말해 보기

⏱ 훈련생 실습 3분

`export const metadata: Metadata = {` 에서 `: Metadata` 가 하는 일을 한 문장으로 말해 보세요. (예: "이 객체가 Next.js가 아는 메타데이터 모양이어야 한다고 약속해요.")

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 푸터 글자를 `© 2026 여러분이름`으로 바꿔 보세요.
- 5-1의 `title`을 `'○○의 작업실'`로 바꾸고 브라우저 **탭 제목**을 확인해 보세요.

---

## 5. Link — 페이지 전체를 새로 받지 않는 이동

> ⏱ [둘째 날 1교시] 강사 설명 총 8분 · 훈련생 실습 총 23분 (합계 31분)

### 개념 이해

⏱ 강사 설명 5분

`<a href>`로 이동하면 브라우저가 **페이지 전체를 새로** 받아와요(새로고침과 같아요). Next.js의 `Link`는 **바뀐 부분(children 자리)만** 바꿔 끼워요. 그래서 더 빠르고, 헤더 같은 공통 부분은 그대로 유지돼요. Day 17의 React Router `Link`와 같은 역할인데, 쓰는 속성 이름이 달라요.

| | React Router (Day 17) | Next.js |
|---|---|---|
| 불러오기 | `import { Link } from 'react-router';` | `import Link from 'next/link';` (중괄호 없음) |
| 쓰기 | `<Link to="/about">` | `<Link href="/about">` |

### 🔍 먼저 `<a>`일 때 확인해 보기 (읽고 따라 하기)

⏱ 훈련생 실습 5분

1. 브라우저에서 **F12 → Console** 탭을 엽니다.
2. 콘솔에 `window.memo = '그대로?'` 를 치고 Enter.
3. 화면의 **About** 메뉴를 클릭합니다.
4. 콘솔에 `window.memo` 를 치고 Enter → `undefined`

페이지가 통째로 새로 로딩되면서 브라우저에 적어 둔 메모가 사라졌어요.

### ✍️ 따라 치기 — Step 6. a를 Link로 바꾸기

⏱ 훈련생 실습 9분

`app/layout.tsx` **맨 위**(`import './globals.css';` 위)에 한 줄 추가합니다.
```tsx
import Link from 'next/link';
```
그리고 5-2, 5-3에서 친 `<a ...>` 4개를 모두 `<Link ...>`로 바꿔요. **여는 태그 `<a`와 닫는 태그 `</a>` 둘 다** 바꿔야 해요.
```tsx
            <Link href="/" className="text-lg font-bold">MINJI</Link>
```
```tsx
              <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-600">About</Link></li>
              <li><Link href="/projects" className="hover:text-blue-600">Projects</Link></li>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

위의 콘솔 실험(메모 적기 → About 클릭 → `window.memo`)을 **다시** 해 보면 이번엔 무엇이 나올까요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`'그대로?'` 가 나와요. 페이지 전체를 새로 받지 않았다는 증거예요. 화면에서는 큰 차이가 안 느껴져도, 사이트가 커지고 이미지가 많아질수록 Link가 훨씬 빠르고 부드러워요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

- **내 사이트 안**에서 이동할 때는 항상 `Link`. 
- **바깥 사이트**(GitHub, 인스타그램)로 갈 때는 `<a href="https://...">`를 그대로 써요. (Day 24 과제에서 해 봐요)

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 6에서 고친 `<Link href="/projects" ...>`의 `href`를 `"/project"`(s 빠짐)로 바꾸고 메뉴를 눌러 보세요. 무엇이 나올지 먼저 예상! → `404 This page could not be found.` (그런 폴더가 없으니까요) 확인 후 `"/projects"`로 되돌려 두세요.
- `Projects` 글자를 `Works`로 바꿔 보세요. 메뉴 **글자**만 바뀌고 주소는 `/projects` 그대로예요. 글자와 주소는 따로라는 걸 확인하고 원하는 쪽으로 정해 두세요.

---

## 6. 헤더를 컴포넌트로 나누기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 8분 · 훈련생 실습 총 28분 (합계 36분)

### 개념 이해

⏱ 강사 설명 3분

`layout.tsx`가 길어졌죠. Day 12에서 배운 대로 헤더를 **컴포넌트 파일**로 떼어내면 layout이 깔끔해져요. Next.js에서는 `app/` 바깥에 `components/` 폴더를 만들어 두는 경우가 많아요. (`app/` 안의 폴더는 주소가 되니까요.)

### ✍️ 따라 치기 — Step 7. 헤더를 컴포넌트로 나누기

⏱ 훈련생 실습 16분

1. 탐색기에서 **프로젝트 맨 위**(`app`과 같은 높이)에 `components` 폴더를 만들고, 그 안에 `Header.tsx` 파일을 만듭니다. (컴포넌트 파일 이름은 대문자로 시작: `Header.tsx`)
2. `components/Header.tsx`에 칩니다.
```tsx
import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold">MINJI</Link>
        {/* 여기에 layout.tsx의 <ul>...</ul> 을 옮겨 옵니다 */}
      </nav>
    </header>
  );
}
```
3. `app/layout.tsx`에서 `<ul className="flex gap-6 text-sm">` 부터 `</ul>` 까지 5줄을 **잘라내기(`Ctrl + X`)** 해서, `Header.tsx`의 `{/* 여기에 ... */}` 줄을 지운 자리에 **붙여넣기** 합니다.
4. `app/layout.tsx` 맨 위의 `import Link from 'next/link';` 줄을 아래로 **바꿉니다.** (layout에서는 이제 Link 대신 Header를 쓰니까요. import를 먼저 바꿔 두면 다음 단계에서 `<Header />`를 쓰자마자 바로 동작해요.)
```tsx
import Header from '@/components/Header';
```
5. `app/layout.tsx`에 남은 `<header> ... </header>` 덩어리 전체를 지우고, 그 자리에 한 줄을 씁니다.
```tsx
        <Header />
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면은 **똑같아요.** 코드 정리만 했으니 같아야 정상이에요. 완성된 `app/layout.tsx`는 이렇게 짧아져요. (읽고 비교만 하세요)
```tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';

export const metadata: Metadata = { /* ...그대로... */ };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="bg-zinc-50 text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <footer className="py-8 text-center text-sm text-zinc-500">© 2026 민지</footer>
      </body>
    </html>
  );
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `import Header from '@/components/Header';` | `프로젝트/components/Header.tsx`의 대표 컴포넌트를 불러오기. `.tsx`는 생략해요 |
| `@/` | 프로젝트 맨 위 폴더. `../../components/Header`처럼 점을 세지 않아도 돼요 |
| `<Header />` | 불러온 컴포넌트 쓰기 (Day 12와 같음) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

`app/layout.tsx`의 import를 `'@/components/header'` (소문자 h)로 바꿔 저장해 보세요. 화면에 빨간 오류 창이 뜨고 이런 문장이 보여요.
```
Module not found: Can't resolve '@/components/header'
```
"`@/components/header`라는 파일을 찾을 수 없어요" 라는 뜻이에요. 파일 이름은 `Header.tsx`(대문자 H)니까요. Next.js는 **대소문자까지 똑같아야** 파일을 찾아요. 확인했으면 `Header`로 되돌려 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `components/Header.tsx`의 로고 글자 `MINJI`를 여러분 이름(영문)으로 바꿔 보세요. 파일 **한 곳**만 고쳤는데 Home·About·Projects **모든 페이지**가 바뀌어요. Figma에서 메인 컴포넌트를 고치면 인스턴스가 전부 바뀌는 것과 같아요.
- `app/layout.tsx`에서 `<Header />` 아래에 `<Header />`를 한 줄 더 쓰면 화면이 어떻게 될지 예상해 보세요. → 헤더가 **두 개** 보여요. 컴포넌트는 쓴 만큼 그려져요. 확인 후 한 줄은 지워 두세요.
- `components/Header.tsx`의 `export default function Header()` 를 `export default function SiteHeader()` 로 바꿔도 화면은 그대로예요. `export default`는 이름이 아니라 "이 파일의 대표"를 내보내서, 불러오는 쪽(`import Header from ...`)은 원하는 이름으로 받을 수 있거든요. 확인 후 `Header`로 되돌려 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 112분

### 기본 과제 — Contact 페이지 추가하기

⏱ 훈련생 실습 71분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

| exercises 파일 | 어떻게 쓰나요 |
|---|---|
| `exercises/app/contact/page.tsx` | `next-portfolio/app/contact/page.tsx` 위치로 **복사**(새 파일)한 뒤 TODO 채우기 |
| `exercises/components/Header.tsx` | **덮어쓰지 말고** 옆에 열어 두기. `TODO 4` 주석이 있는 자리를 보고, 내 `components/Header.tsx`의 같은 자리에 코드를 **추가** |
| `exercises/app/about/page.tsx` | 마찬가지로 **덮어쓰지 말고**, `TODO 5-1`·`5-2` 자리를 보고 내 `app/about/page.tsx`에 **추가** |

덮어쓰면 오늘 여러분이 바꾼 이름·소개 글이 사라지니까, 이미 있는 파일은 "보고 추가" 방식으로 해요. 새로 복사한 `contact/page.tsx`는 `// TODO` 줄을 지우지 말고 그 아래 빈 줄에 코드를 쓰세요.

> 💡 `contact/page.tsx`를 복사한 **직후** `/contact`를 열면 `Error: The default export is not a React Component in "/contact/page"` 가 나와요. 아직 TODO 1을 안 채웠으니 **정상**이에요. TODO 1을 채우면 사라져요.

할 일 요약:
1. `ContactPage` 컴포넌트를 만들고 `export default` 하기
2. `<section>` 안에 `<h1>Contact</h1>` 제목 넣기
3. `<ul>`/`<li>`로 이메일·인스타그램 2줄 보여 주기
4. 헤더 메뉴에 `/contact`로 가는 `Link` 추가하기
5. About 페이지 아래에 `/contact`로 가는 `Link` 넣기 (5-1 import, 5-2 Link)

확인: 메뉴의 **Contact**를 누르면 `/contact` 화면이, About 아래 링크를 눌러도 같은 화면이 나오면 성공.

### 도전 과제 — 나만의 404 페이지

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md`를 읽고 직접 설계해 보세요. (힌트만 있어요!) 없는 주소로 갔을 때 내 사이트 분위기의 404 화면이 나오게 만드는 과제예요.

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev` 로 실행되는 프로젝트)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — Next.js 내장 문서를 맥락으로 쓰기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **최신 공식 문서**를 맥락으로 묶기 |

1. **맥락 주기**: 먼저 터미널에서 `npm ls next` 로 Next.js 버전(16.4)을 확인하고, `node_modules/next/dist/docs` 폴더가 있는지 봐요. 이 문서를 AI가 기준으로 쓰게 해요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
CLAUDE.md 에 한 줄 추가: "Next.js 코드는 node_modules/next/dist/docs 의 문서 기준으로 쓴다."
그다음: app/about/page.tsx 를 만들어 줘.
```

3. **검증**: 만든 코드가 App Router 방식인지(pages 폴더 X) 확인하고 `npm run build` 를 통과시켜요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `npm error ... Could not read package.json` / `ENOENT` | 터미널이 `next-portfolio` 폴더 **밖**에 있음 | VS Code로 `next-portfolio` 폴더를 열고 새 터미널에서 `npm run dev` |
| `You are using Node.js 18.x.x. For Next.js, Node.js version ">=20.9.0" is required.` | Node.js가 너무 옛날 버전 | nodejs.org에서 LTS 재설치 후 VS Code 재시작 |
| `⚠ Port 3000 is in use by process ..., using available port 3001 instead.` | 다른 터미널에서 개발 서버가 이미 켜져 있음 | 안내된 주소(`localhost:3001`)로 들어가거나, 다른 터미널의 서버를 `Ctrl + C`로 끄기 |
| 화면에 `404 This page could not be found.` | 폴더 이름 오타, 또는 파일 이름이 `page.tsx`가 아님(`about.tsx`, `Page.tsx` 등) | `app/폴더이름/page.tsx` 모양인지 확인 |
| `Error: The default export is not a React Component in "/about/page"` | `page.tsx`에 `export default`가 없음 | `export default function ...` 로 |
| `Module not found: Can't resolve '@/components/Headr'` | import 주소 오타, 대소문자 다름, 폴더 위치가 다름 | 파일 이름·폴더 이름과 **글자 하나까지** 똑같이 |
| 메뉴 글자를 바꿨는데 화면이 안 바뀜 | 저장 안 함 | `Ctrl + S` (VS Code 탭 이름 옆 ● 표시가 저장 안 된 표시) |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `create-next-app`으로 프로젝트를 만들고 `npm run dev`로 `localhost:3000`을 열 수 있다
- [ ] `app/about/page.tsx`를 만들면 `/about` 주소가 생기는 이유를 설명할 수 있다
- [ ] `layout.tsx`의 `children` 자리에 무엇이 들어오는지 말할 수 있다
- [ ] 사이트 안 이동은 `Link`, 바깥 사이트는 `<a>`를 쓴다
- [ ] `@/components/Header` 가 어느 파일인지 찾을 수 있다
- [ ] `layout.tsx` 에서 `Metadata`, `LayoutProps<'/'>` 가 무엇을 약속하는지 말할 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

**프로젝트 폴더 하나 = 저장소 하나**예요. `next-portfolio` 폴더가 오늘부터 Day 24까지 쓰는 저장소가 됩니다.

**1) create-next-app이 만든 저장소 확인** — `next-portfolio` 터미널에서(개발 서버는 `Ctrl + C`로 끄거나, 터미널 오른쪽 위 `+`로 새 터미널을 열어서):
```bash
git log --oneline
```
```
3275dd7 Initial commit from Create Next App
```
이 줄이 보이면 **저장소와 첫 커밋이 이미 있어요. `git init`을 다시 하지 마세요.**
> `fatal: not a git repository` 가 나오면(프로젝트를 만들 때 `Initialized a git repository.` 가 없었던 경우) Day 09처럼 `git init` 을 한 번 해 주세요.

**2) 브랜치 이름 확인**
```bash
git branch
```
`* main` 이면 그대로, `* master` 로 나오면(Git 설치 설정에 따라 달라요) 아래로 이름을 바꿉니다.
```bash
git branch -M main
```

**3) GitHub에 새 저장소 만들기** — github.com 오른쪽 위 **+ → New repository** → Repository name `next-portfolio` → **Add a README file은 체크하지 않기**(끄기) → **Create repository**.

**4) 오늘 작업 커밋 후 처음 올리기** (`내아이디` 자리는 여러분 GitHub 아이디)
```bash
git add .
git commit -m "feat: Home·About·Projects 페이지 뼈대와 공통 헤더"
git remote add origin https://github.com/내아이디/next-portfolio.git
git push -u origin main
```

GitHub 저장소 페이지를 새로고침해 `app/`, `components/` 폴더가 보이면 끝! 과제를 했다면 한 번 더 커밋해요.
```bash
git add .
git commit -m "feat: Contact 페이지 추가"
git push
```
> 💡 `node_modules/`와 `.next/`는 `.gitignore`에 들어 있어서 올라가지 않아요. 정상이에요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

Projects 페이지가 아직 텅 비어 있죠? 다음 시간에는 프로젝트 데이터(`projects.ts`, `Project` 타입 포함)로 목록을 그리고, **폴더 하나(`[slug]`)로 상세 페이지 여러 개**를 만드는 동적 라우트를 배워요. 사진(`next/image`), 한글 글꼴(`next/font`), 페이지마다 다른 탭 제목(메타데이터)도 함께 붙입니다.
