# Next.js 복습

> 📅 과정 133~134일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 39분 · 훈련생 실습 총 361분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 21~24에서 Next.js의 **폴더 = 주소**, `[slug]` 동적 라우트, 서버·클라이언트 컴포넌트, `next/image`, 메타데이터, 빌드·배포를 배웠어요. 오늘은 그걸 **표 한 장**과 **결과 맞히기 문제**로 정리하고, 작은 포트폴리오를 **처음부터 빠르게 한 번 더** 만들어요.
> Figma로 치면 "새 파일 → 페이지 → 컴포넌트 → 프로토타입 → 공유 링크"를 한 번에 다시 해 보는 연습이에요. 다음 실습 회차와 팀 프로젝트는 모두 Next.js라서, 오늘 손에 붙여 두면 편해요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.

> 📘 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 파일 위치만 보고 주소를, 컴포넌트가 하는 일만 보고 서버/클라이언트를 고를 수 있다.
- [ ] `create-next-app` 부터 목록 → `[slug]` 상세 → 404 → `npm run build` 까지 혼자 만들 수 있다.
- [ ] 빌드 결과 표의 `○` `●` `ƒ` 가 무슨 뜻인지 읽고, 배포 전 점검 순서를 말할 수 있다.
- [ ] Next.js 코드의 타입(`PageProps`, `Metadata`, `type ...Props`)을 읽고, 타입 오류 메시지의 뜻을 말할 수 있다.
- [ ] 값마다 "서버 / 주소(URL) / `useState` / Context" 중 어디에 둘지 고를 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 | 처음 배운 곳 |
|---|---|---|
| App Router / 파일 기반 라우팅 | `app/` 안의 **폴더 이름 = 주소**, 그 안의 `page.tsx` = 화면 | Day 21 |
| `layout.tsx` / `children` | 여러 페이지를 감싸는 틀 / 그 안에 끼워지는 지금 페이지 | Day 21 |
| `Link` (`next/link`) | 사이트 안 이동. `href` 를 써요 (React Router는 `to`) | Day 21 |
| `[slug]` 폴더 / `params` | 아무 값이나 받는 주소 자리 / 그 값이 담긴 상자. **Promise라 `await`** | Day 22 |
| `PageProps<'/projects/[slug]'>` / `LayoutProps<'/'>` | 페이지·레이아웃이 받는 값의 **타입**. Next.js가 자동으로 만들어 줘서 import 없이 써요 | Day 21·22 |
| `searchParams` | 주소의 `?` 뒤 값(`?tag=모바일`). `params` 처럼 Promise. 필터·검색어처럼 공유될 화면 상태는 여기에 | Day 22 |
| `Metadata` / `type ...Props` / `import type` | 탭 제목 객체의 모양 / 컴포넌트가 받는 값의 모양 / 타입만 가져오기 | Day 12·21 |
| Context / Provider | 여러 컴포넌트가 props 없이 같이 쓰는 값. Provider 는 `'use client'` | Day 17·23 |
| `notFound()` | 404 화면을 보여 주고 멈추기 | Day 22 |
| `next/image` (`Image`) | 사진 컴포넌트. 문자열 주소면 `width`·`height` 필수 | Day 22 |
| `metadata` / `generateMetadata` | 탭 제목·설명. 고정이면 객체, 데이터에 따라 바뀌면 함수 | Day 22 |
| `generateStaticParams` | 빌드 때 미리 만들 `[slug]` 목록 | Day 22 |
| 서버 컴포넌트 | 기본값. 서버에서 화면을 완성해 보냄. 데이터 읽기 OK, `useState`·`onClick` ✕ | Day 23 |
| 클라이언트 컴포넌트 | 파일 맨 위 코드 줄에 `'use client'`. 클릭·입력·`useState`·`usePathname` OK | Day 23·24 |
| `npm run build` / `npm run lint` | 배포용 결과물 만들기 / 코드 검사. 배포 전에 내 컴퓨터에서 둘 다 통과 | Day 24 |
| `○` `●` `ƒ` | 빌드 표의 기호: 미리 만든 페이지 / `generateStaticParams` 로 미리 만든 페이지 / 들어올 때마다 만드는 페이지 | Day 22·24 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

1. 바탕화면의 `next-course` 폴더(Day 21에 만든, Git 저장소가 **아닌** 폴더)를 VS Code로 엽니다. 터미널이 `...\next-course>` 인지 확인해요. (`next-portfolio` **안**이 아니에요!)
2. `node -v` 가 `v20.9.0` 이상인지 확인 (Day 21).
3. 강의 자료 `05-nextjs/day24a-review/` 를 옆에 열어 두세요.

