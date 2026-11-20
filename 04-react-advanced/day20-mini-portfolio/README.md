# Day 20. 미니 프로젝트 — 나의 포트폴리오 사이트

> 📅 과정 121~122일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 62분 · 훈련생 실습 총 338분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 새 파일을 열고 **화면 목록 → 와이어프레임 → 디자인** 순서로 작업하듯, 오늘은 사이트 하나를 **처음부터 혼자** 만들어요.
> Day 17~19에서 배운 **React Router + Tailwind** 로 Home / About / Projects / 프로젝트 상세 페이지를 가진 포트폴리오 사이트를 완성합니다.

> ✍️ **오늘의 약속**: 오늘은 따라 치기가 아니에요. 가이드의 **목표와 완료 확인**을 보고 먼저 스스로 만들어 보세요.
> 막히면 각 Step의 **힌트 1 → 힌트 2 → 힌트 3** 순서로 하나씩만 열어 보세요. 그래도 막히면 `examples/` 의 같은 Step 주석이 있는 파일과 비교하세요.

> 📘 처음 보는 TypeScript 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 만들 사이트의 페이지·주소·컴포넌트를 먼저 설계할 수 있다.
- [ ] Vite + React Router + Tailwind 프로젝트를 처음부터 만들고, 목록 → 상세(`/projects/:slug`) 구조를 혼자 구현할 수 있다.
- [ ] 완성한 사이트를 체크리스트로 점검하고 GitHub 저장소로 제출할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 포트폴리오 사이트 | 나를 소개하고 작업물을 보여 주는 웹사이트 |
| 사이트맵 (Sitemap) | 사이트에 어떤 페이지가 있고 어떻게 이어지는지 그린 **지도** |
| 와이어프레임 (Wireframe) | 색·사진 없이 **상자와 글자로만** 배치를 잡은 밑그림 |
| slug (슬러그) | 주소에 쓰는 **영문 이름표**. 예) `/projects/cafe-app` 의 `cafe-app`. 번호보다 읽기 쉬워요 |
| 정적 데이터 | 서버에서 받아 오지 않고 **파일 안에 적어 둔** 데이터. 오늘은 `projects.ts` |
| `Project` 타입 | 프로젝트 하나의 모양(`slug`, `title`, `summary`, `tags`, `thumbnail`, `description`). `src/types.ts` 에 있어요 |
| `Project[]` | 프로젝트들의 배열. `export const projects: Project[] = [...]` |
| 미니 프로젝트 | 배운 것을 모아 작은 결과물 하나를 끝까지 만드는 연습 |

---

## 오늘 진행 방법

> ⏱ [첫날 1교시] 강사 설명 14분

| 시간 (예시) | 할 일 |
|---|---|
| 1시간 | **0. 설계** — 사이트맵, 주소 표, 와이어프레임 (종이 또는 Figma/FigJam) |
| 1시간 | Step 1~3 — 프로젝트 만들기, 데이터, 라우트·레이아웃 뼈대 |
| 3시간 | Step 4~7 — 페이지 하나씩 완성 |
| 1시간 | Step 8 — 404, 반응형 다듬기 |
| 1시간 | **최종 체크리스트** 점검, GitHub 제출 |
| 남는 시간 | 도전 과제 |

강의 자료 `04-react-advanced/day20-mini-portfolio/` 에는 이런 것이 있어요.

| 폴더 | 무엇 | 언제 |
|---|---|---|
| `examples/` | **최소 완성본** — 기능이 모두 되는 기본 버전. 파일 안에 `===== Step 번호. 제목 =====` 주석 | 힌트를 다 봐도 막힐 때 비교 |
| `exercises/` | **시작 파일** — Step 1·2(설치·데이터)까지 끝나 있고 TODO 1~9가 있는 프로젝트 | 설치가 잘 안 될 때 여기서 시작 |
| `exercises/challenge.md` | 도전 과제 | 기본을 다 끝낸 뒤 |
| `solutions/` | **정답 예시** — 기본 + 도전 과제 | 다 끝낸 뒤 비교 |

---

## 0. 설계하기 — 코드보다 먼저

> ⏱ [첫날 1~2교시] 강사 설명 총 29분 · 훈련생 실습 총 23분 (합계 52분)

### 개념 이해

⏱ 강사 설명 4분

Figma에서 바로 픽셀부터 그리지 않죠? 먼저 **어떤 화면이 필요한지**, **화면끼리 어떻게 이어지는지** 정해요. 코드도 똑같아요. 설계가 있으면 "다음에 뭘 하지?"를 덜 헤매요.

### ① 사이트맵 (아래 그대로 써도 돼요)

⏱ 강사 설명 5분 · 훈련생 실습 9분

```
                ┌──────── 머리글 (모든 페이지 공통) ────────┐
                │ 내 이름          Home  About  Projects  │
                └─────────────────────────────────────────┘
   Home (/)            About (/about)       Projects (/projects)
   - 한 줄 소개         - 자기소개             - 프로젝트 카드 3개
   - 프로젝트 보기 버튼  - 할 수 있는 것          │ 카드 클릭
   - 대표 프로젝트 카드  - 연락처                ▼
         │ 클릭                          프로젝트 상세 (/projects/:slug)
         └──────────────────────────────▶ - 제목, 소개, 태그, 큰 사진, 설명
                                          - ← 프로젝트 목록
   그 밖의 주소 → 404
```

