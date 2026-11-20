# Day 24. Tailwind 정리 · 포트폴리오 옮기기 · Vercel 배포

> 📅 과정 131~132일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 118분 · 훈련생 실습 총 282분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 지금까지 만든 포트폴리오는 **내 컴퓨터 안에서만** 보여요. 오늘은 옷매무새(브랜드 색·글꼴)를 정리하고, Day 20 작업을 Next.js로 옮긴 뒤, **링크 하나로 누구나 볼 수 있게** 내보내는 흐름을 배워요.
> Figma로 치면 시안을 다듬고 → 프로토타입 **공유 링크**를 만드는 날이에요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

> 📘 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] Tailwind의 `@theme`에 브랜드 색과 글꼴을 등록해 `text-brand`, `font-sans` 같은 클래스로 쓸 수 있다.
- [ ] React Router 코드를 Next.js 폴더 라우팅으로 옮길 때 무엇이 무엇으로 바뀌는지 대응표로 설명할 수 있다.
- [ ] `npm run build`로 배포 전 점검을 하고, GitHub 저장소를 Vercel에 연결해 배포하는 순서를 말할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| `@theme` (테마) | Tailwind 4의 디자인 토큰 등록 자리. 여기 적은 색·글꼴이 **새 클래스**가 된다. Figma의 Variables와 비슷 |
| 디자인 토큰 | 색·글꼴·간격처럼 디자인에서 반복해 쓰는 값에 이름을 붙인 것 (`brand` = `#2563eb`) |
| `usePathname` | 지금 주소(`/projects/cafe-app`)를 알려 주는 Next.js 훅. 브라우저에서만 알 수 있어 클라이언트 컴포넌트에서 쓴다 |
| 배포 (Deploy) | 내 사이트를 인터넷의 서버에 올려 **누구나 주소로 볼 수 있게** 하는 것 |
| 빌드 (Build) | 배포용으로 코드를 압축·정리해 결과물을 만드는 것 (`npm run build`) |
| 린트 (Lint) | 코드에서 실수나 나쁜 습관을 찾아 알려 주는 검사 (`npm run lint`) |
| Vercel (버셀) | Next.js를 만든 회사이자 배포 서비스. GitHub 저장소를 연결하면 자동으로 빌드·배포해 준다 |
| 프로덕션 배포 (Production) | 실제 방문자가 보는 정식 배포. 보통 `main` 브랜치 |
| 프리뷰 배포 (Preview) | `main`이 아닌 브랜치에 올린 것을 미리 보는 임시 주소 (R06 팀 리허설과 프로젝트 1·2에서 많이 써요) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 3분 (합계 5분)

1. VS Code로 `next-portfolio` 폴더를 열고(**File → Open Folder…**) 터미널에서 `npm run dev`.
2. GitHub에 `next-portfolio`가 올라가 있는지 확인해요. (Day 21 "오늘 작업 커밋하기"에서 `git push -u origin main`까지 했어야 해요. 아직이면 지금 Day 21 README 맨 아래를 먼저 하세요.)
3. Day 20 포트폴리오(React + Vite) 프로젝트 폴더 `my-portfolio`가 어디 있는지 확인해 두세요. 3장에서 옮겨 와요. (오늘 작업하는 Next.js 프로젝트는 이름이 다른 `next-portfolio`예요. 두 폴더를 헷갈리지 마세요.)
4. `next-portfolio/public/images/` 에 Day 22에서 복사한 `cafe.jpg` `travel.jpg` `fitness.jpg` 가 있는지 확인하고, 강의 자료 `docs/shared/images/profile-1.jpg`(프로필 사진)도 같은 폴더에 **복사**해 두세요. 4장 "일부러 틀려 보기"에서 써요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. Tailwind 적용 정리

> ⏱ [첫날 1~2교시] 강사 설명 총 20분 · 훈련생 실습 총 32분 (합계 52분)

### 개념 이해 — Tailwind는 어디에 연결돼 있을까?

⏱ 강사 설명 8분

Day 21에서 `--tailwind`로 만들었기 때문에 Tailwind는 **이미 연결돼 있어요.** 어디서 연결됐는지 Day 19(Vite)와 비교해 봐요.

| 무엇을 | Day 19 (Vite) | Next.js (create-next-app이 만든 설정) |
|---|---|---|
| 설치된 패키지 | `tailwindcss`, `@tailwindcss/vite` | `tailwindcss`, `@tailwindcss/turbopack` (`package.json`의 devDependencies) |
| 연결 설정 | `vite.config.ts`의 `plugins: [tailwindcss()]` | `next.config.ts`의 `turbopack: { rules: { '*.css': ... } }` |
| CSS에서 불러오기 | `@import "tailwindcss";` | 똑같이 `app/globals.css`의 `@import "tailwindcss";` |
| 클래스 쓰기 | `className="text-xl"` | 똑같아요 |

> 💡 Tailwind 공식 문서의 Next.js 안내에는 `postcss.config.mjs`를 만드는 방법도 나와요. 우리는 create-next-app이 만들어 준 설정(위 표)을 **그대로** 쓰고, `next.config.ts`의 `turbopack` 부분은 지우지 않아요.

