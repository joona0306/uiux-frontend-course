# React 점검 (보충·평가)

> 📅 과정 123~124일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 오늘은 **전부 AI 없이** 해요. 내 실력이 어디까지인지 보는 날이에요.

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 82분 · 훈련생 실습 총 318분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 11~20에서 배운 React를 **필기 문제**와 **고장 난 앱 고치기**로 점검하는 날이에요. 점수를 매기지만, 목적은 줄 세우기가 아니라 **내가 어디를 다시 봐야 하는지** 찾는 거예요.
> Figma로 치면 디자인 시스템 QA예요. 컴포넌트를 하나씩 눌러 보며 "사양과 다른 곳"을 찾아 고치는 일이죠. 내일부터 Next.js는 오늘 점검하는 React 문법을 **그대로** 써요.

> ✍️ **오늘의 약속**: 워밍업 코드는 복사하지 말고 **직접 쳐 보세요.** 막히면 `examples/` 의 완성본과 **한 줄씩** 비교하세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.
> 점검 시간에는 강사가 안내한 **열람 규칙**(무엇을 봐도 되는지)을 꼭 지켜요.

> 📘 처음 보는 TypeScript 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 코드만 보고 결과를 예상하는 필기 문제를 풀어, 내가 약한 회차를 찾을 수 있다.
- [ ] 오류 메시지(Console·TS 타입 오류)가 있는 버그와 **없는** 버그를 사양과 비교해 찾아 고칠 수 있다.
- [ ] 점검 결과에 맞는 보충 자료를 골라 스스로 다시 공부할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 점검 (Checkpoint) | 지금까지 배운 것을 확인하고 빈 곳을 찾는 시간 |
| 버그 (Bug) | 프로그램이 사양과 다르게 동작하는 곳. 고치는 일은 디버깅(Debugging) |
| 사양 (Spec) | "이 앱은 이렇게 동작해야 한다"는 약속 목록. Figma의 시안·주석과 같아요 |
| 오류 메시지 | Console에 빨갛게 나오는 글. **무엇이·어디서** 잘못됐는지 알려 줘요 |
| 타입 오류 | VS Code 빨간 밑줄·`npm run build` 의 `error TS...`. 실행 **전에** TS가 찾아 주는 버그 (Day 11) |
| 조용한 버그 | 오류 메시지 **없이** 결과만 틀리는 버그. TS도 Console도 조용해서 사양과 비교해야 보여요 |
| 기록표 | 버그마다 증상·원인·고친 방법을 한 줄로 적는 표 |
| 보충 학습 | 점검에서 틀린 영역을 그 회차 자료로 다시 하는 것 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

1. 강의 자료 `04-react-advanced/checkpoint/` 를 열어 두세요.

| 폴더·파일 | 무엇 | 언제 |
|---|---|---|
| `examples/` | 워밍업 완성본 | 1장 따라 치기에서 막힐 때 |
| `exercises/questions.md` | 필기 문제 12개 (40점) | 2장 |
| `exercises/coding-test.md` + `exercises/test-shop/` | 코딩 문제 (60점) — 버그 8개 + 기능 2개 | 3장 |
| `exercises/challenge.md` | 도전 과제 (점수 없음) | 다 끝난 뒤 |
| `solutions/` | 정답 | **점검이 끝나고** 강사가 열어 줄 때 |

2. `react-basic` 폴더(Git 저장소가 아닌 곳)를 VS Code로 엽니다. `node -v` 가 `v22.22.0` 이상인지 확인해요.
3. 워밍업 프로젝트를 만들어요. (질문이 나오면 **Which linter to use?** → `Oxlint`, **Install with npm and start now?** → `No`)

```bash
npm create vite@latest checkpoint-warmup -- --template react-ts
cd checkpoint-warmup
npm install
npm run dev
```

4. 첫 화면 비우기: `src/App.tsx` 를 먼저 비우고 저장 → `src/App.css` 삭제. `src/index.css` 는 `examples/src/index.css` 를 통째로 복사해 붙여 넣기. `docs/shared/types.ts` 를 `src/types.ts` 로 복사하고, `src/components`, `src/data` 폴더를 만들어 `docs/shared/projects.ts` 를 `src/data/` 에 복사한 뒤 맨 위 import 줄만 `import type { Project } from '../types.ts';` 로 고치기(Day 20 Step 2), `public/images/` 에 `docs/shared/images/` 의 `cafe.jpg` `travel.jpg` `fitness.jpg` 복사.

## 오늘 진행 순서

> ⏱ [첫날 1교시] 강사 설명 4분

| 시간 (예시) | 할 일 |
|---|---|
| 20분 | **1. 워밍업** 따라 치기 (점수 없음) |
| 40분 | **2. 필기 문제** — 자료를 보지 않고 |
| 2시간 | **3. 코딩 문제** — README·examples는 봐도 돼요. solutions·AI 도구는 안 돼요 |
| 50분 (둘째 날) | 함께 풀이 |
| 약 2시간 | **4. 결과별 보충** |