### ② 주소(라우트) 표

⏱ 강사 설명 8분

| 주소 | 페이지 컴포넌트 | 쓰는 데이터 |
|---|---|---|
| `/` | `HomePage` | `projects[0]` (대표 프로젝트) |
| `/about` | `AboutPage` | 스킬 배열(직접 만들기) |
| `/projects` | `ProjectsPage` | `projects` 전체 |
| `/projects/:slug` | `ProjectDetailPage` | `projects` 중 slug가 같은 것 하나 |
| `*` | `NotFoundPage` | 없음 |

### ③ 컴포넌트 목록

⏱ 강사 설명 6분

| 컴포넌트 | 하는 일 | 어디서 쓰나 |
|---|---|---|
| `Layout` | 머리글 + `<Outlet />` | 모든 페이지 |
| `ProjectCard` | 프로젝트 카드 하나 (props: `project`) | Home, Projects (두 곳!) |

> 💡 **두 곳 이상에서 쓰이는 모양 = 컴포넌트.** Figma에서 컴포넌트로 만들 것을 고르는 기준과 같아요.

### ④ 데이터 모양 (`docs/shared/types.ts` 의 `Project`)

⏱ 강사 설명 4분 · 훈련생 실습 9분

```ts
// 읽기만 하세요 — 프로젝트 하나의 모양 (타입)
export type Project = {
  slug: string;        // 주소용 영문 이름 'cafe-app'
  title: string;       // 제목
  summary: string;     // 한 줄 소개 (카드에)
  tags: string[];      // 태그 배열 ['모바일', 'UX 리서치']
  thumbnail: string;   // 사진 주소 '/images/cafe.jpg' (public/images/ 안의 파일)
  description: string; // 긴 설명 (상세에)
};
```
데이터 파일 `docs/shared/projects.ts` 는 이 모양으로 3개를 담은 `export const projects: Project[] = [...]` 예요. Figma로 치면 `Project` 타입은 **컴포넌트의 속성 목록**, `projects` 는 그 속성을 채운 **인스턴스 3개**예요.

### ✍️ 할 일 — 설계 노트 만들기 (15~30분)

⏱ 강사 설명 2분 · 훈련생 실습 5분

종이나 Figma/FigJam에 아래 세 가지를 그려 보세요. 정답은 없어요.
1. **와이어프레임** 4장: Home, About, Projects, 프로젝트 상세. 상자와 글자만으로.
2. 각 화면에서 **모바일(세로로 쌓기)** 과 **데스크톱(가로 배치)** 이 어떻게 달라지는지 한 줄씩 메모.
3. 머리글에 쓸 **내 이름**, Home의 **한 줄 소개**, About의 **스킬 5개 이상**.

> 💡 프로젝트 데이터 3개는 오늘은 **`docs/shared/projects.ts` 그대로** 씁니다. Day 24에 이 사이트를 Next.js로 옮길 때도 같은 파일을 쓰기 때문에, **필드 이름(slug, title …)은 바꾸지 마세요.** 이름·소개 글·스킬은 여러분 것으로 쓰세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 단계별 가이드

> ⏱ [첫날 2교시~둘째 날 1교시] 훈련생 실습 142분

각 Step은 **목표 → 할 일 → 완료 확인 → 힌트** 순서예요. 완료 확인이 모두 되면 다음 Step으로 가세요.

### Step 1. 프로젝트 만들고 설치하기

⏱ 훈련생 실습 21분

**목표**: `my-portfolio` 라는 새 Vite 프로젝트에 React Router와 Tailwind가 설치되어 있다.

**할 일**
1. 수업 폴더에서 VS Code 터미널을 열고(`node -v` 가 `v22.22.0` 이상인지 먼저 확인 — Day 17) 칩니다.
   > ⚠️ 이 폴더가 **이미 Git 저장소 안**(예: Day 09에 `git init` 한 `js-practice` 안)이면 안 돼요. 오늘 만들 프로젝트가 자기만의 저장소를 갖도록, 바탕화면이나 `react-basic`처럼 Git 저장소가 아닌 폴더에서 시작하세요.

```bash
npm create vite@latest my-portfolio -- --template react-ts
```

   - 중간에 질문이 나오면: **Which linter to use?** → `Oxlint` (첫 번째, 그냥 Enter), **Install with npm and start now?** → `No` (라이브러리를 더 설치한 뒤 켤 거예요).
2. 만들어진 폴더로 들어가 설치합니다.

```bash
cd my-portfolio
npm install
npm i react-router
npm install tailwindcss @tailwindcss/vite
```

3. VS Code **File → Open Folder…** 로 `my-portfolio` 를 엽니다.
4. `vite.config.ts` 에 Tailwind 플러그인을 넣습니다. (Day 19 Step 1과 똑같아요)
5. `src/index.css` 의 내용을 **모두 지우고** `@import "tailwindcss";` 한 줄만 둡니다.
6. Vite가 만든 예시 화면을 비웁니다.
   - `src/App.css` 파일 지우기
   - `src/App.tsx` 를 아래처럼 바꾸기

