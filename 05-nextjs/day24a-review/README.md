# Next.js 복습

> 📅 과정 67일차 · [109일 목차](../../README.md)

> Day 21~24에서 Next.js의 **폴더 = 주소**, `[slug]` 동적 라우트, 서버·클라이언트 컴포넌트, `next/image`, 메타데이터, 빌드·배포를 배웠어요. 오늘은 그걸 **표 한 장**과 **결과 맞히기 문제**로 정리하고, 작은 포트폴리오를 **처음부터 빠르게 한 번 더** 만들어요.
> Figma로 치면 "새 파일 → 페이지 → 컴포넌트 → 프로토타입 → 공유 링크"를 한 번에 다시 해 보는 연습이에요. 다음 실습 회차와 팀 프로젝트는 모두 Next.js라서, 오늘 손에 붙여 두면 편해요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.

## 오늘의 목표
- [ ] 파일 위치만 보고 주소를, 컴포넌트가 하는 일만 보고 서버/클라이언트를 고를 수 있다.
- [ ] `create-next-app` 부터 목록 → `[slug]` 상세 → 404 → `npm run build` 까지 혼자 만들 수 있다.
- [ ] 빌드 결과 표의 `○` `●` `ƒ` 가 무슨 뜻인지 읽고, 배포 전 점검 순서를 말할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 | 처음 배운 곳 |
|---|---|---|
| App Router / 파일 기반 라우팅 | `app/` 안의 **폴더 이름 = 주소**, 그 안의 `page.js` = 화면 | Day 21 |
| `layout.js` / `children` | 여러 페이지를 감싸는 틀 / 그 안에 끼워지는 지금 페이지 | Day 21 |
| `Link` (`next/link`) | 사이트 안 이동. `href` 를 써요 (React Router는 `to`) | Day 21 |
| `[slug]` 폴더 / `params` | 아무 값이나 받는 주소 자리 / 그 값이 담긴 상자. **Promise라 `await`** | Day 22 |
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

## 1. 한눈에 보는 Day 21~24

| 하고 싶은 것 | Next.js에서 | React(Vite)였다면 | ✔/✘ |
|---|---|---|---|
| 페이지(주소) 추가 | `app/about/page.js` 파일 만들기 | `<Route path="/about" ...>` | |
| 모든 페이지 공통 틀 | `app/layout.js` + `{children}` | `Layout` + `<Outlet />` | |
| 사이트 안 이동 | `import Link from 'next/link';` → `<Link href="/about">` | `<Link to="/about">` | |
| 상세 페이지 | `app/projects/[slug]/page.js` + `const { slug } = await params;` | `:slug` + `useParams()` | |
| 없는 데이터 | `notFound();` → `app/not-found.js` | "찾을 수 없어요" JSX를 return | |
| 사진 | `<Image src="/images/cafe.jpg" alt="..." width={600} height={400} />` | `<img>` | |
| 탭 제목 | `export const metadata = { title: 'About' };` | `index.html` 의 `<title>` | |
| 데이터 읽기 | 서버 컴포넌트에서 `await` (파일 읽기도 OK) | `useEffect` + `fetch` + 로딩 state | |
| 클릭·입력 | 그 파일 맨 위에 `'use client';` | 모든 컴포넌트가 원래 브라우저에서 | |
| 지금 메뉴 표시 | `usePathname()` (클라이언트) | `NavLink` | |
| 배포 | `npm run build`·`npm run lint` 통과 → `git push` → Vercel이 자동 빌드 | | |

---

## 2. 손으로 풀어 보는 문제

코드는 **읽기만 하세요.** 답을 적은 뒤 정답을 여세요.

### 🤔 예상해 보기 — 문제 1. 파일과 주소
다음 파일은 각각 어떤 주소가 될까요? 주소가 안 되는 파일도 있어요.
① `app/contact/page.js` ② `app/projects/[slug]/page.js` ③ `app/blog/post.js` ④ `components/Header.js` ⑤ `app/About/page.js`

<details>
<summary>정답 보기</summary>

① `/contact` ② `/projects/아무거나` (예: `/projects/cafe-app`) ③ **주소 없음** — 이름이 `page.js` 여야 페이지가 돼요 ④ **주소 없음** — `app/` 밖이에요 ⑤ `/About` — 폴더 이름이 그대로 주소가 돼요. 주소는 소문자로 짓는 게 약속이에요. (Day 21)
</details>