```
next-course/
├─ next-portfolio/   ← Day 21~24 (오늘은 건드리지 않아요)
├─ next-shop/        ← Day 23 (다음 실습 회차에서 써요)
└─ next-review/      ← 오늘 Step 1에서 만들어요
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 한눈에 보는 Day 21~24

> ⏱ [첫날 1교시] 강사 설명 10분

| 하고 싶은 것 | Next.js에서 | React(Vite)였다면 | ✔/✘ |
|---|---|---|---|
| 페이지(주소) 추가 | `app/about/page.tsx` 파일 만들기 | `<Route path="/about" ...>` | |
| 모든 페이지 공통 틀 | `app/layout.tsx` + `{children}` | `Layout` + `<Outlet />` | |
| 사이트 안 이동 | `import Link from 'next/link';` → `<Link href="/about">` | `<Link to="/about">` | |
| 상세 페이지 | `app/projects/[slug]/page.tsx` + `const { slug } = await props.params;` | `:slug` + `useParams()` | |
| 없는 데이터 | `notFound();` → `app/not-found.tsx` | "찾을 수 없어요" JSX를 return | |
| 사진 | `<Image src="/images/cafe.jpg" alt="..." width={600} height={400} />` | `<img>` | |
| 탭 제목 | `export const metadata = { title: 'About' };` | `index.html` 의 `<title>` | |
| 데이터 읽기 | 서버 컴포넌트에서 `await` (파일 읽기도 OK) | `useEffect` + `fetch` + 로딩 state | |
| 클릭·입력 | 그 파일 맨 위에 `'use client';` | 모든 컴포넌트가 원래 브라우저에서 | |
| 지금 메뉴 표시 | `usePathname()` (클라이언트) | `NavLink` | |
| 배포 | `npm run build`·`npm run lint` 통과 → `git push` → Vercel이 자동 빌드 | | |

---

## 2. 손으로 풀어 보는 문제

> ⏱ [첫날 1~2교시] 훈련생 실습 40분

코드는 **읽기만 하세요.** 답을 적은 뒤 정답을 여세요.

### 🤔 예상해 보기 — 문제 1. 파일과 주소

⏱ 훈련생 실습 3분

다음 파일은 각각 어떤 주소가 될까요? 주소가 안 되는 파일도 있어요.
① `app/contact/page.tsx` ② `app/projects/[slug]/page.tsx` ③ `app/blog/post.tsx` ④ `components/Header.tsx` ⑤ `app/About/page.tsx`

<details>
<summary>정답 보기</summary>

① `/contact` ② `/projects/아무거나` (예: `/projects/cafe-app`) ③ **주소 없음** — 이름이 `page.tsx` 여야 페이지가 돼요 ④ **주소 없음** — `app/` 밖이에요 ⑤ `/About` — 폴더 이름이 그대로 주소가 돼요. 주소는 소문자로 짓는 게 약속이에요. (Day 21)
</details>

### 🤔 예상해 보기 — 문제 2. await 를 빼면

⏱ 훈련생 실습 4분

```tsx
export default async function ProjectDetailPage(props: PageProps<'/projects/[slug]'>) {
  const { slug } = props.params;
  return <h1>{slug}</h1>;
}
```
`npm run build` 의 결과와, `npm run dev` 로 `/projects/cafe-app` 을 열었을 때 화면과 터미널은?

<details>
<summary>정답 보기</summary>

`npm run build` 는 **타입 오류**로 멈춰요: `error TS2339: Property 'slug' does not exist on type 'Promise<{ slug: string; }>'.` / `Failed to type check.` (`slug` 는 Promise 안에 있어요)
`npm run dev` 에서는 제목이 **텅 비고**, 터미널에 ``Error: Route "/projects/[slug]" used `params.slug`. `params` is a Promise and must be unwrapped with `await` or `React.use()` before accessing its properties.``
`params` 는 Promise라 `const { slug } = await props.params;` 로 꺼내요. (Day 22 틀려 보기, nextjs.org `page.tsx` 문서: "Since the `params` prop is a promise, you must use async/await")
</details>

### 🤔 예상해 보기 — 문제 3. 서버일까, 클라이언트일까?

⏱ 훈련생 실습 3분

아래 일을 하는 컴포넌트는 서버(기본)와 클라이언트(`'use client'`) 중 어느 쪽이어야 할까요?
① `data/products.json` 을 `readFile` 로 읽기 ② 하트를 누르면 ♡ ↔ ♥ ③ 지금 주소에 맞는 메뉴를 굵게 ④ 프로젝트 카드 모양만 그리기 ⑤ API 비밀 키를 써서 데이터 받기

<details>
<summary>정답 보기</summary>

① 서버 ② 클라이언트 (`useState`·`onClick`) ③ 클라이언트 (`usePathname`) ④ 서버 (보여 주기만 하면 서버가 기본) ⑤ 서버 (브라우저로 가면 키가 보여요). 클라이언트는 **필요한 가장 작은 부분에만** (Day 23)
</details>

### 🤔 예상해 보기 — 문제 4. 서버 컴포넌트에 useState

⏱ 훈련생 실습 3분

`'use client'` 가 **없는** `ProductCard.tsx` 에 `import { useState } from 'react';` 와 `useState` 를 쓰면?

<details>
<summary>정답 보기</summary>

빨간 오류 창: ``You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.`` (Day 23 틀려 보기) 그 부분을 떼어 `'use client'` 파일로 만들어요.
</details>

### 🤔 예상해 보기 — 문제 5. console.log 는 어디에?

⏱ 훈련생 실습 3분

```tsx
// app/page.tsx (서버 컴포넌트)
console.log('A');
// components/LikeButton.tsx ('use client') 의 handleClick 안
console.log('B');
```
페이지를 열고 하트를 누르면 `A` 와 `B` 는 각각 어디에 찍힐까요?

<details>
<summary>정답 보기</summary>

`A` 는 **VS Code 터미널**(서버). 개발 중에는 브라우저 콘솔에도 `Server` 꼬리표를 달고 옮겨 보여 줘요. `B` 는 **브라우저 콘솔에만** (꼬리표 없음). (Day 23)
</details>

### 🤔 예상해 보기 — 문제 6. Image 크기

⏱ 훈련생 실습 3분

```tsx
<Image src="/images/cafe.jpg" alt="카페 앱" className="w-full" />
```
저장하면?

<details>
<summary>정답 보기</summary>

오류: `Image with src "/images/cafe.jpg" is missing required "width" property.` 문자열 주소면 사진 비율을 미리 알 수 없어 `width={600} height={400}` 를 **둘 다** 알려 줘야 해요. 실제 보이는 크기는 `className` 이 정해요. (Day 22 Step 6·7)
</details>

### 🤔 예상해 보기 — 문제 7. 탭 제목

⏱ 훈련생 실습 3분

`app/layout.tsx` 에 `title: { default: 'Next 복습', template: '%s | Next 복습' }`, `app/projects/page.tsx` 에 `title: 'Projects'` 가 있어요. ① `/` ② `/projects` 의 탭 제목은?

<details>
<summary>정답 보기</summary>

① `Next 복습` (자기 제목이 없으니 `default`) ② `Projects | Next 복습` (`%s` 자리에 `Projects`) (Day 22 Step 10)
</details>

### 🤔 예상해 보기 — 문제 8. 서버에서 함수를 넘기면

⏱ 훈련생 실습 3분

서버 컴포넌트 `page.tsx` 에서 `<LikeButton onClick={() => console.log('hi')} />` 처럼 **함수**를 클라이언트 컴포넌트에 넘기면?

<details>
<summary>정답 보기</summary>

오류: `Event handlers cannot be passed to Client Component props.` 서버 → 클라이언트로는 글자·숫자·참거짓·배열·객체만 보낼 수 있어요(직렬화). 함수는 **클라이언트 컴포넌트 안에서** 만들어요. (Day 23)
</details>

### 🤔 예상해 보기 — 문제 9. 빌드 표 읽기

⏱ 훈련생 실습 3분

`npm run build` 결과예요. 각 기호는 무슨 뜻일까요?
```
┌ ○ /
├ ○ /projects
└   /projects/[slug]
  ├ ● /projects/cafe-app
  ...