```tsx
function App() {
  return <h1 className="text-3xl font-bold text-blue-600">My Portfolio</h1>;
}

export default App;
```

7. `npm run dev` → 브라우저 열기.

**완료 확인**
- [ ] 화면에 **크고 굵은 파란** `My Portfolio` 가 보인다 (= Tailwind 동작)
- [ ] `package.json` 의 `dependencies` 에 `react-router`(8.x), `tailwindcss`, `@tailwindcss/vite`(4.x)가 있다

<details>
<summary>힌트 1 — 화면에 파란 글씨가 아니라 그냥 검은 글씨예요</summary>

Tailwind가 연결 안 된 거예요. ① `vite.config.ts` 에 `import tailwindcss from '@tailwindcss/vite'` 와 `plugins: [react(), tailwindcss()]` 가 있는지 ② `src/index.css` 첫 줄이 `@import "tailwindcss";` 인지 ③ `src/main.tsx` 에 `import './index.css'` 가 남아 있는지 확인하세요. 그다음 터미널에서 `Ctrl + C` → `npm run dev`.
</details>

<details>
<summary>힌트 2 — 설치부터 계속 오류가 나요</summary>

강의 자료 `exercises/` 폴더를 통째로 복사해 `my-portfolio` 로 이름을 바꾸고, 그 안에서 `npm install` → `npm run dev` 하세요. Step 1·2가 끝난 상태예요. 그다음은 Step 3부터(파일 안의 TODO 1부터) 하면 돼요.
</details>

### Step 2. 프로젝트 데이터 넣기

⏱ 훈련생 실습 27분

**목표**: `src/types.ts` 에 `Project` 타입이, `src/data/projects.ts` 에 프로젝트 3개가 있고, 화면에서 불러 쓸 수 있다.

**할 일**
1. 강의 자료 **`docs/shared/types.ts` 를 `src/types.ts` 로 그대로 복사**해요. 그다음 `src` 안에 `data` 폴더를 만들고 **`docs/shared/projects.ts` 를 복사**해 넣어요. 복사한 `projects.ts` 에서 **딱 한 곳**만 고쳐요: 맨 위 `import type { Project } from './types';` 를 아래처럼. (`types.ts` 는 `src` 에, `projects.ts` 는 `src/data` 에 있으니 한 칸 위 `../` 예요. 데이터 내용과 필드 이름은 고치지 않아요)

```ts
import type { Project } from '../types.ts';
```
2. **프로젝트 사진 3장**: `public` 안에 `images` 폴더를 만들고, 강의 자료 `docs/shared/images/` 에서 `cafe.jpg` `travel.jpg` `fitness.jpg` 를 복사해 넣어요. `projects.ts` 의 `thumbnail: '/images/cafe.jpg'` 가 이 파일을 가리켜요. (Day 11에서 배운 것처럼 `public` 안의 파일은 주소에서 `public` 을 빼고 `/` 로 시작해요.)

```
my-portfolio/
├─ public/
│  └─ images/
│     ├─ cafe.jpg      ← docs/shared/images 에서 복사
│     ├─ travel.jpg
│     └─ fitness.jpg
└─ src/
   ├─ types.ts         ← docs/shared 에서 그대로 복사
   └─ data/
      └─ projects.ts   ← docs/shared 에서 복사 (import 줄만 ../types.ts)
```

3. 잘 불러와지는지 `App.tsx` 에서 잠깐 시험해 보세요: `projects` 를 import 해서 `<p>{projects.length}개</p>` 를 그려 보기.

**완료 확인**
- [ ] 화면에 `3개` 가 보인다 (확인 후 시험 코드는 지워도 돼요)
- [ ] 주소창에 `http://localhost:5173/images/cafe.jpg` 를 치면 카페 사진이 보인다

#### 💥 일부러 틀려 보기 ① — 중괄호 빼기
시험 코드의 import 줄에서 **중괄호를 빼** 보세요: `import projects from './data/projects.ts';`
VS Code가 먼저 빨간 밑줄을 그어요. `npx tsc -b` 로 보면(내 컴퓨터 폴더 경로는 `…` 로 줄였어요):

```
src/App.tsx:1:8 - error TS2613: Module '"…/src/data/projects"' has no default export. Did you mean to use 'import { projects } from "…/src/data/projects"' instead?
```
그대로 저장해 화면을 보면 하얗게 되고 Console에도 `does not provide an export named 'default'` 가 나와요. "이 파일은 `default`(이름 없는 대표)를 내보내지 않았어요"라는 뜻이에요. TS는 고칠 모양(`import { projects }`)까지 알려 주죠. `projects.ts` 는 `export const projects` 로 **이름을 붙여** 내보냈으니 가져올 때도 `{ projects }` 로 이름을 맞춰야 해요. 중괄호를 다시 넣어 두세요. (반대로 컴포넌트 파일은 `export default` 라서 중괄호 없이 가져와요.)

#### 💥 일부러 틀려 보기 ② — 필드 이름 바꾸기
`src/data/projects.ts` 의 첫 프로젝트에서 `slug:` 를 `slugs:` 로 바꾸고 `npx tsc -b` 를 쳐 보세요.