지금까지는 `text-blue-600`처럼 Tailwind 기본 색을 바로 썼어요. 그런데 브랜드 색을 바꾸려면 파일을 다 뒤져야 하죠. **토큰으로 한 번 등록**해 두면 한 곳만 고치면 돼요.

### ✍️ 따라 치기 — Step 1. 브랜드 색을 테마로 등록하기

⏱ 훈련생 실습 9분

`app/globals.css`의 `@import "tailwindcss";` **아래**에 추가합니다.
```css
@theme {
  --color-brand: #2563eb;
  --color-brand-soft: #eff6ff;
}
```
그리고 `app/page.tsx`의 `text-blue-600`을 `text-brand`로 바꿔요.
```tsx
      <p className="text-sm font-bold text-brand">UIUX DESIGNER</p>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

홈의 `UIUX DESIGNER` 글자가 여전히 파란색(`#2563eb`)이에요. `blue-600`과 거의 같은 파랑이지만, 이제는 Tailwind 기본 색이 아니라 **우리가 정한 이름(brand)** 으로 쓰고 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `@theme { ... }` | "여기 적은 값으로 Tailwind 클래스를 만들어 줘" |
| `--color-brand: #2563eb;` | `--color-` 로 시작하면 색 토큰 → `text-brand`, `bg-brand`, `border-brand` 클래스가 생겨요 |
| `--color-brand-soft` | → `bg-brand-soft` 등. 연한 배경용 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

`--color-brand`를 `#e11d48`(분홍빛 빨강)으로 바꾸고 저장 → `text-brand`를 쓴 곳이 **한꺼번에** 바뀌어요. Figma에서 색 변수 하나를 바꾸면 전체가 바뀌는 것과 같아요. 확인 후 마음에 드는 브랜드 색으로 정해 두세요. (Day 25에서 Figma 변수 → 토큰을 본격적으로 다뤄요)

### ✍️ 따라 치기 — Step 2. 글꼴을 Tailwind와 연결하기

⏱ 훈련생 실습 13분

Day 22에서는 글꼴을 `className`으로 `<html>`에 바로 입혔어요. 이번엔 Tailwind의 `font-sans`가 Noto Sans KR을 가리키게 해서, Tailwind 안에서 글꼴도 토큰으로 관리해요.

`app/layout.tsx`의 글꼴 설정에 `variable` 한 줄을 추가합니다.
```tsx
const notoSansKr = Noto_Sans_KR({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sans-kr',
});
```
`<html>`과 `<body>`를 이렇게 바꿉니다. (`className` → `variable`, body에 `font-sans` 추가 — 이 `font-sans`는 "기본 글꼴을 쓴다"는 걸 **눈에 보이게 적어 두는 용도**예요. 아래 설명 참고)
```tsx
    <html lang="ko" className={notoSansKr.variable}>
      <body className="bg-zinc-50 font-sans text-zinc-900">
```
`app/globals.css` 맨 아래에 추가합니다.
```css
@theme inline {
  --font-sans: var(--font-noto-sans-kr);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

글꼴은 그대로 Noto Sans KR이에요. 개발자 도구(F12) → Elements에서 `<body>`를 선택하고 오른쪽 **Computed** 탭의 `font-family`를 보면 `"Noto Sans KR"` 로 시작해요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `variable: '--font-noto-sans-kr'` | 글꼴을 **CSS 변수**로 만들어 달라는 옵션 |
| `className={notoSansKr.variable}` | `<html>`에 그 변수를 등록 (글꼴을 직접 입히지는 않음) |
| `@theme inline { --font-sans: ... }` | Tailwind의 기본 글꼴(`font-sans`)이 그 변수를 쓰게 함. 변수를 가리킬 때는 `inline`을 붙여요 (create-next-app 기본 설정과 같은 방식) |
| `font-sans` (body) | 사실 Tailwind의 기본 스타일(preflight)이 `<html>` 전체에 `--font-sans` 글꼴을 이미 입혀서, 빼도 글꼴은 그대로예요. "여기는 기본 글꼴"이라고 **명시**해 두는 용도라, 나중에 `font-serif` 같은 다른 글꼴로 바꿀 자리가 분명해져요 |

---

## 2. 지금 보고 있는 메뉴 표시하기

> ⏱ [첫날 2~3교시] 강사 설명 총 12분 · 훈련생 실습 총 36분 (합계 48분)

### 개념 이해

⏱ 강사 설명 3분

Day 17의 React Router에는 `NavLink`가 있어서 지금 페이지 메뉴에 `active` 스타일을 줄 수 있었죠. Next.js의 `Link`에는 그 기능이 없어서 **`usePathname`으로 지금 주소를 읽어** 직접 만들어요. 주소는 브라우저에서만 알 수 있으니 **클라이언트 컴포넌트**예요. (Day 23: 필요한 작은 부분만 `'use client'`)

### ✍️ 따라 치기 — Step 3. 지금 페이지 메뉴 표시하기

⏱ 훈련생 실습 30분

`components/NavLink.tsx`를 새로 만들어 칩니다.
```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
```
이어서 같은 파일에 칩니다.
```tsx
  return (
    <Link
      href={href}
      className={isActive ? 'font-bold text-brand' : 'text-zinc-600 hover:text-brand'}
    >
      {children}
    </Link>
  );
}
```
`components/Header.tsx`에서는 import를 하나 추가하고,
```tsx
import NavLink from '@/components/NavLink';
```
메뉴 `<li>` 안의 `<Link href="/" className="hover:text-blue-600">Home</Link>` 3개를 아래처럼 바꿉니다. (로고 `MINJI`의 `Link`는 그대로 두고 `className`에 `text-brand`만 추가해요. Day 21 과제로 **Contact** 메뉴를 만들었다면 그것도 `<NavLink href="/contact">Contact</NavLink>` 로 바꿔요.)
```tsx
          <li>
            <NavLink href="/">Home</NavLink>
          </li>
          <li>
            <NavLink href="/about">About</NavLink>
          </li>
          <li>
            <NavLink href="/projects">Projects</NavLink>
          </li>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`/projects/cafe-app` 상세 페이지에서는 어느 메뉴가 굵고 파랗게 될까요? `startsWith`(~로 시작하는가)를 힌트로 생각해 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `/about` → **About**만 굵은 브랜드 색