```

<details>
<summary>정답 보기</summary>

`○` (Static) 빌드 때 **미리 만든** 페이지. `●` (SSG) `generateStaticParams` 가 알려 준 slug로 **미리 만든** 상세 페이지. 만약 `generateStaticParams` 가 없었다면 `/projects/[slug]` 는 `ƒ` (Dynamic, 들어올 때마다 만드는 페이지)였어요. (Day 22 Step 12)
</details>

### 🤔 예상해 보기 — 문제 10. 배포 순서

⏱ 훈련생 실습 3분

아래를 배포 순서대로 놓아 보세요.
ⓐ Vercel이 `npm run build` 를 실행 ⓑ 내 컴퓨터에서 `npm run build`·`npm run lint` 통과 ⓒ `git push` ⓓ `https://...vercel.app` 주소에 새 화면

<details>
<summary>정답 보기</summary>

ⓑ → ⓒ → ⓐ → ⓓ. Vercel은 GitHub의 코드로 **똑같이 빌드**하니까, 내 컴퓨터에서 빌드가 실패하면 Vercel에서도 실패해요. Next.js 16부터는 `npm run build` 가 린트를 대신 해 주지 않아서 `npm run lint` 도 따로 해요. (Day 24 Step 5)
</details>

### 🤔 예상해 보기 — 문제 11. 빨간 밑줄

⏱ 훈련생 실습 3분