```
src/data/projects.ts:7:5 - error TS2561: Object literal may only specify known properties, but 'slugs' does not exist in type 'Project'. Did you mean to write 'slug'?
```
`projects: Project[]` 라고 타입을 붙여 두었기 때문에, `Project` 에 없는 이름을 쓰면 바로 잡아 줘요. Day 24에 Next.js로 옮길 때도 이 타입이 "필드 이름을 바꾸지 마세요"를 지켜 줘요. `slug` 로 되돌려 두세요.

<details>
<summary>힌트 1 — import를 어떻게 쓰죠?</summary>

`projects.ts` 는 `export const projects: Project[] = [...]` 로 **이름을 붙여** 내보내요(Day 07). 가져올 때도 중괄호로 같은 이름을 써요.
</details>

<details>
<summary>힌트 2 — 코드 뼈대</summary>

```tsx
import { projects } from './data/projects.ts';
```
`App.tsx` 는 `src` 안에 있으니 `./data/...`, 나중에 `src/pages/` 안의 파일에서는 한 칸 위로 올라가 `../data/projects.ts` 예요.
</details>

### Step 3. 라우트와 레이아웃 뼈대 만들기

⏱ 훈련생 실습 18분

**목표**: 5개 주소가 모두 열리고, 모든 페이지 위에 같은 머리글(내 이름 + Home/About/Projects 메뉴)이 보인다.

**할 일**
1. `main.tsx` 에서 `<App />` 을 `<BrowserRouter>` 로 감싸기 (Day 17 Step 2)
2. `src/pages/` 에 페이지 5개 만들기: `HomePage.tsx`, `AboutPage.tsx`, `ProjectsPage.tsx`, `ProjectDetailPage.tsx`, `NotFoundPage.tsx`. 처음엔 각각 `<h1>` 제목 하나만.
3. `src/components/Layout.tsx`: 머리글(이름은 `Link`, 메뉴는 `NavLink`) + `<main>` 안에 `<Outlet />`
4. `App.tsx`: 주소 표(설계 ②)대로 `<Routes>` 작성. Layout 라우트로 감싸기 (Day 17 Step 6)
5. 지금 페이지 메뉴는 굵게: NavLink의 `className` 에 함수 (Day 18 Step 7, Day 19 Step 4·5)

#### 🤔 예상해 보기
완성한 뒤 주소창에 `/projects/cafe-app` 을 쳐 보기 **전에** 생각해 보세요. 메뉴의 `Projects` 는 굵게(active) 보일까요? 지금 주소는 `/projects` 가 아니라 `/projects/cafe-app` 인데요. (답은 아래 힌트 3에)

**완료 확인**
- [ ] 주소창에 `/`, `/about`, `/projects`, `/projects/cafe-app`, `/hello` 를 쳐 보면 각각 다른 제목이 보인다
- [ ] 메뉴를 누르면 새로고침 없이 바뀌고, 지금 메뉴가 굵다
- [ ] `/projects/cafe-app` 에서도 `Projects` 메뉴가 굵다

<details>
<summary>힌트 1 — 순서</summary>

설치는 이미 했으니 ① main.tsx → ② 페이지 파일 5개(제목만) → ③ Layout → ④ App의 Routes 순서로 하면, 저장할 때마다 오류 없이 하나씩 확인할 수 있어요. Day 17 README의 Step 2·4·6·7을 옆에 열어 두세요.
</details>

<details>
<summary>힌트 2 — App.tsx 뼈대</summary>

```tsx
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        {/* 나머지 4개도 같은 모양 */}
      </Route>
    </Routes>
```
`import { Routes, Route } from 'react-router';` 와 페이지 import 5줄, Layout import 1줄도 필요해요.
</details>

<details>
<summary>힌트 3 — Projects 메뉴가 상세 페이지에서도 굵은 이유</summary>

`NavLink to="/projects"` 는 주소가 `/projects` 로 **시작**하면 active예요(`/projects/cafe-app` 포함). 그래서 따로 할 일이 없어요. 정확히 `/projects` 일 때만 굵게 하고 싶다면 `end` 를 붙이면 돼요. 막히면 `examples/src/components/Layout.tsx`, `examples/src/App.tsx` 와 비교하세요.
</details>

### Step 4. 프로젝트 목록 페이지 만들기

⏱ 훈련생 실습 31분

**목표**: `/projects` 에 프로젝트 카드 3개가 보이고, 카드를 누르면 `/projects/슬러그` 로 간다.

**할 일**
1. `src/components/ProjectCard.tsx`: props로 `project` 하나를 받아 `<li>` 카드 하나를 그려요. 썸네일, 제목, 한 줄 소개(`summary`), 태그 배지들.
2. 카드 전체를 `Link` 로 감싸 `/projects/${project.slug}` 로 연결 (Day 17 Step 10)
3. `ProjectsPage.tsx`: 제목, 개수, 그리고 `projects.map(...)` 으로 `ProjectCard` 목록 (`key` 는 `project.slug`)
4. Tailwind로 꾸미기: 흰 배경 카드, 둥근 모서리, 그림자, hover 효과 (Day 19 Step 3·5)