---

> 🔴 점검 회차예요. 여기부터 끝까지 **전부 AI 없이** 해요

## 1. 워밍업 — 프로젝트 카드와 좋아요 개수

> ⏱ [첫날 1교시] 강사 설명 총 1분 · 훈련생 실습 총 19분 (합계 20분)

### 개념 이해

⏱ 강사 설명 1분

손을 푸는 시간이에요. Day 20 포트폴리오 데이터(`projects.ts`)로 카드 목록을 만들고, 좋아요 개수를 **App 으로 끌어올려** 맨 위에 보여 줘요. props·`map`·`key`·state·끌어올리기가 한 번에 나와요.

### ✍️ 따라 치기 — Step 1. 프로젝트 카드 목록

⏱ 훈련생 실습 8분

① `src/components/ProjectCard.tsx` 를 만들고 칩니다.

```tsx
import type { Project } from '../types.ts';

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      <img className="project-image" src={project.thumbnail} alt={project.title} />
      <div className="project-info">
        <h2 className="project-title">{project.title}</h2>
        <p className="project-summary">{project.summary}</p>
```

**바로 아래에** 태그 목록과 마무리를 칩니다.

```tsx
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default ProjectCard;
```

② `src/App.tsx` 에 칩니다.

```tsx
import { projects } from './data/projects.ts';
import ProjectCard from './components/ProjectCard.tsx';

function App() {
  return (
    <div className="page">
      <h1>My Projects</h1>
      <ul className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </div>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 1분

카드 3장: `동네 카페 주문 앱`, `여행 일정 웹 서비스`, `운동 기록 대시보드`. 카드마다 사진, 한 줄 소개, 회색 태그 2개.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 1분

App.tsx 의 import 를 `import projects from './data/projects.ts';` (중괄호 빼기)로 바꿔 보세요. VS Code가 먼저 빨간 밑줄로, `npx tsc -b` 로는 이렇게 알려 줘요(폴더 경로는 `…` 로 줄였어요).

```
src/App.tsx:1:8 - error TS2613: Module '"…/src/data/projects"' has no default export. Did you mean to use 'import { projects } from "…/src/data/projects"' instead?
```
`projects.ts` 는 `export const projects` 로 **이름을 붙여** 내보냈으니 `{ projects }` 로 가져와야 해요. (Day 20 Step 2) 오류 메시지의 **파일 이름**과 **`default`** 라는 말에서 원인을 찾는 연습이에요. 중괄호를 다시 넣어 두세요.

### ✍️ 따라 치기 — Step 2. 좋아요를 App 으로 끌어올리기

⏱ 훈련생 실습 6분

① `src/App.tsx` 맨 위에 `import { useState } from 'react';` 를 추가하고, `function App() {` **바로 아래에** 칩니다.

```tsx
  const [likedSlugs, setLikedSlugs] = useState<string[]>([]);

  function handleToggleLike(slug: string) {
    if (likedSlugs.includes(slug)) {
      setLikedSlugs(likedSlugs.filter((likedSlug) => likedSlug !== slug));
    } else {
      setLikedSlugs([...likedSlugs, slug]);
    }
  }
```

② `<h1>My Projects</h1>` **바로 아래에** 요약을 칩니다.

```tsx
      <p className="summary">
        프로젝트 {projects.length}개 · 좋아요 {likedSlugs.length}개
      </p>
```

③ `<ProjectCard ... />` 를 아래로 바꿉니다.

```tsx
          <ProjectCard
            key={project.slug}
            project={project}
            liked={likedSlugs.includes(project.slug)}
            onToggleLike={handleToggleLike}
          />
```

④ `ProjectCard.tsx` 의 `type ProjectCardProps` 에 두 줄을 더하고, 함수 첫 줄의 구조 분해에도 두 이름을 넣어요.

```tsx
type ProjectCardProps = {
  project: Project;
  liked: boolean;
  onToggleLike: (slug: string) => void;
};

function ProjectCard({ project, liked, onToggleLike }: ProjectCardProps) {
```

그리고 `</ul>` **바로 아래에**(태그 목록 다음) 버튼을 칩니다.

```tsx
        <button className="like-btn" type="button" onClick={() => onToggleLike(project.slug)}>
          {liked ? '♥ 좋아요' : '♡ 좋아요'}
        </button>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 1분

카페와 여행 카드의 좋아요를 누르고, 카페를 한 번 더 누르면 요약 문장은?

### 🔍 결과 확인

⏱ 훈련생 실습 1분

`프로젝트 3개 · 좋아요 0개` → 카페·여행 → `좋아요 2개` → 카페 다시 → `좋아요 1개`.

> 💡 ③ 을 하고 ④ 를 하기 전에는 `App.tsx` 의 `<ProjectCard ...>` 에 빨간 밑줄이 보일 수 있어요. `ProjectCardProps` 에 아직 `liked` 가 없는데 넘겼기 때문이에요. ④ 까지 마치면 사라져요. 마지막에 `npm run build` 로 확인하세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 1분

- 요약의 `{likedSlugs.length}` 를 `{likedSlugs.join(', ')}` 로 바꾸면? (→ 누른 카드의 slug 가 `cafe-app, travel-web` 처럼 보여요) 확인했으면 돌려 두세요.

---

## 2. 필기 문제 (40점, 40분)

> ⏱ [첫날 1~2교시] 훈련생 실습 40분

⏱ 바로 아래 본문 — 훈련생 실습 39분

`exercises/questions.md` 를 열고 답안지에 답을 적어요. **README·자료·검색·AI 도구를 보지 않아요.**
- 모르는 문제는 "모름"이라고 써도 돼요. 찍어서 맞히는 것보다 보충할 곳이 정확해져요.
- 문제마다 옆에 배운 회차(Day 11~19)가 적혀 있어요.

### 🤔 예상해 보기

⏱ 훈련생 실습 1분

필기 문제 중 **가장 자신 없는 회차**를 하나 미리 적어 두세요. 채점 결과와 같은지 나중에 비교해요.

---

## 3. 코딩 문제 (60점, 2시간)

> ⏱ [첫날 2~4교시] 강사 설명 총 5분 · 훈련생 실습 총 115분 (합계 120분)

⏱ 바로 아래 본문 — 훈련생 실습 105분

`exercises/coding-test.md` 를 끝까지 읽은 뒤 시작해요. `exercises/test-shop/` 은 **버그 8개**가 숨어 있고 **기능 2개**가 빠진 MY SHOP이에요.

### 버그를 찾는 순서 (Day 11~19에서 해 온 그대로)

⏱ 강사 설명 5분

0. **VS Code 빨간 밑줄·`npm run build`** → `error TS...` 가 있으면 그 **파일:줄:칸** 부터 봐요. 일부 버그는 TS가 실행 전에 알려 줘요. (전부는 아니에요!)
1. **화면이 하얗다** → F12 → Console의 **첫 빨간 줄**을 읽어요. 무엇이(`useRoutes()`, `Too many re-renders`), 어디서(`HomePage`, 파일 이름·줄 번호)를 찾아요.
2. **경고가 있다** → 노란·빨간 글의 컴포넌트 이름(`Check the render method of ...`)으로 파일을 찾아요.
3. **오류는 없는데 이상하다**(조용한 버그) → 사양표의 줄을 **하나씩 직접 눌러** 보며 다른 곳을 찾아요. 폰 크기 확인은 F12 → 기기 아이콘(`Ctrl + Shift + M`).
4. 하나 고칠 때마다 **저장 → 확인 → 기록표 한 줄**. 한 번에 여러 곳을 고치지 않아요.

### 💥 일부러 틀려 보기 — 오류 메시지 읽기 연습

⏱ 훈련생 실습 5분

코딩 문제를 시작하면 처음부터 화면이 하얘요. Console 첫 줄은 이거예요.

```
Uncaught Error: useRoutes() may be used only in the context of a <Router> component.
```
어느 Day의 어느 Step에서 본 메시지인지 떠올려 보세요. (힌트: 라우터를 "켜는" 곳) 이게 첫 번째 버그예요. 나머지는 직접!

### 🔧 바꿔보기 (다 고친 뒤)

⏱ 훈련생 실습 5분

- 고친 `test-shop` 의 목록 grid에서 `lg:grid-cols-4` 를 `lg:grid-cols-3` 으로 바꿔 넓은 화면을 확인하고 되돌려 보세요. 사양을 바꾸면 사양표도 함께 바꿔야 한다는 것도 기억해요.

---

## 4. 결과별 보충

> ⏱ [둘째 날 1~4교시] 강사 설명 총 50분 · 훈련생 실습 총 129분 (합계 179분)

점수와 함께 받은 "보충할 곳"을 아래 표에서 찾아 그 자료를 다시 해요. (강사가 소그룹으로 도와줘요)

| 틀린 곳 | 다시 볼 곳 |
|---|---|
| JSX·props·key | Day 12, Day 14 Step 4 |
| state·이벤트·입력창 | Day 13, Day 15, React 복습 ①(`day15a-review`) 문제 3·6 |
| 불변성·끌어올리기 | Day 15 Step 7, React 복습 ① 문제 7~9, React 실습(`day16a-practice`) Step 6~8 |
| useEffect | Day 16 Step 1·2 |
| Router | Day 17, React 복습 ②(`day19a-review`) 문제 1~4 |
| CSS Modules | Day 18 Step 3~5 |
| Tailwind·반응형 | Day 19 Step 3·7, React 복습 ② 문제 7~10 |

---

## 실습 과제

> ⏱ 따로 시간 없음 — 아래 과제는 3·4절 시간에 해요

### 기본 과제 — 코딩 문제 완성

⏱ 따로 시간 없음 — 3절 코딩 문제와 4절 보충 시간에 해요

> 🔴 **AI 없이** 해요 (점검 회차)

3장의 코딩 문제(버그 8개 + 기능 2개)를 끝까지 하고 기록표를 채워요. 점검 시간에 못 끝냈다면 보충 시간에 이어서 해요.

### 도전 과제 — 찜 목록 페이지

⏱ 따로 시간 없음 — 보충을 끝낸 사람이 남는 시간에 해요

> 🔴 **AI 없이** 해요 (점검 회차)

`exercises/challenge.md` 를 읽고 `checkpoint-test-shop` 에 `/likes` 페이지를 더해 보세요. (힌트만 있어요, 점수 없음)

정답은 점검이 끝나고 강사가 `solutions/`(필기 `answers.md`, 코딩 `test-shop/`)를 열어 줘요. **먼저 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면 하양 + `Uncaught Error: useRoutes() may be used only in the context of a <Router> component.` | `<BrowserRouter>` 로 안 감쌈 | `main.tsx` (Day 17 Step 2) |
| 화면 하양 + `Uncaught Error: Too many re-renders. ...` | `onClick={함수(값)}` 처럼 바로 실행 | `onClick={() => 함수(값)}` |
| `Each child in a list should have a unique "key" prop.` | `map` 결과에 `key` 없음 | 겹치지 않는 값으로 `key` |
| `/about` 본문이 비고 `Functions are not valid as a React child. ...` | `element={AboutPage}` | `element={<AboutPage />}` |
| `error TS2613: ... has no default export.` (화면에서는 ``does not provide an export named 'default'``) | 이름 붙여 내보낸 것을 중괄호 없이 가져옴 | `import { projects } from ...` |
| `error TS2367: ... the types 'number' and 'string \| undefined' have no overlap.` (모든 상세 페이지가 "찾을 수 없어요") | 문자열 `id` 와 숫자 비교 | `Number(id)` |
| `error TS2322: Type 'void' is not assignable to type 'MouseEventHandler<HTMLButtonElement> \| undefined'.` | `onClick={함수(값)}` — 함수를 **불러서** 그 결과(`void`)를 넘김 | `onClick={() => 함수(값)}` |
| `error TS2322: Type '() => Element' is not assignable to type 'ReactNode'.` | `element={AboutPage}` | `element={<AboutPage />}` |
| 메뉴 이동 후 state가 사라짐 | `<a href>` 사용 | `Link`/`NavLink` |
| 폰에서 칸 수가 사양과 반대 | 접두사 없는 class가 모바일이라는 걸 놓침 | 모바일 값을 접두사 없이, 큰 화면을 `sm:` `lg:` 로 |

## 오늘의 체크리스트 (자기 점검표)

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 필기에서 틀린 문제의 **이유**를 지금은 말할 수 있다
- [ ] `error TS...` 는 파일:줄:칸부터, 화면이 하얄 때는 Console 첫 빨간 줄부터 읽는다
- [ ] 오류 없는 버그를 사양표와 비교해 찾았다
- [ ] 버그마다 증상·원인·고친 방법을 기록표에 적었다
- [ ] 내 보충 자료(4장)를 정했고, 오늘 한 개 이상 다시 했다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

코딩 문제 폴더 `checkpoint-test-shop` 을 새 저장소로 올려 제출해요. (워밍업 `checkpoint-warmup` 은 올리지 않아도 돼요)

1. VS Code 터미널에서 `checkpoint-test-shop` 폴더가 열린 상태로:

```bash
git init
git add .
git commit -m "fix: React 점검 버그 8개 고치기와 검색·404 추가"
```

2. GitHub에서 **New repository** → 이름 `checkpoint-test-shop` → **Add a README file 끄기** → **Create repository**
3. 연결하고 올리기 (`내아이디` 는 여러분 GitHub 아이디)

```bash
git remote add origin https://github.com/내아이디/checkpoint-test-shop.git
git branch -M main
git push -u origin main
```

- 보충 시간에 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push`.
- 저장소 주소를 강사가 안내한 방법으로 제출해요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

React 단원 끝! 다음 시간(Day 21)부터 **Next.js** 를 배워요. 오늘 고친 `<BrowserRouter>`·`<Routes>`·`useParams` 가 Next.js에서는 **폴더 구조**로 바뀌어요. 오늘 보충할 곳이 남았다면 Day 21 전에 꼭 한 번 더 보고 오세요.