```tsx
const project = projects.find((item) => item.slug === slug);
return <h1>{project.title}</h1>;
```
`project.title` 의 `project` 아래에 빨간 밑줄이 생겼어요. 마우스를 올리면 뭐라고 나올까요? 어떻게 고칠까요?

<details>
<summary>정답 보기</summary>

`error TS18048: 'project' is possibly 'undefined'.` — `find` 는 못 찾으면 `undefined` 를 돌려주니까요(결과 타입 `Project` 또는 `undefined`). `if (!project) { notFound(); }` 를 `project` 쓰기 **전에** 두면, `notFound()` 가 돌아오지 않는 함수라서 그 아래에서는 `project` 가 `Project` 로 **좁혀져요**. (Day 22 Step 5)
</details>

### 🤔 예상해 보기 — 문제 12. `searchParams`

⏱ 훈련생 실습 3분

```tsx
export default async function ProjectsPage(props: PageProps<'/projects'>) {
  const { tag } = await props.searchParams;
  const selectedTag = tag;
  const visible = selectedTag
    ? projects.filter((p) => p.tags.includes(selectedTag))
    : projects;
```
`npm run build` 가 `Argument of type 'string | string[]' is not assignable to parameter of type 'string'.` 라고 멈춰요. 왜일까요? 어떻게 고칠까요?

<details>
<summary>정답 보기</summary>

주소는 사용자가 마음대로 칠 수 있어서 `?tag=a&tag=b` 처럼 **여러 번**(`string[]`)이거나 **없을 수도**(`undefined`) 있어요. 그래서 `tag` 의 타입이 `string` 또는 `string[]` 또는 `undefined` 예요. `typeof tag === 'string' ? tag : undefined` 로 글자일 때만 쓰도록 **좁혀요**. (Day 22 Step 13)
</details>

### 🤔 예상해 보기 — 문제 13. 이 값은 어디에 둘까?

⏱ 훈련생 실습 3분

다음 값은 서버 컴포넌트 / 주소(URL) / `useState` / Context 중 어디에 두는 게 알맞을까요?
① 상품 목록 데이터 ② 링크로 보내면 친구도 같은 필터로 보이길 원하는 카테고리 ③ 메뉴가 열렸는지 ④ 헤더와 카드가 같이 쓰는 찜 개수

<details>
<summary>정답 보기</summary>

① **서버 컴포넌트** (`await` 로 읽기) ② **주소** `?category=` (공유·북마크·새로고침에도 그대로) ③ **`useState`** (한 화면 안에서만 쓰는 값) ④ **Context** (여러 컴포넌트가 같이 쓰는 브라우저 값, Provider 는 `'use client'`). (Day 22 Step 13, Day 23 마지막 표)
</details>

> 📝 **채점해 보기**: 13문제 중 몇 개? 틀린 문제의 Day 번호를 적어 두고 아래 실습에서 같은 코드를 만나면 동그라미!

---

## 3. 작은 실습 — 빠르게 다시 만드는 포트폴리오

> ⏱ [첫날 2교시~둘째 날 2교시] 강사 설명 총 6분 · 훈련생 실습 총 192분 (합계 198분)

### 개념 이해

⏱ 강사 설명 6분

Day 21~22에서 이틀 걸린 포트폴리오를, 오늘은 **한 번에** 다시 만들어요. 설명은 짧게, 코드는 같은 모양이에요. 막히면 표 옆의 "배운 곳"을 열어 보세요.

| 주소 | 파일 | 종류 |
|---|---|---|
| `/` | `app/page.tsx` | 서버 |
| `/projects` | `app/projects/page.tsx` | 서버 |
| `/projects/:slug` | `app/projects/[slug]/page.tsx` | 서버 + 클라이언트 `LikeButton` |
| 없는 주소 | `app/not-found.tsx` | 서버 |
| (모든 페이지) | `app/layout.tsx` + `components/Header.tsx` + 클라이언트 `components/NavLink.tsx` | |

### ✍️ 따라 치기 — Step 1. 프로젝트 만들고 재료 넣기

⏱ 훈련생 실습 7분

① `next-course` 터미널에서 **한 줄로** 칩니다. (Day 21과 같고 이름만 달라요)

```bash
npx create-next-app@latest next-review --ts --tailwind --eslint --app --no-src-dir --no-react-compiler --no-cache-components --import-alias "@/*" --no-agents-md --use-npm
```

② **File → Open Folder…** 로 `next-course\next-review` 를 엽니다.
③ `app/globals.css` 를 **전부 지우고** 한 줄만:

```css
@import "tailwindcss";
```