**완료 확인**
- [ ] 카드 3개에 사진·제목·소개·태그가 모두 보인다
- [ ] 카드에 마우스를 올리면 반응한다
- [ ] 카드를 누르면 주소가 `/projects/cafe-app` 등으로 바뀐다
- [ ] Console에 `key` 경고(`Each child in a list should have a unique "key" prop`)가 없다

#### 🔧 바꿔보기
- 카드 사진 높이 `h-48` 을 `h-32` / `h-64` 로 바꿔 보세요. Figma에서 이미지 프레임 높이를 바꾸는 것과 같아요. 마음에 드는 값으로 정하세요.
- 태그 배지의 `bg-gray-100` 을 `bg-blue-50 text-blue-700` 으로 바꿔 보세요.

<details>
<summary>힌트 1 — 태그는 어떻게 그려요?</summary>

`tags` 는 배열이에요. 카드 안에서 한 번 더 `map` 을 써요. 태그 글자 자체가 겹치지 않으니 `key={tag}` 로 써도 돼요.
</details>

<details>
<summary>힌트 2 — ProjectCard 뼈대</summary>

```tsx
import { Link } from 'react-router';
import type { Project } from '../types.ts';

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="overflow-hidden rounded-xl bg-white shadow-sm">
      <Link className="block" to={`/projects/${project.slug}`}>
        <img className="h-48 w-full object-cover" src={project.thumbnail} alt={project.title} />
        <div className="p-5">
          {/* 제목, summary, 태그 ul */}
        </div>
      </Link>
    </li>
  );
}

export default ProjectCard;
```
</details>

<details>
<summary>힌트 3 — 완성본</summary>

`examples/src/components/ProjectCard.tsx`, `examples/src/pages/ProjectsPage.tsx` 의 `Step 4` 주석 부분과 비교하세요.
</details>

### Step 5. 프로젝트 상세 페이지 만들기

⏱ 훈련생 실습 19분

**목표**: `/projects/cafe-app` 에 그 프로젝트의 자세한 내용이, 없는 slug에는 안내가 보인다.

**할 일**
1. `useParams()` 로 `slug` 꺼내기 (Day 17 Step 8)
2. `projects.find(...)` 로 slug가 같은 프로젝트 찾기
3. 못 찾으면: `프로젝트를 찾을 수 없어요` + 목록으로 가는 `Link`
4. 찾으면: `← 프로젝트 목록` 링크, 제목, 한 줄 소개, 태그, 큰 사진, 설명(`description`)

#### 🤔 예상해 보기
주소창에 `/projects/hello` 를 치면 404 페이지(`*`)가 나올까요, 상세 페이지의 `프로젝트를 찾을 수 없어요` 가 나올까요? 먼저 답을 적고 확인하세요.

<details>
<summary>정답 보기</summary>

`프로젝트를 찾을 수 없어요` 예요. `/projects/hello` 는 `/projects/:slug` 모양과 **맞아서**(slug = `'hello'`) 상세 페이지가 그려지고, `find` 가 `undefined` 를 돌려줘서 안내가 나와요. 404는 **어떤 Route 모양과도 안 맞을 때**(예: `/hello`, `/projects/a/b`)만 나와요. Day 17의 `/products/abc` 와 같은 이유예요.
</details>

**완료 확인**
- [ ] 카드 3개를 각각 눌러 보면 각자의 내용이 나온다
- [ ] `/projects/hello` → `프로젝트를 찾을 수 없어요`
- [ ] `← 프로젝트 목록` 으로 돌아갈 수 있다

<details>
<summary>힌트 1 — Day 17과 다른 점</summary>

Day 17의 `id` 는 데이터가 숫자라 `Number(id)` 가 필요했죠. 오늘 `slug` 는 데이터도 글자(`'cafe-app'`)라서 **그대로** `===` 로 비교해요. (`slug` 의 타입은 `string | undefined` 지만 `item.slug`(`string`)와 비교하는 건 TS도 괜찮다고 해요. 둘 다 글자일 수 있으니까요. `find` 결과는 `Project | undefined` 라서 `if (!project)` 로 좁히는 건 Day 17과 같아요)
</details>

<details>
<summary>힌트 2 — 코드 뼈대</summary>

```tsx
  const { slug } = useParams<'slug'>();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (/* 안내 화면 */);
  }

  return (/* 상세 화면 */);
```
</details>

<details>
<summary>힌트 3 — 완성본</summary>

`examples/src/pages/ProjectDetailPage.tsx` 와 비교하세요.
</details>

### Step 6. Home 페이지 만들기

⏱ 훈련생 실습 9분

**목표**: 첫 화면에서 내가 누구인지 보이고, 프로젝트로 가는 길이 두 개(버튼, 대표 카드) 있다.

**할 일**
1. 직무 한 줄(작은 글씨), 나를 소개하는 큰 제목, 설명 한 줄
2. `프로젝트 보기 →` 버튼 모양 `Link` (to=`/projects`) — `inline-block rounded-full bg-gray-900 px-6 py-3 text-white`
3. `대표 프로젝트` 제목 아래에 `ProjectCard` 하나 (`projects[0]`) — 컴포넌트를 **다시 쓰는** 연습이에요