### 🤔 예상해 보기 — 문제 2. await 를 빼면
```jsx
export default async function ProjectDetailPage({ params }) {
  const { slug } = params;
  return <h1>{slug}</h1>;
}
```
`/projects/cafe-app` 에서 화면과 터미널은?

<details>
<summary>정답 보기</summary>

제목이 **텅 비고**, 터미널에 ``Error: Route "/projects/[slug]" used `params.slug`. `params` is a Promise and must be unwrapped with `await` or `React.use()` before accessing its properties.``
`params` 는 Promise라 `const { slug } = await params;` 로 꺼내요. (Day 22 틀려 보기, nextjs.org `page.js` 문서: "Since the `params` prop is a promise, you must use async/await")
</details>

### 🤔 예상해 보기 — 문제 3. 서버일까, 클라이언트일까?
아래 일을 하는 컴포넌트는 서버(기본)와 클라이언트(`'use client'`) 중 어느 쪽이어야 할까요?
① `data/products.json` 을 `readFile` 로 읽기 ② 하트를 누르면 ♡ ↔ ♥ ③ 지금 주소에 맞는 메뉴를 굵게 ④ 프로젝트 카드 모양만 그리기 ⑤ API 비밀 키를 써서 데이터 받기

<details>
<summary>정답 보기</summary>

① 서버 ② 클라이언트 (`useState`·`onClick`) ③ 클라이언트 (`usePathname`) ④ 서버 (보여 주기만 하면 서버가 기본) ⑤ 서버 (브라우저로 가면 키가 보여요). 클라이언트는 **필요한 가장 작은 부분에만** (Day 23)
</details>

### 🤔 예상해 보기 — 문제 4. 서버 컴포넌트에 useState
`'use client'` 가 **없는** `ProductCard.js` 에 `import { useState } from 'react';` 와 `useState` 를 쓰면?

<details>
<summary>정답 보기</summary>

빨간 오류 창: ``You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.`` (Day 23 틀려 보기) 그 부분을 떼어 `'use client'` 파일로 만들어요.
</details>

### 🤔 예상해 보기 — 문제 5. console.log 는 어디에?
```jsx
// app/page.js (서버 컴포넌트)
console.log('A');
// components/LikeButton.js ('use client') 의 handleClick 안
console.log('B');
```
페이지를 열고 하트를 누르면 `A` 와 `B` 는 각각 어디에 찍힐까요?

<details>
<summary>정답 보기</summary>

`A` 는 **VS Code 터미널**(서버). 개발 중에는 브라우저 콘솔에도 `Server` 꼬리표를 달고 옮겨 보여 줘요. `B` 는 **브라우저 콘솔에만** (꼬리표 없음). (Day 23)
</details>

### 🤔 예상해 보기 — 문제 6. Image 크기
```jsx
<Image src="/images/cafe.jpg" alt="카페 앱" className="w-full" />
```
저장하면?

<details>
<summary>정답 보기</summary>

오류: `Image with src "/images/cafe.jpg" is missing required "width" property.` 문자열 주소면 사진 비율을 미리 알 수 없어 `width={600} height={400}` 를 **둘 다** 알려 줘야 해요. 실제 보이는 크기는 `className` 이 정해요. (Day 22 Step 6·7)
</details>

### 🤔 예상해 보기 — 문제 7. 탭 제목
`app/layout.js` 에 `title: { default: 'Next 복습', template: '%s | Next 복습' }`, `app/projects/page.js` 에 `title: 'Projects'` 가 있어요. ① `/` ② `/projects` 의 탭 제목은?

<details>
<summary>정답 보기</summary>

① `Next 복습` (자기 제목이 없으니 `default`) ② `Projects | Next 복습` (`%s` 자리에 `Projects`) (Day 22 Step 10)
</details>

### 🤔 예상해 보기 — 문제 8. 서버에서 함수를 넘기면
서버 컴포넌트 `page.js` 에서 `<LikeButton onClick={() => console.log('hi')} />` 처럼 **함수**를 클라이언트 컴포넌트에 넘기면?

<details>
<summary>정답 보기</summary>

오류: `Event handlers cannot be passed to Client Component props.` 서버 → 클라이언트로는 글자·숫자·참거짓·배열·객체만 보낼 수 있어요(직렬화). 함수는 **클라이언트 컴포넌트 안에서** 만들어요. (Day 23)
</details>