- `/projects/cafe-app` → **Projects**가 켜져요. `'/projects/cafe-app'.startsWith('/projects')` 가 `true`라서요.
- `/` → **Home**만. 홈은 `startsWith('/')`로 검사하면 모든 주소가 `/`로 시작해서 늘 켜지니까, 홈만 "정확히 같을 때"로 따로 검사했어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `usePathname()` | 지금 주소의 경로 부분. `/projects/cafe-app?x=1` 이면 `'/projects/cafe-app'` |
| `문자열.startsWith('/projects')` | 그 글자로 **시작하면** `true` |
| `조건 ? A : B` | 삼항 연산자 (Day 02) |
| `{ href, children }: NavLinkProps` | 메뉴 글자(`Home`)는 `children`으로 받아요 (Day 12). `type NavLinkProps` 에 "`href` 는 글자, `children` 은 화면에 그릴 수 있는 것(`ReactNode`)"이라고 적었어요 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`Header.tsx` 전체를 클라이언트 컴포넌트로 만들 수도 있지만, 그러면 헤더 전체 코드가 브라우저로 가요. **주소를 알아야 하는 `NavLink`만** 클라이언트로 두고 `Header`는 서버 컴포넌트로 둔 거예요.

---

## 3. Day 20 포트폴리오를 Next.js로 옮기기

> ⏱ [첫날 3~4교시] 강사 설명 총 34분 · 훈련생 실습 총 42분 (합계 76분)

### 개념 이해 — React Router ↔ Next.js 대응표

⏱ 강사 설명 15분

Day 20 `my-portfolio`의 `src/App.tsx`는 이런 모양이었죠. (읽기만 하세요)
```tsx
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```
바깥 `<Route element={<Layout />}>`가 모든 페이지를 감싸고, `Layout.tsx` 안의 `<Outlet />` 자리에 각 페이지가 들어갔어요. Next.js에서는 이 코드 전체가 **폴더 구조**로 바뀌어요.

| Day 20 (React Router) | Next.js (App Router) |
|---|---|
| `main.tsx`의 `<BrowserRouter>`, `App.tsx`의 `<Routes>` | **필요 없음** (`app/` 폴더 구조가 그 역할) |
| `<Route element={<Layout />}>` + `Layout.tsx`의 `<Outlet />` | `app/layout.tsx` + `{children}` |
| `<Route path="/" element={<HomePage />} />` | `app/page.tsx` |
| `<Route path="/about" element={<AboutPage />} />` | `app/about/page.tsx` |
| `<Route path="/projects" element={<ProjectsPage />} />` | `app/projects/page.tsx` |
| `<Route path="/projects/:slug" element={<ProjectDetailPage />} />` | `app/projects/[slug]/page.tsx` |
| `<Route path="*" element={<NotFoundPage />} />` | `app/not-found.tsx` |
| `import { Link } from 'react-router'` + `<Link to="/about">` | `import Link from 'next/link'` + `<Link href="/about">` |
| `NavLink` + `getNavClassName({ isActive })` | Step 3의 `components/NavLink.tsx` (`usePathname`) |
| `const { slug } = useParams<'slug'>();` | `const { slug } = await props.params;` (페이지 함수에 `async`, `props: PageProps<'/projects/[slug]'>`) |
| 못 찾았을 때 `return (<section>...찾을 수 없어요...</section>)` | `notFound();` → `app/not-found.tsx` 화면 |
| `index.html`의 `<title>My Portfolio</title>` | `export const metadata: Metadata = { title: ... }` |
| `<img src=... alt=... />` | `<Image src=... alt=... width={600} height={400} />` (`next/image`) |
| `import ... from '../data/projects.ts'` (상대 주소 + 확장자) | `import ... from '@/data/projects'` (`@/` + 확장자 없이) |
| 컴포넌트 안 `useState`, `useEffect`, `onClick` | 그 파일 맨 첫 줄에 `'use client'` |