**완료 확인**
- [ ] 버튼을 누르면 `/projects` 로 간다
- [ ] 대표 프로젝트 카드를 누르면 그 상세 페이지로 간다
- [ ] 큰 제목이 모바일에서 너무 크지 않다 (예: `text-3xl sm:text-4xl`)

<details>
<summary>힌트 1 — Link에 위아래 여백이 안 먹어요</summary>

`a` 태그는 글자처럼 흐르는(inline) 요소라 위아래 padding·margin이 잘 안 먹어요. `inline-block` 을 붙이세요.
</details>

<details>
<summary>힌트 2 — 카드 하나만 있는데 엄청 커요</summary>

`ProjectCard` 는 `<li>` 라서 `<ul>` 안에 넣어요. 그 `ul` 에 `max-w-sm`(최대 384px)처럼 최대 너비를 주면 적당해져요. 완성본은 `examples/src/pages/HomePage.tsx`.
</details>

### Step 7. About 페이지 만들기

⏱ 훈련생 실습 8분

**목표**: 자기소개, 스킬 배지, 연락처가 있는 About 페이지.

**할 일**
1. 자기소개 문단 2~3줄
2. `const skills = [...]` 배열을 **함수 밖 위쪽**에 만들고, `map` 으로 둥근 배지 그리기
3. 연락처 (이메일 등 — 실제 개인 정보를 올리기 싫다면 `example.com` 주소로)

#### 🔧 바꿔보기
- `skills` 배열 끝에 `'Next.js (공부 중)'` 을 추가해 보세요. JSX는 한 줄도 안 고쳤는데 배지가 하나 늘어요. 이게 "데이터 + map" 의 힘이에요.

**완료 확인**
- [ ] 스킬 배열에 하나를 추가하면 배지도 하나 늘어난다
- [ ] 문단 사이, 제목 위아래에 여백이 있다 (Preflight가 기본 여백을 지웠다는 것 기억하기 — Day 19)

<details>
<summary>힌트 1 — 완성본</summary>

`examples/src/pages/AboutPage.tsx` 와 비교하세요. 배지 모양은 Step 4의 태그 배지를 다시 써도 좋아요.
</details>

### Step 8. 404 페이지와 반응형 다듬기

⏱ 훈련생 실습 9분

**목표**: 없는 주소에 404 화면, 그리고 폰(375px)과 넓은 화면 모두에서 보기 좋다.

**할 일**
1. `NotFoundPage`: 안내 문구 + Home으로 가는 링크
2. **반응형 점검**: F12 → 기기 아이콘(`Ctrl + Shift + M`)으로 너비 375 / 768 / 1280 을 차례로 보며 고치기
   - 머리글: 모바일은 이름 아래 메뉴(`flex-col`), `sm` 이상 한 줄(`sm:flex-row sm:justify-between`)
   - Projects 카드: 모바일 세로로 쌓기(`flex-col`), `md` 이상 가로로 나란히(`md:flex-row`) + 카드에 `flex-1`
   - 본문 최대 너비: `<main>` 에 `mx-auto max-w-240`(960px) 같은 제한 — 넓은 화면에서 글줄이 끝없이 길어지지 않게

**완료 확인**
- [ ] `/hello` → 머리글과 함께 404 화면
- [ ] 375px에서 가로 스크롤이 생기지 않는다
- [ ] 1280px에서 내용이 가운데에 적당한 너비로 모여 있다

<details>
<summary>힌트 1 — 가로 스크롤이 생겨요</summary>

어딘가에 고정 너비(`w-60`, `w-[400px]` 등)가 있으면 375px보다 넓어질 수 있어요. 모바일에서는 `w-full`, 큰 화면에서만 고정 너비(`sm:w-60`)로 바꾸세요 (Day 19 Step 7).
</details>

<details>
<summary>힌트 2 — 완성본</summary>

`examples/src/components/Layout.tsx` 와 `examples/src/pages/ProjectsPage.tsx` 의 `Step 8` 주석 부분을 보세요.
</details>

---

## 실습 과제

> ⏱ [둘째 날 1~4교시] 훈련생 실습 155분

### 기본 과제 — 가이드 Step 1~8 완성하고 제출

⏱ 훈련생 실습 98분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

위 가이드를 끝까지 하는 것이 오늘의 기본 과제예요. 설치가 잘 안 되면 `exercises/` 폴더(시작 파일)를 복사해 `my-portfolio` 로 이름을 바꾸고 TODO를 순서대로 채우세요.

시작 파일 TODO 요약 (가이드 Step 3~8과 같은 내용):
1. `main.tsx` — `<BrowserRouter>` 로 감싸기
2. `components/Layout.tsx` — 머리글(이름, NavLink 메뉴) + `<main>` 안에 `<Outlet />`
3. `App.tsx` — `import { Routes, Route } from 'react-router';` + Layout 라우트 + 5개 Route
4. `components/ProjectCard.tsx` — 카드 하나 (사진, 제목, 소개, 태그, 상세 링크, hover)
5. `pages/ProjectsPage.tsx` — `map` 으로 카드 목록 (반응형)
6. `pages/ProjectDetailPage.tsx` — `useParams` + `find` + 못 찾을 때 안내
7. `pages/HomePage.tsx` — 소개 + 버튼 링크 + 대표 프로젝트 카드
8. `pages/AboutPage.tsx` — 자기소개 + 스킬 배지 + 연락처
9. `pages/NotFoundPage.tsx` — 404 + 반응형 점검