### 🤔 예상해 보기 — 문제 9. 빌드 표 읽기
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
아래를 배포 순서대로 놓아 보세요.
ⓐ Vercel이 `npm run build` 를 실행 ⓑ 내 컴퓨터에서 `npm run build`·`npm run lint` 통과 ⓒ `git push` ⓓ `https://...vercel.app` 주소에 새 화면

<details>
<summary>정답 보기</summary>

ⓑ → ⓒ → ⓐ → ⓓ. Vercel은 GitHub의 코드로 **똑같이 빌드**하니까, 내 컴퓨터에서 빌드가 실패하면 Vercel에서도 실패해요. Next.js 16부터는 `npm run build` 가 린트를 대신 해 주지 않아서 `npm run lint` 도 따로 해요. (Day 24 Step 5)
</details>

> 📝 **채점해 보기**: 10문제 중 몇 개? 틀린 문제의 Day 번호를 적어 두고 아래 실습에서 같은 코드를 만나면 동그라미!

---

## 3. 작은 실습 — 빠르게 다시 만드는 포트폴리오

### 개념 이해
Day 21~22에서 이틀 걸린 포트폴리오를, 오늘은 **한 번에** 다시 만들어요. 설명은 짧게, 코드는 같은 모양이에요. 막히면 표 옆의 "배운 곳"을 열어 보세요.

| 주소 | 파일 | 종류 |
|---|---|---|
| `/` | `app/page.js` | 서버 |
| `/projects` | `app/projects/page.js` | 서버 |
| `/projects/:slug` | `app/projects/[slug]/page.js` | 서버 + 클라이언트 `LikeButton` |
| 없는 주소 | `app/not-found.js` | 서버 |
| (모든 페이지) | `app/layout.js` + `components/Header.js` + 클라이언트 `components/NavLink.js` | |

### ✍️ 따라 치기 — Step 1. 프로젝트 만들고 재료 넣기
① `next-course` 터미널에서 **한 줄로** 칩니다. (Day 21과 같고 이름만 달라요)

```bash
npx create-next-app@latest next-review --js --tailwind --eslint --app --no-src-dir --no-react-compiler --no-cache-components --import-alias "@/*" --no-agents-md --use-npm
```

② **File → Open Folder…** 로 `next-course\next-review` 를 엽니다.
③ `app/globals.css` 를 **전부 지우고** 한 줄만:

```css
@import "tailwindcss";
```

④ 재료 복사: 프로젝트 맨 위에 `data` 폴더 → `docs/shared/projects.js` 를 **그대로** 복사. `public` 안에 `images` 폴더 → `docs/shared/images/` 의 `cafe.jpg` `travel.jpg` `fitness.jpg` 복사. 프로젝트 맨 위에 `components` 폴더 만들기.

### 🔍 결과 확인
아직 `npm run dev` 는 켜지 않아요. 탐색기에 `app/` `components/` `data/projects.js` `public/images/` 3장이 보이면 OK.

### ✍️ 따라 치기 — Step 2. 레이아웃과 지금 메뉴 표시
① `components/NavLink.js` (클라이언트 — 지금 주소를 알아야 하니까)

```jsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
```

**바로 아래에**:

```jsx
  return (
    <Link href={href} className={isActive ? 'font-bold text-blue-600' : 'text-zinc-600 hover:text-blue-600'}>
      {children}
    </Link>
  );
}
```

② `components/Header.js` (서버)

```jsx
import Link from 'next/link';
import NavLink from '@/components/NavLink';

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold">REVIEW</Link>
```

**바로 아래에**:

```jsx
        <ul className="flex gap-6 text-sm">
          <li><NavLink href="/">Home</NavLink></li>
          <li><NavLink href="/projects">Projects</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
```

③ `app/layout.js` 를 **전부 지우고** 칩니다.

```jsx
import Header from '@/components/Header';
import './globals.css';

export const metadata = {
  title: {
    default: 'Next 복습',
    template: '%s | Next 복습',
  },
  description: 'Next.js 복습용 포트폴리오',
};
```

**바로 아래에**:

```jsx
export default function RootLayout({ children }) {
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

④ `app/page.js` 를 **전부 지우고** 칩니다.

```jsx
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
흰 헤더에 `REVIEW` 와 `Home`(파랗고 굵게) `Projects`. 탭 제목 `Next 복습`. `프로젝트 보기` 를 누르면 `404 This page could not be found.` — 아직 `/projects` 폴더가 없으니 정상이에요.
> 📄 `AGENTS.md` 가 생겼다면 Day 21에서 본 그 파일이에요(AI 코딩 도구 안에서 켰을 때만 생겨요). 그대로 두세요.

### ✍️ 따라 치기 — Step 3. 목록 페이지와 next/image
`app/projects/page.js` 를 만들고 칩니다.

```jsx
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';

export const metadata = {
  title: 'Projects',
};
```

**바로 아래에**:

```jsx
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

```jsx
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
`/projects` → 사진이 있는 카드 3장, 메뉴 `Projects` 가 굵게, 탭 제목 `Projects | Next 복습` (문제 7). 카드를 누르면 아직 404.

### ✍️ 따라 치기 — Step 4. 상세 페이지 — await params와 notFound
`app/projects` 안에 `[slug]` 폴더 → `page.js`. 위쪽:

```jsx
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
```

**바로 아래에** 탭 제목 함수:

```jsx
export async function generateMetadata({ params }) {
  const { slug } = await params;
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

```jsx
export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }
```

**바로 아래에** 화면과 마무리:

```jsx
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
카드 → `/projects/cafe-app` 상세, 탭 제목 `동네 카페 주문 앱 | Next 복습`. `/projects/hello` → `404 This page could not be found.`

### 💥 일부러 틀려 보기 — `await` 빼기
페이지 함수 안의 `const { slug } = await params;` 에서 `await ` 를 지우고 저장한 뒤 `/projects/cafe-app` 을 보세요.
- 화면: **404 화면**이 나와요. `slug` 를 못 꺼내서(`undefined`) `find` 가 아무것도 못 찾고 → `notFound()` 가 불렸거든요. (지금은 기본 404 `This page could not be found.`, Step 6 뒤라면 우리가 만든 404) 문제 2처럼 `slug` 를 바로 보여 주기만 하면 제목이 비고, 오늘처럼 `find` 에 쓰면 404가 돼요.
- 터미널: 문제 2와 같은 오류 ``Route "/projects/[slug]" used `params.slug`. `params` is a Promise and must be unwrapped with `await` ...``

**오류 메시지 안에 고치는 방법(`await`)까지 적혀 있다**는 걸 확인하고 `await` 를 다시 붙여 두세요.

### ✍️ 따라 치기 — Step 5. 클라이언트 컴포넌트 — 좋아요 버튼
① `components/LikeButton.js`

```jsx
'use client';

import { useState } from 'react';

export default function LikeButton({ title }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    console.log(`${title} 좋아요:`, count + 1);
  }
```

**바로 아래에**:

```jsx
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

② `[slug]/page.js` 맨 위 import 들 아래에 `import LikeButton from '@/components/LikeButton';`, `{project.description}` 줄 **바로 아래에**:

```jsx
      <LikeButton title={project.title} />
```

### 🤔 예상해 보기
버튼을 두 번 누르면 `동네 카페 주문 앱 좋아요: 2` 는 터미널과 브라우저 콘솔 중 어디에 찍힐까요? (문제 5)

### 🔍 결과 확인
버튼이 `♥ 좋아요 1` → `2`. 로그는 **브라우저 콘솔에만**. 페이지(서버)는 글자 `title` 만 넘겼고, 클릭 함수는 LikeButton(클라이언트) **안에서** 만들었어요.

### ✍️ 따라 치기 — Step 6. 404 페이지와 빌드 확인
① `app/not-found.js`

```jsx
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
빌드 표에서 상세 페이지 3개(`/projects/cafe-app` 등) 앞에는 어떤 기호가 붙을까요? (문제 9)

### 🔍 결과 확인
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
- `generateStaticParams` 함수 전체를 잠깐 주석으로 감싸고(`/*` … `*/`) 다시 `npm run build` 하면 상세 3줄이 사라지고 `ƒ /projects/[slug]` 한 줄이 돼요(Day 22에서 본 모양). 확인했으면 주석을 풀어 두세요.
- `layout.js` 의 `template` 을 `'%s · REVIEW'` 로 바꾸면 탭 제목이 어떻게 될까요? 확인 후 되돌려 두세요.