④ 재료 복사: `docs/shared/types.ts` 를 프로젝트 맨 위(`app` 과 같은 높이)에 `types.ts` 로 복사. 프로젝트 맨 위에 `data` 폴더 → `docs/shared/projects.ts` 를 복사하고 첫 줄 import 의 `'./types'` 만 `'@/types'` 로 고침. `public` 안에 `images` 폴더 → `docs/shared/images/` 의 `cafe.jpg` `travel.jpg` `fitness.jpg` 복사. 프로젝트 맨 위에 `components` 폴더 만들기.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

아직 `npm run dev` 는 켜지 않아요. 탐색기에 `app/` `components/` `data/projects.ts` `public/images/` 3장이 보이면 OK.

### ✍️ 따라 치기 — Step 2. 레이아웃과 지금 메뉴 표시

⏱ 훈련생 실습 54분

① `components/NavLink.tsx` (클라이언트 — 지금 주소를 알아야 하니까)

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

**바로 아래에**:

```tsx
  return (
    <Link href={href} className={isActive ? 'font-bold text-blue-600' : 'text-zinc-600 hover:text-blue-600'}>
      {children}
    </Link>
  );
}
```

② `components/Header.tsx` (서버)

```tsx
import Link from 'next/link';
import NavLink from '@/components/NavLink';

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold">REVIEW</Link>
```

**바로 아래에**:

```tsx
        <ul className="flex gap-6 text-sm">
          <li><NavLink href="/">Home</NavLink></li>
          <li><NavLink href="/projects">Projects</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
```

③ `app/layout.tsx` 를 **전부 지우고** 칩니다.

```tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Next 복습',
    template: '%s | Next 복습',
  },
  description: 'Next.js 복습용 포트폴리오',
};
```

**바로 아래에**:

```tsx
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="bg-zinc-50 text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
```

④ `app/page.tsx` 를 **전부 지우고** 칩니다.

```tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <section>
      <p className="text-sm font-bold text-blue-600">NEXT.JS REVIEW</p>
      <h1 className="mt-2 text-4xl font-bold">Day 21~24 다시 보기</h1>
      <Link href="/projects" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        프로젝트 보기
      </Link>
    </section>
  );
}
```

⑤ 이제 켜요: `npm run dev` → `localhost:3000`

### 🔍 결과 확인

⏱ 훈련생 실습 3분

흰 헤더에 `REVIEW` 와 `Home`(파랗고 굵게) `Projects`. 탭 제목 `Next 복습`. `프로젝트 보기` 를 누르면 `404 This page could not be found.` — 아직 `/projects` 폴더가 없으니 정상이에요.
> 📄 `AGENTS.md` 가 생겼다면 Day 21에서 본 그 파일이에요(AI 코딩 도구 안에서 켰을 때만 생겨요). 그대로 두세요.

### ✍️ 따라 치기 — Step 3. 목록 페이지와 next/image

⏱ 훈련생 실습 27분

`app/projects/page.tsx` 를 만들고 칩니다.

```tsx
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects',
};
```

**바로 아래에**:

```tsx
export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            {/* 카드는 다음 조각 */}
          </li>
        ))}
      </ul>
    </section>
  );
}
```

`{/* 카드는 다음 조각 */}` 줄을 지우고 그 자리에:

```tsx
            <Link
              href={`/projects/${project.slug}`}
              className="block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
            >
              <Image src={project.thumbnail} alt={project.title} width={600} height={400} className="h-40 w-full bg-zinc-200 object-cover" />
              <div className="p-4">
                <h2 className="font-bold">{project.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{project.summary}</p>
              </div>
            </Link>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/projects` → 사진이 있는 카드 3장, 메뉴 `Projects` 가 굵게, 탭 제목 `Projects | Next 복습` (문제 7). 카드를 누르면 아직 404.

### ✍️ 따라 치기 — Step 4. 상세 페이지 — await params와 notFound

⏱ 훈련생 실습 32분

(타입은 Day 22와 같아요: `PageProps<'/projects/[slug]'>` · `Promise<Metadata>` · `{ slug: string }[]`)
`app/projects` 안에 `[slug]` 폴더 → `page.tsx`. 위쪽:

```tsx
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects } from '@/data/projects';

export function generateStaticParams(): { slug: string }[] {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
```

**바로 아래에** 탭 제목 함수:

```tsx
export async function generateMetadata(
  props: PageProps<'/projects/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }
  return {
    title: project.title,
    description: project.summary,
  };
}
```

**바로 아래에** 페이지:

```tsx
export default async function ProjectDetailPage(props: PageProps<'/projects/[slug]'>) {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }
```

**바로 아래에** 화면과 마무리:

```tsx
  return (
    <article>
      <Image src={project.thumbnail} alt={project.title} width={600} height={400} className="w-full rounded-xl bg-zinc-200" />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <p className="mt-6 leading-7">{project.description}</p>
    </article>
  );
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

카드 → `/projects/cafe-app` 상세, 탭 제목 `동네 카페 주문 앱 | Next 복습`. `/projects/hello` → `404 This page could not be found.`

### 💥 일부러 틀려 보기 — `await` 빼기

⏱ 훈련생 실습 5분

페이지 함수 안의 `const { slug } = await props.params;` 에서 `await ` 를 지우고 저장한 뒤 `/projects/cafe-app` 을 보세요.
- 타입 검사: `slug` 에 빨간 밑줄, `npm run build` 는 `error TS2339: Property 'slug' does not exist on type 'Promise<{ slug: string; }>'.` 로 멈춰요. (`npm run dev` 는 멈추지 않아요)
- 화면: **404 화면**이 나와요. `slug` 를 못 꺼내서(`undefined`) `find` 가 아무것도 못 찾고 → `notFound()` 가 불렸거든요. (지금은 기본 404 `This page could not be found.`, Step 6 뒤라면 우리가 만든 404) 문제 2처럼 `slug` 를 바로 보여 주기만 하면 제목이 비고, 오늘처럼 `find` 에 쓰면 404가 돼요.
- 터미널: 문제 2와 같은 오류 ``Route "/projects/[slug]" used `params.slug`. `params` is a Promise and must be unwrapped with `await` ...``

**오류 메시지 안에 고치는 방법(`await`)까지 적혀 있다**는 걸 확인하고 `await` 를 다시 붙여 두세요.

### ✍️ 따라 치기 — Step 5. 클라이언트 컴포넌트 — 좋아요 버튼

⏱ 훈련생 실습 23분

① `components/LikeButton.tsx`

```tsx
'use client';

import { useState } from 'react';

type LikeButtonProps = {
  title: string;
};

export default function LikeButton({ title }: LikeButtonProps) {
  const [count, setCount] = useState(0); // 처음 값이 0 → number 로 추론

  function handleClick() {
    setCount(count + 1);
    console.log(`${title} 좋아요:`, count + 1);
  }
```

**바로 아래에**:

```tsx
  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-8 cursor-pointer rounded-full border border-red-500 px-4 py-2 text-sm text-red-500 hover:bg-red-50"
    >
      ♥ 좋아요 {count}
    </button>
  );
}
```

② `[slug]/page.tsx` 맨 위 import 들 아래에 `import LikeButton from '@/components/LikeButton';`, `{project.description}` 줄 **바로 아래에**:

```tsx
      <LikeButton title={project.title} />
```

### 🤔 방금 친 줄 중 하나를 말해 보기

⏱ 훈련생 실습 3분

`type LikeButtonProps = { title: string; };` 가 무엇을 약속하는지 한 문장으로 말해 보세요. (예: "`LikeButton` 은 글자 `title` 하나를 받아요.")

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

버튼을 두 번 누르면 `동네 카페 주문 앱 좋아요: 2` 는 터미널과 브라우저 콘솔 중 어디에 찍힐까요? (문제 5)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

버튼이 `♥ 좋아요 1` → `2`. 로그는 **브라우저 콘솔에만**. 페이지(서버)는 글자 `title` 만 넘겼고, 클릭 함수는 LikeButton(클라이언트) **안에서** 만들었어요.

### ✍️ 따라 치기 — Step 6. 404 페이지와 빌드 확인

⏱ 훈련생 실습 15분

① `app/not-found.tsx`

```tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-zinc-300">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        홈으로 가기
      </Link>
    </section>
  );
}
```

② 개발 서버를 `Ctrl + C` 로 끄고 차례로:

```bash
npm run build
npm run lint
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

빌드 표에서 상세 페이지 3개(`/projects/cafe-app` 등) 앞에는 어떤 기호가 붙을까요? (문제 9)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `/hello`, `/projects/hello` → 헤더 아래 `404` / `페이지를 찾을 수 없어요`
- 빌드 표(숫자·시간은 달라도 돼요):

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /projects
└   /projects/[slug]
  ├ ● /projects/cafe-app
  ├ ● /projects/travel-web
  └ ● /projects/fitness-dashboard

○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)
```
- `npm run lint` 가 아무 경고 없이 끝나면 **배포 준비 끝**이에요. 확인했으면 `npm run dev` 로 다시 켜 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `generateStaticParams` 함수 전체를 잠깐 주석으로 감싸고(`/*` … `*/`) 다시 `npm run build` 하면 상세 3줄이 사라지고 `ƒ /projects/[slug]` 한 줄이 돼요(Day 22에서 본 모양). 확인했으면 주석을 풀어 두세요.
- `layout.tsx` 의 `template` 을 `'%s · REVIEW'` 로 바꾸면 탭 제목이 어떻게 될까요? 확인 후 되돌려 두세요.

> 💡 오늘 `/projects` 의 태그 버튼은 클라이언트 컴포넌트(`ProjectList`)의 `useState` 로 만들어요. 서버·클라이언트 나누기 복습이 목적이라서요. 같은 필터를 **링크로 공유**하고 싶다면 Day 22 Step 13처럼 주소(`?tag=`)에 담는 방법도 있어요. (문제 13의 ②)

🎉 Day 21~24의 핵심을 한 번에 다시 만들었어요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 109분

### 기본 과제 — About · 태그 · 대표 작업 · 태그 거르기

⏱ 훈련생 실습 69분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `next-course` 안에 `next-review-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태예요)
2. 터미널에서 `npm install` → `npm run dev`.
3. `TODO` 를 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래에 쳐요.