### 도전 과제

⏱ 훈련생 실습 27분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 에서 하나 이상 골라 보세요. (힌트만 있어요!)
- ① Projects 페이지 태그 필터 ② 상세 페이지 하단 "다른 프로젝트" ③ 자유 꾸미기

정답 예시는 `solutions/` 에 있어요(기본 + 도전 ①②). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 접근성 점검 서브에이전트 만들기

⏱ 훈련생 실습 30분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **서브에이전트란?** 자기만의 지침·도구·권한을 가진 **전문 담당 AI**예요. 큰 일을 나눠 맡기면 담당이 따로 일하고 **결과 요약만** 돌려줘서 본 대화가 깔끔해요. `.claude/agents/<이름>.md` 에 이름·설명(언제 쓰는지)·지침을 적어요.
>
> 자세한 표: [기능 사전](../../docs/AI-실무-설계.md#claude-code-기능-사전-수업에서-쓰는-것만)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) — 서브에이전트 | 점검 담당 | **서브에이전트**로 역할 나누기 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) `.claude/agents/a11y-reviewer.md` 를 만들어요(이름·설명·지침).
2. **사양(파일 내용)**: 아래 내용을 그 파일에 **직접 쳐요**(AI에게 붙여 넣는 글이 아니에요).

```text
---
name: a11y-reviewer
description: 페이지의 접근성 문제를 찾을 때 쓴다. 코드를 고치지 않는다.
tools: Read, Grep, Glob
---
alt, label, 제목 순서, 키보드 이동, 색 대비를 점검하고
문제를 표(파일:줄 · 문제 · 근거 문서)로만 보고해.
```

3. **검증**: `tools: Read, Grep, Glob` 줄이 **진짜 잠금**이에요(읽기 도구만 줘서 파일을 못 고쳐요). description 의 "고치지 않는다"는 부탁일 뿐이에요. "a11y-reviewer 로 포트폴리오를 점검해 줘"라고 시킨 뒤, 지적을 Lighthouse·키보드로 **직접** 확인해 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.
---
name: a11y-reviewer
description: 페이지의 접근성 문제를 찾을 때 쓴다. 코드를 고치지 않는다.
tools: Read, Grep, Glob
---
alt, label, 제목 순서, 키보드 이동, 색 대비를 점검하고
문제를 표(파일:줄 · 문제 · 근거 문서)로만 보고해.
```

3. **검증**: `tools: Read, Grep, Glob` 줄이 **진짜 잠금**이에요(읽기 도구만 줘서 파일을 못 고쳐요). description 의 "고치지 않는다"는 부탁일 뿐이에요. "a11y-reviewer 로 포트폴리오를 점검해 줘"라고 시킨 뒤, 지적을 Lighthouse·키보드로 **직접** 확인해 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.
---
name: a11y-reviewer
description: 페이지의 접근성 문제를 찾을 때 쓴다. 코드를 고치지 않는다.
---
alt, label, 제목 순서, 키보드 이동, 색 대비를 점검하고
문제를 표(파일:줄 · 문제 · 근거 문서)로만 보고해.
```

3. **검증**: "a11y-reviewer 로 포트폴리오를 점검해 줘"라고 시킨 뒤, 지적을 Lighthouse·키보드로 **직접** 확인해 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 최종 체크리스트 (제출 전 점검)

> ⏱ [둘째 날 4교시] 훈련생 실습 8분

**기능**
- [ ] `/`, `/about`, `/projects`, `/projects/cafe-app`, `/projects/travel-web`, `/projects/fitness-dashboard` 가 모두 열린다
- [ ] `/projects/hello` → 프로젝트 없음 안내, `/hello` → 404
- [ ] 모든 이동이 새로고침 없이 된다 (`<a href>` 를 앱 안 이동에 쓰지 않았다)
- [ ] 지금 페이지 메뉴가 표시된다

**디자인**
- [ ] 375px(폰)에서 가로 스크롤 없이 읽기 편하다
- [ ] 1280px에서 내용이 너무 넓게 퍼지지 않는다
- [ ] 카드·버튼·링크에 hover 반응이 있다
- [ ] 모든 `<img>` 에 `alt` 가 있다

**코드**
- [ ] `projects.ts` 의 필드 이름을 바꾸지 않았다 (Day 24에서 그대로 씀). `src/types.ts` 의 `Project` 도 그대로
- [ ] `ProjectCard` 의 props 에 `type ProjectCardProps = { project: Project }` 를 붙였다
- [ ] 두 곳 이상에서 쓰는 모양은 컴포넌트로 만들었다 (`ProjectCard`)
- [ ] Console에 빨간 오류와 `key` 경고가 없다
- [ ] `npm run build`(타입 검사 `tsc -b` 포함)와 `npm run lint` 가 오류 없이 끝난다 (새 터미널에서 실행)

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면이 하얗고 Console에 `Uncaught Error: useRoutes() may be used only in the context of a <Router> component.` | `main.tsx` 에서 `<BrowserRouter>` 로 감싸지 않음 | Step 3 할 일 1 |
| 화면에 오류 창: `Failed to resolve import "../data/projects.ts"` | 경로가 틀림 (`pages` 안에서는 `../`) | 파일 위치에서 `..` 개수 세기 |
| `error TS2613: Module '...' has no default export. Did you mean to use 'import { projects } ...'` (화면에서는 `does not provide an export named 'default'`) | `import projects from ...` (중괄호 없이) | `import { projects } from ...` |
| `error TS2307: Cannot find module './types' or its corresponding type declarations.` | `projects.ts` 를 `src/data/` 에 복사하고 import 줄을 안 고침 | `from '../types.ts'` (Step 2 할 일 1) |
| `error TS2339: Property 'name' does not exist on type 'Project'.` | `Project` 에 없는 필드(`name`)를 씀. 프로젝트 제목은 `title` | `project.title` |
| `error TS2561: ... 'slugs' does not exist in type 'Project'. Did you mean to write 'slug'?` | 데이터 필드 이름을 바꿈 | 원래 이름으로 |
| 머리글만 보이고 페이지 내용이 없음 | Layout에 `<Outlet />` 이 없음 | `<main>` 안에 `<Outlet />` |
| 상세 페이지가 늘 `프로젝트를 찾을 수 없어요` | Route는 `:slug` 인데 `const { id } = useParams()` 처럼 다른 이름으로 꺼냄 | Route의 `:이름` 과 꺼내는 이름을 똑같이 |
| Console에 `Each child in a list should have a unique "key" prop.` | `map` 결과에 `key` 가 없음 | 프로젝트는 `key={project.slug}`, 태그는 `key={tag}` |
| 카드·상세에 사진이 안 나오고 제목(`alt` 글자)이나 깨진 그림 표시만 보임 | `public/images/` 에 `cafe.jpg` `travel.jpg` `fitness.jpg` 가 없거나 이름이 다름 (`src/images/` 에 넣은 경우 포함) | Step 2 할 일 2. F12 → **Network** 탭에서 그 사진 요청의 응답(Response)이 사진이 아니라 `<!doctype html>` 글자면 파일을 못 찾은 거예요 |
| Tailwind class가 하나도 안 먹음 | `vite.config.ts` 플러그인 또는 `@import "tailwindcss";` 빠짐 | Step 1 힌트 1 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 사이트맵·주소 표·컴포넌트 목록을 먼저 만들고 그에 맞춰 구현했다
- [ ] `npm create vite@latest` 부터 Router·Tailwind 설치까지 혼자 할 수 있다
- [ ] 목록 → 상세(`/projects/:slug`) 구조를 혼자 만들 수 있다
- [ ] 컴포넌트(`ProjectCard`)를 두 페이지에서 다시 썼다
- [ ] `Project` 타입과 `projects: Project[]` 가 무엇을 지켜 주는지 설명할 수 있다
- [ ] 최종 체크리스트를 통과하고 GitHub에 올렸다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`my-portfolio` 는 오늘 새로 만든 프로젝트라 **새 저장소**로 시작해요. (Day 09~10 순서 그대로. `node_modules` 는 `.gitignore` 덕분에 올라가지 않아요.)

1. VS Code 터미널에서 `my-portfolio` 폴더가 열린 상태로 칩니다. (개발 서버가 켜져 있으면 새 터미널에서)

```bash
git init
git add .
git commit -m "feat: 포트폴리오 사이트 Home·About·Projects·상세 페이지 만들기"
```

2. GitHub에서 **새 저장소**를 만듭니다. 이름은 `my-portfolio`, **Add a README file 옵션은 끄고** 만드세요.
3. 연결하고 올립니다. (`내아이디` 자리는 내 GitHub 아이디)

```bash
git remote add origin https://github.com/내아이디/my-portfolio.git
git branch -M main
git push -u origin main
```

4. GitHub 저장소 주소를 과제 제출 방법(강사 안내)에 맞게 제출하세요.
5. 도전 과제를 더 했다면 이어서 `git add .` → `git commit -m "feat: 프로젝트 태그 필터 추가"` → `git push`.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간에는 Day 11~20을 **점검**해요(React 점검): 필기 문제와 "고장 난 앱 고치기"로 내가 다시 볼 곳을 찾아요. (점검 회차를 건너뛰는 반은 바로 Next.js로 가요)
그다음부터는 **Next.js**(넥스트 JS)를 배워요. React로 웹사이트를 만들 때 많이 쓰는 **프레임워크**로, 오늘 React Router로 직접 연결한 "주소 → 페이지"를 **폴더 구조만으로** 만들어 줘요.
그리고 **Day 24에 오늘 만든 이 포트폴리오 사이트를 Next.js로 옮겨** 인터넷에 배포합니다. 그래서 오늘 이렇게 해 두면 옮기기가 쉬워요.
- 데이터는 `src/data/projects.ts` 한 파일에, 타입은 `src/types.ts` 에 (그대로 옮겨 쓸 수 있어요)
- 페이지는 `src/pages/` 에 페이지마다 한 파일씩 (Next.js에서는 주소마다 폴더 하나가 돼요)
- 스타일은 Tailwind class로 JSX 안에 (Next.js에서도 class를 그대로 쓸 수 있어요)