### 파일별로 어디로 옮길까

⏱ 강사 설명 12분

| Day 20 `my-portfolio/` 파일 | Next.js `next-portfolio/` 위치 | 옮길 때 할 일 |
|---|---|---|
| `src/components/Layout.tsx` | `app/layout.tsx` + `components/Header.tsx` | 바깥 틀(`min-h-screen bg-...`)·`<main>`은 `layout.tsx`로, `<header>` 부분은 `Header.tsx`로. `<Outlet />` → `{children}` |
| `Layout.tsx`의 `getNavClassName` + `NavLink` | `components/NavLink.tsx` | `isActive` 계산을 `usePathname`으로 (Step 3) |
| `src/pages/HomePage.tsx` | `app/page.tsx` | `to` → `href`, import 주소 고치기 |
| `src/pages/AboutPage.tsx` | `app/about/page.tsx` | 〃 |
| `src/pages/ProjectsPage.tsx` | `app/projects/page.tsx` | 〃 (태그 필터가 `useState` 라면 Day 22 Step 13처럼 **주소 `?tag=`** 로 바꾸면 `'use client'` 가 필요 없어요. 아니면 그 부분만 `'use client'` 컴포넌트로 떼기) |
| `src/pages/ProjectDetailPage.tsx` | `app/projects/[slug]/page.tsx` | `useParams()` → `await props.params`, 못 찾음 → `notFound()`, `<img>` → `<Image>` |
| `src/pages/NotFoundPage.tsx` | `app/not-found.tsx` | Step 4 |
| `src/components/ProjectCard.tsx` | `components/ProjectCard.tsx` | `to` → `href`, `<img>` → `<Image>` |
| `src/data/projects.ts` | `data/projects.ts` | 내용 그대로 (Day 22에 이미 넣었어요) |
| `src/index.css` | `app/globals.css` | 내가 더한 CSS가 있으면 `@import "tailwindcss";` 아래로 |
| `index.html`의 `<title>` | `app/layout.tsx`의 `metadata` | Day 22 |

### 예시 — 상세 페이지 옮기기

⏱ 강사 설명 7분 · 훈련생 실습 13분

Day 20 `src/pages/ProjectDetailPage.tsx`의 핵심만 줄이면 이래요. (읽기만 하세요)
```tsx
import { useParams, Link } from 'react-router';
import { projects } from '../data/projects.ts';

function ProjectDetailPage() {
  const { slug } = useParams<'slug'>();
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return <section><h1>프로젝트를 찾을 수 없어요</h1></section>;
  }
  return <Link to="/projects">← 프로젝트 목록</Link>;
}
```
Next.js `app/projects/[slug]/page.tsx`에서는 이렇게 바뀌어요. (읽기만 하세요)
```tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';

export default async function ProjectDetailPage(props: PageProps<'/projects/[slug]'>) {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }
  return <Link href="/projects">← 프로젝트 목록</Link>;
}
```
바뀐 곳: import 3줄(`next/link`, `notFound`, `@/data/projects`), `useParams()` → `await props.params`(그리고 `props: PageProps<'/projects/[slug]'>` 타입), 함수에 `async`, 못 찾음 화면 → `notFound()`, `to` → `href`. 나머지(데이터, `find`, Tailwind 클래스)는 **그대로**예요. 타입(`Project`, `projects: Project[]`)은 Day 20에서 쓰던 `types.ts` 를 같은 이름으로 복사해 오면 돼요.

> 💡 Day 20 도전 과제에서 `useEffect`로 `window.scrollTo(0, 0)`을 했다면, 먼저 **빼고** 옮긴 뒤 브라우저에서 확인해 보세요. Next.js 공식 문서에 따르면 `Link`로 이동했을 때 새 페이지가 화면에 보이지 않으면 Next.js가 그 페이지 맨 위로 스크롤해 줘요. 그래도 위치가 남아 불편하면 그때 `useEffect`가 든 작은 `'use client'` 컴포넌트로 다시 넣으면 돼요. (`useEffect`는 클라이언트 컴포넌트에서만 써요 — Day 23)

### ✍️ 따라 치기 — Step 4. 404 페이지 만들기

⏱ 훈련생 실습 15분