할 일 요약:
1. `/about` 페이지 — `app/about/page.tsx` 를 **새로 만들어** `metadata`(title `About`) + 제목·소개(1-1), `Header.tsx` 에 About 메뉴(1-2)
2. 상세 페이지 — `project.tags` 를 `map` 으로 태그 배지
3. 홈 — `projects[0]` 대표 작업 카드(`Link` + `Image`)
4. `/projects` — 클라이언트 `components/ProjectList.tsx` 에 태그 버튼과 거르기(4-1), 페이지는 `<ProjectList projects={projects} />` 만(4-2). Day 22처럼 주소(`?tag=`)가 아니라 `useState` 로 만드는 까닭은 위 💡(서버·클라이언트 나누기 복습)를 보세요.

**확인 방법**: 탭 제목 `About | Next 복습`, 메뉴 `About` 이 굵게. 상세에 `모바일` `UX 리서치` 배지. 홈의 대표 작업 카드 → `/projects/cafe-app`. `/projects` 에서 `웹` 버튼 → `1개 프로젝트`(여행 일정 웹 서비스), `전체` → 3개. `npm run build` 통과.

### 도전 과제 — 프로젝트 검색

⏱ 훈련생 실습 20분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 `ProjectList` 에 제목 검색창을 더해 보세요. (힌트만 있어요!)

정답은 `solutions/` 폴더(`npm install` → `npm run dev`)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — AI가 쓴 코드 판정표

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제·AI 코드 다루기)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 리뷰어 | **판정표**(쓴다/고친다/버린다)로 결정 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 오늘 AI 코드 다루기 초안을 Claude Code에 보여 줘요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
이 초안의 문제를 표로 정리해 줘(파일:줄 · 문제 · 근거). 고치지는 마.
```

3. **검증**: AI 지적과 내 판단을 비교해 "쓴다·고친다·버린다" 판정표를 만들어요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## AI 코드 다루기

> ⏱ [둘째 날 4교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

> 🤖 **AI 사용**: 이 과제는 🔴 **AI 없이** 해요. 오늘은 AI 를 *쓰는* 게 아니라, AI 가 만든 코드를 **판단하는** 연습이에요.

AI 에게 "Next.js 프로젝트 상세 페이지를 만들어 줘. 사진·제목·요약을 보여 주고 좋아요 버튼도 달아 줘"라고 시킨 **것처럼 꾸민** 코드예요. 겉으로는 멀쩡해 보이지만 **틀린 곳이 4군데** 있어요. (어디인지는 비밀이에요!) `npm run build` 가 잡는 것, `npm run lint` 가 잡는 것, **`npm run dev` 화면에서만** 드러나는 것이 섞여 있어요.

1. **예상** — `exercises/ai-draft/` 의 `page.tsx` 와 `LikeButtonDraft.tsx` 를 읽고, **실행하기 전에** `npm run build`·`npm run lint`·`/draft/cafe-app` 화면에서 무엇이 일어날지 공책에 적어요.
2. **찾기** — 오늘 만든 프로젝트에 `app/draft/[slug]/` 폴더를 만들고 **두 파일을 함께** 복사해요. `npm run build`, `npm run lint`, `npm run dev` 로 틀린 곳을 찾아요. (끝나면 `app/draft/` 폴더를 지워요)
3. **고치기** — 한 군데씩 고치고 다시 확인해요. 고치면 **다음 문제**가 나타날 수 있어요.
4. **설명** — 고친 줄마다 아래 표에 **한 줄**씩 적어요. (`any` 는 TS 검사를 끄는 표기예요. [TS 읽기 표](../../docs/shared/ts-reading.md))

| 줄 | 무엇이 틀렸나 | 어떻게 고쳤나 | 왜 |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |

정답과 설명은 `solutions/ai-draft/` (`정답.md`, 고친 `page.tsx`·`LikeButtonDraft.tsx`)에 있어요. **끝까지 해 본 다음** 비교하세요.
(`ai-draft/` 폴더는 일부러 틀린 파일이라 `tsconfig.json` 의 `exclude` 와 `eslint.config.mjs` 의 `globalIgnores` 로 빼 두었어요. 내 프로젝트에서는 `app/draft/[slug]/` 에 복사하면 검사 대상이 돼요.)

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면에 `404 This page could not be found.` | 폴더 이름 오타, 파일 이름이 `page.tsx` 가 아님 | `app/폴더/page.tsx` 모양 확인 (문제 1) |
| `Error: The default export is not a React Component in "/about/page"` | `page.tsx` 에 `export default` 가 없음 (빈 파일 포함) | `export default function ...` |
| 제목이 텅 빔(상세에서 `find` 를 쓰면 404 화면) + ``Route "/projects/[slug]" used `params.slug`. `params` is a Promise ...`` / 타입 오류 `Property 'slug' does not exist on type 'Promise<{ slug: string; }>'` | `await props.params` 를 안 함 | `const { slug } = await props.params;` + 함수에 `async` |
| `error TS18048: 'project' is possibly 'undefined'.` | `find` 결과가 `undefined` 일 수 있는데 확인 없이 씀 | `if (!project) { notFound(); }` 를 먼저 |
| `error TS2322: Type '...' is not assignable to type '...'.` + `Failed to type check.` | props 타입(`type ...Props`)과 다른 값을 넘김 | 빨간 줄의 `파일(줄,칸)` 으로 가서 값이나 타입 고치기. 타입 오류가 있으면 `npm run build` 는 멈춰요 |
| `Image with src "..." is missing required "width" property.` | `Image` 에 크기 없음 | `width={600} height={400}` |
| ``You're importing a module that depends on `useState` into a React Server Component module.`` (`usePathname` 도 같은 모양) | `'use client'` 없는 파일에서 훅 사용 | 그 파일 맨 위 코드 줄에 `'use client';` |
| `Event handlers cannot be passed to Client Component props.` | 서버 컴포넌트에서 함수를 props로 넘김 | 함수는 클라이언트 컴포넌트 안에서 만들기 |
| `Module not found: Can't resolve '@/components/header'` | import 이름의 대소문자·철자가 파일과 다름 | 파일 이름과 글자 하나까지 똑같이 |
| 모든 페이지에서 Home 메뉴가 켜짐 | 홈도 `startsWith('/')` 로 검사 | 홈은 `pathname === '/'` |