🎉 Day 21~24의 핵심을 한 번에 다시 만들었어요.

---

## 실습 과제

### 기본 과제 — About · 태그 · 대표 작업 · 태그 거르기
1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `next-course` 안에 `next-review-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태예요)
2. 터미널에서 `npm install` → `npm run dev`.
3. `TODO` 를 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래에 쳐요.

할 일 요약:
1. `/about` 페이지 — `app/about/page.js` 를 **새로 만들어** `metadata`(title `About`) + 제목·소개(1-1), `Header.js` 에 About 메뉴(1-2)
2. 상세 페이지 — `project.tags` 를 `map` 으로 태그 배지
3. 홈 — `projects[0]` 대표 작업 카드(`Link` + `Image`)
4. `/projects` — 클라이언트 `components/ProjectList.js` 에 태그 버튼과 거르기(4-1), 페이지는 `<ProjectList projects={projects} />` 만(4-2)

**확인 방법**: 탭 제목 `About | Next 복습`, 메뉴 `About` 이 굵게. 상세에 `모바일` `UX 리서치` 배지. 홈의 대표 작업 카드 → `/projects/cafe-app`. `/projects` 에서 `웹` 버튼 → `1개 프로젝트`(여행 일정 웹 서비스), `전체` → 3개. `npm run build` 통과.

### 도전 과제 — 프로젝트 검색
`exercises/challenge.md` 를 읽고 `ProjectList` 에 제목 검색창을 더해 보세요. (힌트만 있어요!)

정답은 `solutions/` 폴더(`npm install` → `npm run dev`)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면에 `404 This page could not be found.` | 폴더 이름 오타, 파일 이름이 `page.js` 가 아님 | `app/폴더/page.js` 모양 확인 (문제 1) |
| `Error: The default export is not a React Component in "/about/page"` | `page.js` 에 `export default` 가 없음 (빈 파일 포함) | `export default function ...` |
| 제목이 텅 빔(상세에서 `find` 를 쓰면 404 화면) + ``Route "/projects/[slug]" used `params.slug`. `params` is a Promise ...`` | `await params` 를 안 함 | `const { slug } = await params;` + 함수에 `async` |
| `Image with src "..." is missing required "width" property.` | `Image` 에 크기 없음 | `width={600} height={400}` |
| ``You're importing a module that depends on `useState` into a React Server Component module.`` (`usePathname` 도 같은 모양) | `'use client'` 없는 파일에서 훅 사용 | 그 파일 맨 위 코드 줄에 `'use client';` |
| `Event handlers cannot be passed to Client Component props.` | 서버 컴포넌트에서 함수를 props로 넘김 | 함수는 클라이언트 컴포넌트 안에서 만들기 |
| `Module not found: Can't resolve '@/components/header'` | import 이름의 대소문자·철자가 파일과 다름 | 파일 이름과 글자 하나까지 똑같이 |
| 모든 페이지에서 Home 메뉴가 켜짐 | 홈도 `startsWith('/')` 로 검사 | 홈은 `pathname === '/'` |

## 오늘의 체크리스트 (자기 점검표)
- [ ] 파일 위치를 보고 주소를 말할 수 있다 (`page.js`, `[slug]`, `app/` 밖)
- [ ] `params` 를 `await` 로 꺼내는 이유를 말할 수 있다
- [ ] 서버/클라이언트를 고르는 기준(훅·이벤트·브라우저 기능 → 클라이언트)을 말할 수 있다
- [ ] 서버 → 클라이언트로 함수는 넘길 수 없다는 걸 안다
- [ ] `Image` 에 `width`·`height` 를 넣고, `metadata` 와 `generateMetadata` 를 구분해 쓴다
- [ ] `npm run build` 표의 `○` `●` `ƒ` 를 읽고, `npm run lint` 까지 통과시킨 뒤 push 한다

---

## 오늘 작업 커밋하기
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
다음 시간은 **Next.js 실습**이에요. Day 23에 만든 `next-shop` 에 **상품 상세 페이지**, **검색 결과 페이지(`/search?q=셔츠`)**, **우리 가게 404**, **불러오는 중 화면**을 붙여요. 오늘 복습한 `[slug]`·`await params`·`notFound()` 가 그대로 나오고, 주소 뒤 `?q=` 를 읽는 **`searchParams`** 를 새로 배워요.