대응표의 `path="*"` 줄을 직접 옮겨 봐요. Day 20 `NotFoundPage.tsx`에 해당하는 `app/not-found.tsx`를 만들고 칩니다. (Day 21 도전 과제로 이미 만들었다면 색만 `brand`로 바꿔 보세요.)
```tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-brand px-5 py-2 text-white">
        홈으로 가기
      </Link>
    </section>
  );
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`/projects/hello`(없는 프로젝트)로 가면 어떤 화면이 나올까요? Day 22에서 상세 페이지에 넣은 `notFound()`를 떠올려 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`/hello`, `/projects/hello` 모두 이 화면이 나와요. Day 22에서 `notFound()`를 부른 곳도 이 화면으로 바뀌었어요. 헤더·푸터는 그대로 보여요(layout 안쪽이라서).

### 내 Day 20 작업 옮기기 — 체크리스트

⏱ 훈련생 실습 8분

오늘 실습의 핵심이에요. Day 20 `my-portfolio` 폴더를 VS Code **새 창**(File → New Window)으로 열어 두고, 위 "파일별로 어디로 옮길까" 표를 보며 `next-portfolio`로 **한 페이지씩** 옮기세요. 한 페이지 옮길 때마다 브라우저로 확인!
- [ ] 소개 문장·About 내용·연락처 같은 **글**을 내 것으로 바꾸기
- [ ] `ProjectCard.tsx` 같은 컴포넌트를 `components/`로 복사하기 (확장자 `.tsx` 와 대문자로 시작하는 파일 이름 그대로. 컴포넌트 위의 `type ...Props` 도 같이 옮겨 와요)
- [ ] import 주소를 `@/...`로, **확장자 없이**: `'../components/ProjectCard.tsx'` → `'@/components/ProjectCard'`, `'../data/projects.ts'` → `'@/data/projects'`
- [ ] `to=` → `href=`, `react-router`의 `Link` import → `import Link from 'next/link';`
- [ ] `useState`·`useEffect`·`onClick`이 있는 컴포넌트 파일 **맨 첫 줄**에 `'use client';`
- [ ] `useParams()`를 쓰던 곳은 `page.tsx`의 `await props.params`로 (함수에 `async`, 타입은 `PageProps<'/주소/[slug]'>`)
- [ ] Day 20의 `types.ts`(`Project`) 를 `next-portfolio/types.ts` 에 두고, import 는 `@/types` 로
- [ ] "프로젝트를 찾을 수 없어요" JSX를 돌려주던 곳은 `notFound();` 한 줄로
- [ ] `<img>`는 `<Image>`로: `import Image from 'next/image';` 그리고 `width={600} height={400}`(projects.ts 사진의 원본 크기) 추가. 사진이 `public/images/` 안의 내 파일(`/images/...`)이면 `next.config.ts`에 따로 설정할 것은 없어요 (다른 웹사이트 사진만 `remotePatterns` 허락이 필요 — Day 22 참고 상자)
- [ ] 프로젝트 사진 3장(`cafe.jpg` `travel.jpg` `fitness.jpg`)은 Day 22에 이미 `next-portfolio/public/images/`에 넣었어요. Day 20에서 **내가 따로 추가한** 그림이 있을 때만 그 파일을 `next-portfolio/public/images/`로 복사 (Vite가 만든 `favicon.svg`·`icons.svg`는 옮기지 않아도 돼요)

> 💡 Day 20을 CSS Modules(Day 18)로 꾸몄다면 `*.module.css` 파일을 컴포넌트 옆에 그대로 복사하고 `import styles from './ProjectCard.module.css';` 처럼 쓰면 Next.js에서도 똑같이 동작해요.

---

## 4. 배포 전 점검

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 27분 (합계 33분)

### 개념 이해

⏱ 강사 설명 3분

Vercel은 GitHub에 올린 코드를 가져가서 **`npm run build`를 똑같이 실행**해요. 내 컴퓨터에서 빌드가 실패하면 Vercel에서도 실패해요. 그래서 올리기 전에 내 컴퓨터에서 먼저 확인해요.

### ✍️ 따라 치기 — Step 5. 배포 전 점검하기

⏱ 훈련생 실습 16분

개발 서버를 `Ctrl + C`로 끄고 차례로 실행합니다.
```bash
npm run build
```
```
✓ Compiled successfully in ...
...
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ƒ /projects
└   /projects/[slug]
  ├ ● /projects/cafe-app
  ├ ● /projects/travel-web
  └ ● /projects/fitness-dashboard