## 오늘의 체크리스트 (자기 점검표)

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 파일 위치를 보고 주소를 말할 수 있다 (`page.tsx`, `[slug]`, `app/` 밖)
- [ ] `params` 를 `await` 로 꺼내는 이유와 `PageProps<'/projects/[slug]'>` 가 무엇인지 말할 수 있다
- [ ] `find` 결과가 `undefined` 일 수 있어 `notFound()` 로 좁히는 이유를 말할 수 있다
- [ ] 서버/클라이언트를 고르는 기준(훅·이벤트·브라우저 기능 → 클라이언트)을 말할 수 있다
- [ ] 서버 → 클라이언트로 함수는 넘길 수 없다는 걸 안다
- [ ] `Image` 에 `width`·`height` 를 넣고, `metadata` 와 `generateMetadata` 를 구분해 쓴다
- [ ] `npm run build` 표의 `○` `●` `ƒ` 를 읽고, `npm run lint` 까지 통과시킨 뒤 push 한다 (build 는 타입 오류도 잡아요)
- [ ] 서버 데이터 / 주소(URL) / `useState` / Context 중 값마다 둘 곳을 고를 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`next-review` 는 새 프로젝트 = 새 저장소예요. (Day 21·23과 같은 순서)

**1) 저장소 확인** — `next-review` 터미널에서:

```bash
git log --oneline
git branch
```
`Initial commit from Create Next App` 이 보이면 `git init` 은 하지 않아요. 브랜치가 `* master` 면 `git branch -M main`. (`not a git repository` 면 `git init`)

**2) GitHub에 새 저장소** — **New repository** → 이름 `next-review` → **Add a README file 끄기** → **Create repository**

**3) 커밋하고 처음 올리기** (`내아이디` 는 여러분 GitHub 아이디)

```bash
git add .
git commit -m "feat: Next.js 복습 — 목록·상세·좋아요·404"
git remote add origin https://github.com/내아이디/next-review.git
git push -u origin main
```

> 💡 `node_modules/` 와 `.next/` 는 `.gitignore` 덕분에 올라가지 않아요. 원하면 Day 24처럼 Vercel에 Import 해 배포 연습을 한 번 더 해 봐도 좋아요. (선택)

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간은 **Next.js 실습**이에요. Day 23에 만든 `next-shop` 에 **상품 상세 페이지**, **검색 결과 페이지(`/search?q=셔츠`)**, **우리 가게 404**, **불러오는 중 화면**을 붙여요. 오늘 복습한 `[slug]`·`await props.params`·`notFound()` 가 그대로 나오고, 주소 뒤 `?q=` 를 읽는 **`searchParams`** 를 새로 배워요.