```
빨간 `Build error occurred` 나 `Failed to type check.` 없이 이 표가 나오면 통과예요. (내 페이지를 더 만들었다면 줄이 더 있어요. `/projects` 가 `ƒ` 인 건 Day 22 Step 13에서 주소의 `?tag=` 를 읽기 때문이에요.)

**`npm run build` 는 타입도 검사해요.** 빌드 안에 `Running TypeScript ...` 단계가 있고, Next.js 공식 문서도 "TypeScript 오류가 있으면 프로덕션 빌드(`next build`)가 실패한다"고 안내해요. 그래서 `npm run dev` 에서는 화면이 떠도, 타입 오류가 하나라도 있으면 build 는 여기서 멈춰요. 이 빌드를 Vercel도 똑같이 하니까, **내 컴퓨터에서 build 가 통과하면 타입 오류 때문에 배포가 실패할 일은 없어요.**

```bash
npm run lint
```
아무 경고 없이 끝나면 통과예요. Next.js 16부터는 **`npm run build`가 린트를 대신 해 주지 않아서** 따로 실행해야 해요.

### 💥 일부러 틀려 보기 — 타입 오류가 있으면 빌드가 멈춰요

⏱ 훈련생 실습 5분

`components/Header.tsx` 의 `<NavLink href="/about">About</NavLink>` 를 `<NavLink href={42}>About</NavLink>` 로 바꾸고 `npm run build` 를 실행해 보세요.
```
components/Header.tsx(21,22): error TS2322: Type 'number' is not assignable to type 'string'.
Failed to type check.
```
"`href` 는 글자(`string`)여야 하는데 숫자(`number`)를 줬어요" 라는 뜻이에요. (`파일(줄,칸)` 숫자는 내 파일에 따라 달라요.) 이 상태로 GitHub 에 올리면 Vercel 의 빌드 로그에서도 같은 오류로 배포가 멈춰요. **로컬에서 먼저 잡는 이유**예요. 확인했으면 `"/about"` 으로 되돌려 두세요.

### 💥 일부러 틀려 보기 — 린트 경고 읽기

⏱ 훈련생 실습 6분

`app/about/page.tsx`의 `return (` 안, `<h1>` 위에 아래 한 줄을 넣고 `npm run lint`를 실행해 보세요.
```tsx
      <img src="/images/profile-1.jpg" alt="프로필 사진" />
```
```
C:\...\next-portfolio\app\about\page.tsx
  12:7  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` ...  @next/next/no-img-element

✖ 1 problem (0 errors, 1 warning)
```
- 맨 위는 **파일 위치**, `12:7`은 **12번째 줄 7번째 글자**라는 뜻이에요. (숫자는 여러분이 넣은 위치에 따라 달라요)
- `warning`(경고)은 빌드를 막지는 않지만 "`<img>` 대신 `next/image`의 `<Image />`를 쓰면 더 빨라요" 라는 조언이에요.
- 맨 끝 `@next/next/no-img-element` 는 경고를 낸 **규칙 이름**이에요. 이 이름으로 검색하면 설명을 찾을 수 있어요.
확인했으면 그 줄을 지우세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`npm run dev`는 고친 부분만 그때그때 보여 주는 **연습용**, `npm run build`는 사이트 전체를 한 번에 만드는 **실전용**이에요. dev에서 안 열어 본 페이지의 오류는 build에서만 드러나기도 해요.

---

## 5. GitHub에 올리기

> ⏱ [둘째 날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

Day 21에서 연결해 두었으니 오늘 작업을 커밋하고 올리기만 하면 돼요. (자세한 명령은 아래 "오늘 작업 커밋하기")

```bash
git add .
git commit -m "style: 브랜드 색·글꼴 토큰과 현재 메뉴 표시"
git push
```
GitHub의 `next-portfolio` 저장소 페이지에서 오늘 바꾼 파일(`app/globals.css`, `components/NavLink.tsx` 등)과 커밋 메시지가 보이면 준비 끝이에요.

> ⚠️ `.env` 로 시작하는 파일(비밀 키)은 `.gitignore`에 들어 있어 올라가지 않아요. 비밀 값은 GitHub에 절대 올리지 않아요.

---

## 6. Vercel로 배포하기 (화면 흐름)

> ⏱ [둘째 날 1~2교시] 강사 설명 총 23분 · 훈련생 실습 총 9분 (합계 32분)

⏱ 바로 아래 본문 — 강사 설명 3분

> 이 장은 **화면 흐름을 익히는 설명**이에요. 화면의 버튼 이름은 Vercel이 바꿀 수 있으니, 비슷한 이름을 찾아 누르세요. 확인한 공식 문서: https://vercel.com/docs/git , https://vercel.com/docs/git/vercel-for-github

### 흐름 한눈에 보기

⏱ 강사 설명 1분 · 훈련생 실습 3분

```
내 컴퓨터 ──git push──▶ GitHub (next-portfolio 저장소) ──자동 연결──▶ Vercel ──npm run build──▶ https://next-portfolio-xxxx.vercel.app
```

### 1) Vercel 가입

⏱ 강사 설명 1분 · 훈련생 실습 3분

1. vercel.com 에 들어가 **Sign Up**.
2. 플랜은 개인용 **Hobby**를 고릅니다.
3. 가입 방법은 **GitHub로 가입**을 고르면 편해요. GitHub 화면이 열리면 Vercel이 내 GitHub 계정에 접근해도 되는지 묻는데, 허락(Authorize)해야 저장소를 가져올 수 있어요. (이메일로 가입했다면 나중에 GitHub를 따로 연결해야 해요.)

### 2) 저장소 가져오기 (Import)

⏱ 강사 설명 2분 · 훈련생 실습 3분

1. 대시보드 오른쪽 위 **Add New… → Project** 를 누릅니다. (주소창에 `https://vercel.com/new` 를 직접 열어도 같은 화면이에요)
2. 내 GitHub 저장소 목록이 나와요. `next-portfolio` 옆의 **Import** 를 누릅니다.
   - 목록에 저장소가 없으면: 아래쪽 **Adjust GitHub App Permissions**(또는 **Configure GitHub App**) → **Repository access** 에서 `next-portfolio`를 추가하거나 **All repositories** 선택 → **Save**.

### 3) 설정 확인 (Configure Project)

⏱ 강사 설명 6분

| 항목 | 할 일 |
|---|---|
| Project Name | `next-portfolio` (주소에 쓰여요. 바꿔도 돼요) |
| Framework Preset | **Next.js** 로 자동 선택돼 있는지 확인 |
| Root Directory | 그대로 (`package.json`이 저장소 맨 위에 있으니까요) |
| Build and Output Settings | 그대로 (`npm run build`를 알아서 써요) |
| Environment Variables | 오늘은 없음 |

**Deploy** 를 누르면 빌드 기록(로그)이 흘러가요. 내 컴퓨터의 `npm run build`와 같은 내용이에요.

### 4) 배포 완료 후

⏱ 강사 설명 3분

- 축하 화면과 함께 `https://프로젝트이름-xxxx.vercel.app` 같은 주소가 생겨요. 이 주소를 휴대폰으로도 열어 보세요.
- 이제부터 `main` 브랜치에 `git push` 할 때마다 Vercel이 **자동으로 다시 배포**해요(프로덕션 배포).
- `main`이 아닌 브랜치에 올리면 **프리뷰 배포** 주소가 따로 생겨요. Pull Request에는 Vercel 봇이 프리뷰 주소를 댓글로 남겨요. (R06 팀 리허설과 프로젝트 1·2에서 써요)

### 배포가 실패했다면

⏱ 강사 설명 7분

| 로그에서 보이는 것 | 원인 | 해결 |
|---|---|---|
| `Module not found: Can't resolve '@/components/header'` | 대소문자 다른 import (Linux 서버는 대소문자를 엄격히 구분) | 파일 이름과 똑같이 고쳐서 다시 push |
| `Build error occurred` | 내 컴퓨터에서도 build가 실패하는 코드 | 내 컴퓨터에서 `npm run build`로 먼저 재현 → 고치고 push |
| `error TS2322: Type '...' is not assignable to type '...'.` 그리고 `Failed to type check.` | 타입이 안 맞는 코드. `npm run dev` 에서는 화면이 떠도 build 는 타입을 검사해서 멈춰요 | 로그의 `파일(줄,칸)` 으로 가서 고치기 → 내 컴퓨터에서 `npm run build` 통과 확인 → push |
| 저장소가 Import 목록에 없음 | Vercel GitHub App에 저장소 권한이 없음 | 2)의 권한 조정 |

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 119분

### 기본 과제 — 푸터 컴포넌트 (바깥 링크)

⏱ 훈련생 실습 73분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

1. `exercises/components/Footer.tsx`를 `next-portfolio/components/Footer.tsx` 위치로 **복사**(새 파일)하고 TODO 1~3을 채우세요.
2. TODO 4는 `app/layout.tsx`를 **직접 고쳐요.** (덮어쓰지 않아요. 여러분이 바꾼 브랜드·글꼴 설정이 그대로 남아야 하니까요)
   - 4-1. `import Header from '@/components/Header';` 줄 **바로 아래**에 `import Footer from '@/components/Footer';` 추가
   - 4-2. `<footer className="py-8 ...">` 부터 `</footer>` 까지 지우고, 그 자리에 `<Footer />` 한 줄

할 일 요약:
1. 푸터에 GitHub·Instagram **바깥 링크** 2개를 `<a>`로 만들기
2. 두 링크에 `target="_blank"`, `rel="noopener noreferrer"` 넣기
3. 두 링크에 `hover:text-brand` 넣기
4. `layout.tsx`에서 `Footer`를 불러와 기존 `<footer>`를 `<Footer />`로 바꾸기 (4-1 import, 4-2 교체)

확인: 모든 페이지 아래에 링크 2개가 보이고, 누르면 **새 탭**으로 열리면 성공.

### 오늘의 진짜 과제 — 내 포트폴리오 옮기고 배포 준비

⏱ 훈련생 실습 4분

3장의 체크리스트대로 Day 20 작업을 옮긴 뒤, Step 5(`npm run build`, `npm run lint`)를 통과시키고 GitHub에 push 하세요. 정답 파일은 없어요. 여러분 각자의 작품이니까요.

### 도전 과제 — 모바일 메뉴

⏱ 훈련생 실습 22분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md`를 읽고 직접 설계해 보세요. 좁은 화면에서 "메뉴" 버튼으로 펼치는 메뉴예요.

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev` 로 실행되는 프로젝트)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 훅으로 저장할 때마다 lint 돌리기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **훅(hook)이란?** 정해진 순간(예: AI가 파일을 고친 **뒤**)에 **반드시 실행되는 명령**이에요. CLAUDE.md가 "부탁"이라면 훅은 "자동 규칙"이에요. `.claude/settings.json` 의 `hooks` 에 적어요. 훅은 **내 컴퓨터에서 명령을 실행**하니 이해한 내용만 저장해요. 잘 돌면 **화면에 아무것도 안 떠요** — `/hooks` 와 기록 화면(`Ctrl + O`)으로 확인해요.
>
> 자세한 설명: [훅](../../docs/AI-실무-설계.md#훅)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) — 훅 | 자동화 설정자 | **훅(hooks)** 으로 검증을 자동화 |

1. **맥락 주기**: 훅 설정은 **프로젝트 폴더의** `.claude/settings.json` 에 둬요(Day 22에서 만든 파일에 `hooks` 를 더해요). 예시는 [AI 실무 설계 — 훅](../../docs/AI-실무-설계.md#훅)에 있어요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
Edit 나 Write 로 파일을 바꾼 뒤마다 npm run lint 를 실행하는 PostToolUse 훅을 .claude/settings.json 에 넣고 싶어.
lint 가 실패하면 너(Claude)에게 결과가 돌아가게 해 줘. Windows 에서 돌아가야 하고 jq 는 쓰지 마.
바꾸기 전에 설정 내용을 먼저 보여 줘.
```

3. **검증**: `/hooks` 로 훅이 등록됐는지 보고, 일부러 lint 오류를 만든 뒤 Claude에게 파일 하나를 고치게 해요. **성공하면 화면에 아무것도 안 떠요.** 실패가 Claude에게 전달됐는지 `Ctrl + O`(기록 화면)에서 확인해요. 훅은 내 컴퓨터에서 명령을 실행하니 이해한 내용만 저장해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

> 🧩 **안 될 때**: 훅이 안 돌면 기록 화면(`Ctrl + O`)의 오류를 읽고, 설계 문서의 예시와 비교해요. 그래도 안 되면 강사 시연으로 확인해요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `text-brand`를 줬는데 색이 안 바뀜 | `@theme`의 이름이 `--color-` 로 시작하지 않음(`--brand`), 또는 오타 | `--color-brand` 처럼 `--color-` + 이름 |
| 글꼴이 기본 글꼴로 돌아감 | `<html>`에 `className={notoSansKr.variable}`을 안 줌(또는 `.className`과 섞어 씀), 또는 `globals.css`의 `@theme inline { --font-sans: ... }`을 빠뜨림 | Step 2의 `variable` 옵션·`<html>`·`@theme inline` 세 곳 확인 (`<body>`의 `font-sans`는 없어도 글꼴이 적용돼요) |
| ``You're importing a module that depends on `usePathname` into a React Server Component module.`` | `NavLink.tsx` 첫 줄에 `'use client'`가 없음 | 맨 첫 줄에 `'use client';` |
| 모든 페이지에서 Home 메뉴가 켜짐 | 홈도 `startsWith('/')`로 검사 | 홈은 `pathname === '/'` 로 따로 |
| `error TS2741: Property 'children' is missing in type '{ href: string; }' but required in type 'NavLinkProps'.` | `NavLinkProps` 에 적은 값(`href`, `children`)을 빠뜨리고 씀 | 두 값을 모두 넣기: `<NavLink href="/">Home</NavLink>` |
| `npm run lint`에 `no-img-element` 경고 | `<img>` 사용 | `next/image`의 `Image`로 |
| `git push` 에서 `rejected ... (fetch first)` | GitHub 쪽에 내 컴퓨터에 없는 커밋이 있음(예: GitHub에서 README를 만듦) | `git pull` 후 다시 `git push` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `@theme`의 `--color-brand`가 `text-brand`/`bg-brand` 클래스가 되는 걸 안다
- [ ] 대응표를 보고 `<Route path="/projects/:slug">` 가 어떤 폴더가 되는지 말할 수 있다
- [ ] `useParams()` 대신 `await props.params`(+ `PageProps`), `to` 대신 `href`를 쓴다
- [ ] 배포 전에 `npm run build`와 `npm run lint`를 내 컴퓨터에서 통과시킨다 (build 는 타입 오류도 잡아요)
- [ ] GitHub push → Vercel 자동 배포 흐름을 그림으로 설명할 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`next-portfolio` 터미널에서 (Day 21에 GitHub 연결을 끝냈으니 세 줄씩이면 돼요):
```bash
git add .
git commit -m "style: 브랜드 색·글꼴 토큰, 현재 메뉴 표시, 404 페이지"
git push
```
과제와 Day 20 옮기기를 하면서 **의미 있는 단위마다** 커밋해 보세요.
```bash
git add .
git commit -m "feat: 푸터 바깥 링크 추가"
git push
```
```bash
git add .
git commit -m "feat: Day 20 포트폴리오 내용 옮기기"
git push
```
> 💡 커밋 메시지 앞머리: 기능 추가 `feat:`, 버그 수정 `fix:`, 모양만 바꿈 `style:`, 문서 `docs:`.
> Vercel에 연결했다면 `git push` 할 때마다 배포 주소의 사이트도 자동으로 새로 바뀌어요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간에는 Day 21~24를 **복습**하고(Next.js 복습), 이어서 `next-shop` 에 상품 상세·검색(`?q=`)·404·로딩 화면을 붙이는 **Next.js 실습**을 해요. (복습 회차를 건너뛰는 반은 바로 실습으로 가요)
그다음 단원은 **Figma → 코드**예요. 오늘 `@theme`에 손으로 적은 브랜드 색·글꼴을, Figma의 **Variables(변수)** 에서 읽어 와 디자인 토큰 파일로 정리하는 방법을 배워요. Dev Mode로 시안의 수치를 정확히 읽는 법도 함께요.
