# Day 22. 동적 라우트 — 폴더 하나로 상세 페이지 여러 개

> 📅 과정 127~128일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 107분 · 훈련생 실습 총 293분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 **컴포넌트 하나**로 인스턴스를 여러 개 만들 듯, Next.js에서는 **`[slug]` 폴더 하나**로 상세 페이지를 프로젝트 개수만큼 만들어요.
> 오늘은 포트폴리오의 Projects 목록과 상세 페이지를 데이터로 채우고, 사진(`next/image`)·한글 글꼴(`next/font`)·탭 제목(메타데이터)까지 붙입니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

> 📘 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `app/projects/[slug]/page.tsx`로 상세 페이지를 만들고 `PageProps` 타입과 `await props.params`로 주소 값을 꺼낼 수 있다.
- [ ] `public/images/`에 넣은 사진을 `next/image`로 보여 주고, `width`·`height`가 왜 필요한지 말할 수 있다.
- [ ] `next/font`와 `metadata`로 글꼴과 페이지마다 다른 탭 제목을 정할 수 있다.
- [ ] 필터 값(고른 태그)을 `useState` 대신 **주소(`?tag=`)** 에 담고, 서버 페이지에서 `await props.searchParams` 로 꺼낼 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 동적 라우트 (Dynamic Route) | 주소의 한 부분이 **바뀌는 값**인 페이지. `/projects/cafe-app`, `/projects/travel-web` 을 파일 하나가 맡는다 |
| `[slug]` (대괄호 폴더) | "이 자리에 무엇이 오든 받아 줄게" 라는 표시. Day 17 React Router의 `:slug`와 같은 역할 |
| slug (슬러그) | 주소에 쓰는 **영문 이름표**. 예: `cafe-app`. 띄어쓰기 대신 하이픈(`-`) |
| `params` (파람스) | 주소에서 꺼낸 값들이 담긴 상자. `/projects/cafe-app` 이면 `{ slug: 'cafe-app' }` |
| `PageProps<'/projects/[slug]'>` | "이 주소의 페이지가 받는 값"의 **타입**. `params` 의 모양(`{ slug: string }`)이 들어 있다. Next.js가 `dev`·`build` 때 자동으로 만들어 줘서 import 없이 쓴다 |
| `searchParams` (서치 파람스) | 주소의 `?` 뒤 값(`/projects?tag=모바일` → `{ tag: '모바일' }`). `params` 처럼 Promise라서 `await` 로 꺼낸다 |
| 좁히기 (narrowing) | "`string` 또는 `undefined` 일 수 있는 값"을 `if` 나 `typeof` 로 확인해서 "이제 `string` 이 확실해요" 라고 TS가 알게 하는 것 (Day 17에서 했어요) |
| Promise (프로미스) / `await` | Day 07에서 배운 "나중에 도착하는 값"과 "도착할 때까지 기다리기". Next.js의 `params`는 Promise라서 `await`로 꺼낸다 |
| `notFound()` | "이런 페이지 없어요(404)" 화면을 보여 주고 멈추는 Next.js 함수 |
| `next/image` (`Image`) | `<img>`를 대신하는 이미지 컴포넌트. 크기를 줄이고 필요할 때만 불러와 사이트를 빠르게 한다 |
| `public` 폴더 | 사진 같은 파일을 넣어 두는 폴더. `public/images/cafe.jpg` 는 주소 `/images/cafe.jpg` 로 열린다 |
| `remotePatterns` (리모트 패턴즈) | 다른 웹사이트의 사진을 `next/image`로 쓸 때 `next.config.ts`에 적는 **바깥 이미지 주소 허락 목록** (오늘은 참고만) |
| `next/font` | 구글 글꼴 등을 **내 사이트 파일로 함께 배포**해 주는 기능. 글꼴이 늦게 떠서 글자가 출렁이는 일을 줄인다 |
| 메타데이터 (Metadata) | 화면에는 안 보이지만 `<head>`에 들어가는 정보. 탭 제목(`title`), 검색 결과 설명(`description`) 등 |
| `generateMetadata` | 페이지마다 **데이터에 따라** 메타데이터를 만들어 주는 함수 |
| `generateStaticParams` | "이런 slug들이 있어요" 를 미리 알려 줘서 `npm run build` 때 상세 페이지를 **미리 만들어 두게** 하는 함수 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 1분 · 훈련생 실습 총 3분 (합계 4분)

1. Day 21에서 만든 `next-portfolio` 폴더를 VS Code **File → Open Folder…** 로 엽니다. (Day 21 과제로 만든 Contact 페이지는 그대로 둬도 돼요.)
2. 터미널(``Ctrl + ` ``)에서 개발 서버를 켭니다.
   ```bash
   npm run dev
   ```
3. 브라우저에서 `localhost:3000/projects` 를 열어 둡니다. 오늘은 이 페이지를 채워요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 데이터로 목록 그리기

> ⏱ [첫날 1교시] 강사 설명 총 8분 · 훈련생 실습 총 26분 (합계 34분)

### 개념 이해

⏱ 강사 설명 2분

Day 20 포트폴리오에서 쓴 `projects.ts` 데이터와 `Project` 타입을 그대로 씁니다. 프로젝트 하나는 이런 모양이에요.
```tsx
{
  slug: 'cafe-app',                 // 주소에 쓸 영문 이름
  title: '동네 카페 주문 앱',
  summary: '줄 서지 않고 미리 주문하는 모바일 앱 UI',
  tags: ['모바일', 'UX 리서치'],
  thumbnail: '/images/cafe.jpg',     // public/images/cafe.jpg 사진 (Step 6에서 복사)
  description: '카페 대기 시간을 줄이기 위해 ...',
}
```

### ✍️ 따라 치기 — Step 1. 프로젝트 데이터 넣기

⏱ 훈련생 실습 5분

1. 탐색기에서 **프로젝트 맨 위**(`app`, `components`와 같은 높이)에 `data` 폴더를 만듭니다.
2. 강의 자료의 `docs/shared/types.ts` 파일을 `next-portfolio/types.ts`(프로젝트 맨 위, `app`과 같은 높이)로 **복사**합니다. `Project` 타입이 들어 있어요. (Day 14·20에서 쓴 것과 같은 파일이에요.)
3. 강의 자료의 `docs/shared/projects.ts` 파일(공통 데이터 기준 파일)을 `next-portfolio/data/projects.ts` 로 **복사**합니다. (데이터는 타이핑 연습 대상이 아니라서 복사해요. Day 20에서 쓴 것과 같은 파일이에요.)
4. `data/projects.ts` 맨 위의 `import type { Project } from './types';` 를 **`'@/types'`** 로 고칩니다. (파일 위치가 달라서 `@/` 맨 위 주소를 써요.)
5. 파일을 열어 `export const projects: Project[] = [` 로 시작하고, 프로젝트가 **3개** 들어 있는지 확인하세요.

> 💡 `: Project[]` 는 "이 배열의 칸마다 `Project` 모양이어야 해요"라는 약속이에요. 이 한 줄 덕분에 아래에서 `project.` 까지만 쳐도 `slug`, `title`, `tags` … 가 자동완성돼요.

### ✍️ 따라 치기 — Step 2. 목록 페이지에 카드 그리기

⏱ 훈련생 실습 19분

`app/projects/page.tsx`를 열어 **전부 지우고** 칩니다. 먼저 맨 위 두 줄.
```tsx
import Link from 'next/link';
import { projects } from '@/data/projects';
```
이어서 그 아래에 컴포넌트의 겉모양(제목과 빈 목록)을 칩니다.
```tsx
export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {/* 목록이 여기에 들어가요 */}
      </ul>
    </section>
  );
}
```
`{/* 목록이 여기에 들어가요 */}` 줄을 지우고 그 자리에 `map`을 칩니다.
```tsx
        {projects.map((project) => (
          <li key={project.slug}>
            {/* 다음 조각이 여기에 들어가요 */}
          </li>
        ))}
```
마지막으로 `{/* 다음 조각이 여기에 들어가요 */}` 줄을 지우고 그 자리에 카드를 칩니다.
```tsx
            <Link
              href={`/projects/${project.slug}`}
              className="block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
            >
              <div className="p-4">
                <h2 className="font-bold">{project.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{project.summary}</p>
              </div>
            </Link>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/projects` 에 흰 카드 3개(`동네 카페 주문 앱`, `여행 일정 웹 서비스`, `운동 기록 대시보드`)가 보여요. 카드를 눌러 보면… `404 This page could not be found.` 아직 상세 페이지가 없으니까요. 주소창은 `/projects/cafe-app` 처럼 바뀌어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `import { projects } from '@/data/projects';` | `data/projects.ts`가 `export const projects`로 내보낸 배열을 이름 그대로(중괄호) 불러오기 (Day 07 모듈) |
| `projects.map((project) => (...))` | 배열 → 카드 목록 (Day 14). `projects` 가 `Project[]` 라서 `project` 는 `Project` 로 **저절로 추론**돼요 (타입을 따로 안 적어도 돼요) |
| `key={project.slug}` | 목록마다 겹치지 않는 값. slug는 서로 다르니 key로 딱이에요 |
| `` href={`/projects/${project.slug}`} `` | 템플릿 리터럴(Day 03)로 주소 만들기 → `/projects/cafe-app` |
| `sm:grid-cols-2` | 640px 이상에서 2칸 그리드 (Day 19 반응형) |

---

## 2. 동적 라우트 — `[slug]` 폴더

> ⏱ [첫날 1~3교시] 강사 설명 총 22분 · 훈련생 실습 총 42분 (합계 64분)

### 개념 이해

⏱ 강사 설명 6분

상세 페이지가 3개 필요하다고 `app/projects/cafe-app/page.tsx`, `app/projects/travel-web/page.tsx` … 를 하나하나 만들면, 프로젝트가 늘 때마다 파일도 늘어나요. 대신 폴더 이름을 **대괄호**로 감싸면 "이 자리에 무엇이 오든" 이 파일 하나가 맡아요.

| 주소 | 맡는 파일 | `params` |
|---|---|---|
| `/projects/cafe-app` | `app/projects/[slug]/page.tsx` | `{ slug: 'cafe-app' }` |
| `/projects/travel-web` | 같은 파일 | `{ slug: 'travel-web' }` |
| `/projects/hello` | 같은 파일 | `{ slug: 'hello' }` |

Day 17 React Router와 비교하면 (읽기만 하세요)
```tsx
// React Router: 경로에 :slug, 컴포넌트에서 useParams()
<Route path="/projects/:slug" element={<ProjectDetail />} />
const { slug } = useParams<'slug'>();
```
```tsx
// Next.js: 폴더 이름 [slug], 페이지가 받는 params 를 await
// app/projects/[slug]/page.tsx
const { slug } = await props.params;
```

> 💡 **페이지 함수 앞에 왜 `async` 가 붙을까요?** React(Vite)에서 만든 컴포넌트는 모두 **브라우저**에서 실행됐어요. Next.js `app/` 폴더의 `page.tsx` 는 기본으로 **서버**(내 컴퓨터의 `npm run dev`, 배포 후엔 Vercel)에서 먼저 실행돼서 완성된 HTML 을 브라우저로 보내요. 서버에서 도는 컴포넌트는 Day 07 `fetch` 처럼 `async` 로 만들고 안에서 `await` 로 기다릴 수 있어요. 그래서 페이지 함수에 `async` 를 붙이고 `params` 를 `await` 로 꺼내요. 서버·브라우저를 나누는 자세한 규칙은 Day 23에서 배워요.

### ✍️ 따라 치기 — Step 3. 동적 라우트 폴더 만들기

⏱ 훈련생 실습 7분

1. `app/projects` 폴더를 오른쪽 클릭 → **New Folder** → `[slug]` (대괄호까지 그대로 입력).
2. `[slug]` 폴더 안에 `page.tsx`를 만들고 칩니다.
```tsx
export default async function ProjectDetailPage(props: PageProps<'/projects/[slug]'>) {
  const { slug } = await props.params;

  return <h1 className="text-3xl font-bold">{slug}</h1>;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`/projects` 목록에서 **여행 일정 웹 서비스** 카드를 누르면 화면에 무엇이 나올까요? 주소창에 `localhost:3000/projects/hello` 를 치면요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 여행 카드 → 화면에 `travel-web`
- `/projects/hello` → 화면에 `hello`

주소의 마지막 부분이 그대로 `slug`에 담겨 왔어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `async function` | 안에서 `await`를 쓰려면 함수 앞에 `async` (Day 07) |
| `props` | Next.js가 페이지에 넘겨 주는 값 한 묶음 (`params`, `searchParams` 가 들어 있어요) |
| `props: PageProps<'/projects/[slug]'>` | "이 주소(`/projects/[slug]`)의 페이지가 받는 값"이라는 **타입**. Next.js가 `npm run dev`·`build` 때 이 타입을 자동으로 만들어서 import 도 필요 없어요. 주소 글자에 오타가 있으면(`'/project/[slug]'`) 빨간 밑줄로 알려 줘요 |
| `await props.params` | `params`는 **Promise**(나중에 도착하는 값)예요. `await`로 기다렸다가 꺼내요. 타입으로 쓰면 `Promise<{ slug: string }>` 예요 |
| `const { slug } = ...` | 꺼낸 상자 `{ slug: 'travel-web' }` 에서 `slug`만 꺼내기 (구조 분해, Day 04). 폴더 이름이 `[slug]`라서 이름도 `slug` 이고, 타입은 `string` 으로 알아서 정해져요 |

### 💥 일부러 틀려 보기 — await를 빼면?

⏱ 훈련생 실습 4분

`const { slug } = await props.params;` 에서 `await ` 를 지우고 저장하세요.

**① 먼저 타입 검사가 알려 줘요.** `slug` 에 빨간 밑줄이 생기고, 터미널에서 `npm run build` 를 치면 이렇게 나와요.
```
app/projects/[slug]/page.tsx(2,11): error TS2339: Property 'slug' does not exist on type 'Promise<{ slug: string; }>'.
Failed to type check.
```
"`Promise<{ slug: string }>` 에는 `slug` 가 없어요" 라는 뜻이에요. `slug` 는 Promise **안에** 들어 있으니 `await` 로 꺼내야 해요. (줄·칸 숫자는 내 파일에 따라 달라요.)

**② 그래도 `npm run dev` 로 `/projects/cafe-app` 을 열면** (dev 는 타입 오류가 있어도 화면을 띄워요)
- 화면의 제목이 **텅 비어요.**
- 터미널에 이런 오류가 나와요.
```
Error: Route "/projects/[slug]" used `params.slug`. `params` is a Promise and must be unwrapped with `await` or `React.use()` before accessing its properties.
```
"`params`는 Promise라서 `await`로 풀어서 써야 해요" 라는 뜻이에요. 인터넷의 옛날 예제(Next.js 14 이전)는 `await` 없이 쓰는 경우가 많으니 주의하세요. 타입 덕분에 **실행하기 전에** 알 수 있어요. 확인했으면 `await`를 **다시 붙여** 두세요.

### 🤔 방금 친 줄 중 하나를 말해 보기

⏱ 훈련생 실습 2분

`props: PageProps<'/projects/[slug]'>` 가 무슨 일을 하는지 한 문장으로 말해 보세요. (예: "이 페이지가 받는 `params` 의 모양을 Next.js가 알려 줘요.")

### ✍️ 따라 치기 — Step 4. slug로 프로젝트 찾기

⏱ 훈련생 실습 10분

`[slug]/page.tsx`를 고칩니다. 맨 위에 import 한 줄을 추가하고,
```tsx
import { projects } from '@/data/projects';
```
`const { slug } = await props.params;` **바로 아래**에 찾기 코드를 추가한 뒤, `return` 부분을 바꿉니다.
```tsx
  const project = projects.find((item) => item.slug === slug);

  return (
    <article>
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <p className="mt-6 leading-7">{project.description}</p>
    </article>
  );
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`/projects/cafe-app` → `동네 카페 주문 앱` 제목, 요약, 설명이 보여요. 다른 카드도 눌러 보세요. **파일 하나로 상세 페이지 3개**가 생겼어요.

그런데 VS Code에서 `project.title` 의 `project` 아래에 **빨간 밑줄**이 보여요. 마우스를 올리면 `'project' is possibly 'undefined'.` (`TS18048`) 예요. "`project` 가 없을(`undefined`) 수도 있어요" 라는 뜻이에요. 아래 Step 5에서 고쳐요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 코드 | 뜻 |
|---|---|
| `projects.find((item) => item.slug === slug)` | 배열에서 slug가 주소와 **같은 것 하나**를 찾기 (Day 04). 없으면 `undefined` 라서 결과 타입은 `Project` 또는 `undefined` 예요 |

### ✍️ 따라 치기 — Step 5. 없는 slug는 404로

⏱ 훈련생 실습 7분

`/projects/hello` 를 다시 열어 보세요. 빨간 오류 창이 떠요. `project`가 `undefined`라서 `project.title`을 읽을 수 없거든요(`Cannot read properties of undefined (reading 'title')`). Step 4에서 본 빨간 밑줄이 바로 이 일을 미리 알려 준 거예요. 없는 프로젝트면 404 화면을 보여 주도록 고쳐요.

맨 위 import 들 아래에 한 줄 추가.
```tsx
import { notFound } from 'next/navigation';
```
`const project = projects.find(...);` **바로 아래**(`return` 위)에 추가.
```tsx
  if (!project) {
    notFound();
  }
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/projects/hello` → `404 This page could not be found.` (Day 21 도전 과제로 `not-found.tsx`를 만들었다면 그 화면). `/projects/cafe-app` 은 그대로 잘 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `if (!project)` | 프로젝트를 **못 찾았으면**(`undefined`이면) (Day 02 조건문, `!`는 "아니면") |
| `notFound()` | 404 화면을 보여 주고 **여기서 멈춰요.** 그래서 아래 `return`까지 내려가지 않아요 |
| (빨간 밑줄이 사라진 이유) | `notFound()` 는 "돌아오지 않는 함수"라서, `if (!project) { notFound(); }` 를 지난 아래에서는 `project` 가 `Project` 라고 TS가 **좁혀서** 알아요. 이 `if` 를 지워 보면 `project` 를 쓰는 줄마다 `error TS18048: 'project' is possibly 'undefined'.` 가 다시 나와요. 실무에서 `project!` 처럼 `!` 로 "절대 없지 않아!"라고 우기는 것보다 이 모양이 안전해요 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

사용자는 주소창에 무엇이든 칠 수 있어요. "없는 경우"를 처리해 두지 않으면 오류 화면이 그대로 보여요. **빈 상태·오류 상태 설계**는 디자이너에게도 익숙한 일이죠.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- 주소창에 `/projects/fitness-dashboard` 를 직접 쳐서 들어가 보세요. 목록을 거치지 않아도 잘 나와요.
- `data/projects.ts`의 첫 번째 프로젝트 `title`을 `'카페 미리 주문 앱'`으로 바꾸고 저장 → 목록과 상세가 **둘 다** 바뀌는지 확인하세요. (데이터 한 곳 → 화면 여러 곳) 확인했으면 원래대로 되돌려 두세요.

---

## 3. next/image — 사진 넣기

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 38분 (합계 50분)

### 개념 이해

⏱ 강사 설명 6분

`<img>` 대신 Next.js의 `Image`를 쓰면 사진을 **화면 크기에 맞게 줄이고**, **스크롤해서 보일 때 불러오고**, 사진이 늦게 떠서 **글자가 밀려나는 일(레이아웃 흔들림)** 을 막아 줘요.

| | `<img>` | `Image` (`next/image`) |
|---|---|---|
| 불러오기 | 필요 없음 | `import Image from 'next/image';` |
| 크기 | 선택 | `/images/...` 같은 문자열 주소면 `width`, `height` **필수**(원본 비율을 알려 주는 용도) |
| `alt` | 권장 | **필수** |
| 내 사진(`public` 폴더) | `/images/cafe.jpg` 로 그냥 됨 | `/images/cafe.jpg` 로 그냥 됨. 설정 필요 없음 |

**`public` 폴더**: 프로젝트 맨 위의 `public` 폴더에 넣은 파일은 주소 `/`부터 바로 열려요. `public/images/cafe.jpg` → 주소는 `/images/cafe.jpg` (`public`은 주소에 쓰지 않아요). `projects.ts`의 `thumbnail: '/images/cafe.jpg'` 가 바로 이 파일을 가리켜요.

### ✍️ 따라 치기 — Step 6. next/image로 썸네일 넣기

⏱ 훈련생 실습 9분

1. **사진 복사**: 프로젝트 맨 위의 `public` 폴더 안에 `images` 폴더를 만들고, 강의 자료 `docs/shared/images/` 의 `cafe.jpg` `travel.jpg` `fitness.jpg` 세 파일을 **복사**합니다. (사진은 타이핑 대상이 아니라서 복사해요.)
   ```
   next-portfolio/
   ├─ app/
   ├─ data/
   └─ public/
      └─ images/
         ├─ cafe.jpg
         ├─ fitness.jpg
         └─ travel.jpg
   ```
2. 브라우저 주소창에 `localhost:3000/images/cafe.jpg` 를 쳐 보세요. 카페 그림만 덩그러니 보이면 파일 위치가 맞은 거예요.
3. `[slug]/page.tsx` 맨 위 import 들 아래에 추가.
```tsx
import Image from 'next/image';
```
4. `return` 안 `<article>` **바로 아래**(`<h1>` 위)에 사진을 넣고, `<h1>`에 `mt-8`을 추가합니다. (`width`, `height`는 **일부러 아직 안 넣어요.**)
```tsx
      <Image
        src={project.thumbnail}
        alt={project.title}
        className="w-full rounded-xl bg-zinc-200"
      />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>
```

### 🔍 결과 확인 — 일부러 난 오류 읽기

⏱ 훈련생 실습 3분

저장하고 `/projects/cafe-app` 을 열면 **빨간 오류 창**(`Runtime Error`)이 떠요. 이번 오류는 일부러 겪어 보는 거예요.
```
Image with src "/images/cafe.jpg" is missing required "width" property.
```
- `Image with src "/images/cafe.jpg"` → "`src`가 `/images/cafe.jpg` 인 `Image`에서 났어요"
- `is missing required "width" property` → "꼭 필요한(required) `width` 속성(property)이 빠졌어요(missing)"
- 오류 창 가운데에 `app\projects\[slug]\page.tsx` 와 `<Image` 줄이 표시돼서 **어디서** 났는지도 알려 줘요. (터미널에도 `⨯ Error: Image with src "/images/cafe.jpg" is missing required "width" property.` 가 찍혀요.)

`Image`는 사진을 받기 **전에** 자리를 먼저 잡아 두려고 해요. 그래야 사진이 늦게 와도 글자가 밀려나지 않으니까요. 그런데 `/images/cafe.jpg` 같은 **문자열 주소**만 받으면 사진의 가로·세로 비율을 미리 알 수 없어서, 우리에게 직접 알려 달라고 하는 거예요.

### ✍️ 따라 치기 — Step 7. 사진 크기 알려 주기

⏱ 훈련생 실습 9분

Step 6에서 넣은 `<Image` 안, `alt={project.title}` **바로 아래**에 두 줄을 추가합니다.
```tsx
        width={600}
        height={400}
```
다 치면 이렇게 돼요.
```tsx
      <Image
        src={project.thumbnail}
        alt={project.title}
        width={600}
        height={400}
        className="w-full rounded-xl bg-zinc-200"
      />
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

저장하고 새로고침하면 오류 창이 사라지고 제목 위에 카페 그림이 보여요. `/projects/travel-web`, `/projects/fitness-dashboard` 도 열어 사진이 각각 다른지 확인하세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `src={project.thumbnail}` | `'/images/cafe.jpg'` → `public/images/cafe.jpg` 파일 |
| `width={600} height={400}` | 원본이 600×400이라는 정보(비율 3:2). 실제 보이는 크기는 `className`의 `w-full`이 정해요 |
| `width`만 넣고 `height`를 빼면 | 이번엔 `... is missing required "height" property.` 오류. **둘 다** 넣어야 해요 |

> 📎 **참고 — 다른 웹사이트의 사진을 쓸 때 (읽기만 하세요, 오늘 치지 않아요)**
> 내 `public` 폴더가 아니라 **다른 웹사이트에 있는 사진**(`https://...` 로 시작하는 주소)을 `Image`에 넣으려면, 그 사이트 주소를 `next.config.ts`의 `images.remotePatterns`(허락 목록)에 먼저 적어 둬야 해요. 아무 사이트의 사진이나 내 서버가 대신 줄여 주면 남이 내 서버를 마음대로 쓸 수 있어서, Next.js는 **허락한 주소만** 처리하거든요. 모양은 이래요(`example.com` 자리에 실제 사이트 주소).
> ```tsx
>   // next.config.ts 의 nextConfig 안 (const nextConfig: NextConfig = { ... })
>   images: {
>     remotePatterns: [new URL('https://example.com/photos/**')],
>   },
> ```
> 외부 사이트는 느려지거나 멈추거나 교실 인터넷에서 막힐 수 있어요. 그래서 이 강의는 사진을 모두 `public/images/` 에 넣어 씁니다.

### ✍️ 따라 치기 — Step 8. 목록 카드에도 이미지 넣기

⏱ 훈련생 실습 9분

`app/projects/page.tsx` 맨 위 import 들 아래에 추가.
```tsx
import Image from 'next/image';
```
`<Link ...>` 여는 태그 **바로 아래**(`<div className="p-4">` 위)에 추가.
```tsx
              <Image
                src={project.thumbnail}
                alt={project.title}
                width={600}
                height={400}
                className="h-40 w-full bg-zinc-200 object-cover"
              />
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

목록의 카드 3개 위쪽에 사진이 들어가요. `h-40 object-cover`로 높이를 맞추고 넘치는 부분은 잘라요(Figma의 이미지 Fill과 비슷해요).

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 카드의 `h-40`을 `h-56`으로 바꿔 보세요. 사진 영역이 어떻게 변할지 예상하고 확인. (확인 후 `h-40`으로)
- `alt={project.title}` 줄을 지우고 저장한 뒤 브라우저 콘솔(F12 → Console)을 보세요. `Image is missing required "alt" property. Please add Alternative Text to describe the image for screen readers and search engines.` 가 나와요. 스크린 리더 사용자에게 사진 설명이 되므로 꼭 넣어요. 확인했으면 되돌려 두세요.

---

## 4. next/font — 한글 글꼴

> ⏱ [첫날 4교시] 강사 설명 총 8분 · 훈련생 실습 총 10분 (합계 18분)

### 개념 이해

⏱ 강사 설명 3분

지금 글꼴은 컴퓨터 기본 글꼴이에요. `next/font/google`로 구글 글꼴 **Noto Sans KR**을 쓰면, Next.js가 빌드할 때 글꼴 파일을 받아 **내 사이트 파일로 함께 배포**해요. 방문자 브라우저가 구글 서버에 따로 요청하지 않고, 글꼴 때문에 글자가 출렁이는 일도 줄어요.

### ✍️ 따라 치기 — Step 9. 글꼴 바꾸기

⏱ 훈련생 실습 8분

`app/layout.tsx` 맨 위 import 들 아래에 추가합니다.
```tsx
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  weight: ['400', '700'],
  subsets: ['latin'],
});
```
그리고 `<html lang="ko">` 를 아래처럼 바꿉니다.
```tsx
    <html lang="ko" className={notoSansKr.className}>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

글자가 Noto Sans KR로 바뀌어요. 개발자 도구(F12) → **Elements** 탭에서 `<html>`을 보면 `class="noto_sans_kr_..."` 처럼 Next.js가 만든 클래스 이름이 붙어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `Noto_Sans_KR` | 글꼴 이름의 띄어쓰기를 `_`로 바꾼 이름 |
| `weight: ['400', '700']` | 보통(400)·굵게(700) 두 굵기만 받아요. 디자인 시스템에서 쓰는 굵기만 고르면 파일이 가벼워져요 |
| `subsets: ['latin']` | 미리 불러올 글자 범위. 한글 글자는 화면에 필요한 만큼 나눠서 불러와요 |
| `className={notoSansKr.className}` | 글꼴이 담긴 클래스를 `<html>`에 → 사이트 전체에 적용 |

> 💡 `next/font/google`은 **`npm run dev`/`build` 할 때** 글꼴을 내려받아요. 인터넷이 끊긴 곳에서는 글꼴을 받지 못했다는 오류가 날 수 있어요.

---

## 5. 메타데이터 — 페이지마다 다른 탭 제목

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 13분 · 훈련생 실습 총 32분 (합계 45분)

### 개념 이해

⏱ 강사 설명 5분

브라우저 탭을 여러 개 열어 두면 탭 제목으로 페이지를 구분하죠. 검색 결과·카카오톡 링크 미리보기에도 제목과 설명이 쓰여요. Next.js는 `metadata`를 내보내면 `<head>`를 대신 채워 줘요.

| 파일 | 내보내는 것 | 탭 제목 |
|---|---|---|
| `app/layout.tsx` | 기본 제목 + 틀(template) | `민지의 포트폴리오` (홈) |
| `app/about/page.tsx` | `title: 'About'` | `About \| 민지의 포트폴리오` |
| `app/projects/page.tsx` | `title: 'Projects'` | `Projects \| 민지의 포트폴리오` |
| `app/projects/[slug]/page.tsx` | 데이터의 `title` (Step 11) | `동네 카페 주문 앱 \| 민지의 포트폴리오` |

### ✍️ 따라 치기 — Step 10. 페이지마다 제목 달기

⏱ 훈련생 실습 13분

`app/layout.tsx`의 `export const metadata = { ... };` 에서 `title: '민지의 포트폴리오',` 한 줄을 아래로 **바꿉니다.**
```tsx
  title: {
    default: '민지의 포트폴리오',
    template: '%s | 민지의 포트폴리오',
  },
```
`app/about/page.tsx` **맨 위**(`export default function` 위)에 추가합니다.
```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
};
```
`app/projects/page.tsx`의 import 들 **아래**, `export default function` **위**에도 추가합니다.
```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
};
```
(`projects/page.tsx` 는 이미 import 줄이 있으니, `import type { Metadata } from 'next';` 는 다른 import 옆에 두세요. `Metadata` 는 Day 21 `layout.tsx` 에서 쓴 그 타입이에요.)

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`/about` 탭 제목은 무엇일까요? `%s` 자리에 무엇이 들어갈지 생각해 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- `/` → `민지의 포트폴리오` (페이지에 title이 없으니 `default`)
- `/about` → `About | 민지의 포트폴리오`
- `/projects` → `Projects | 민지의 포트폴리오`

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `default` | 자기 제목이 없는 페이지가 쓸 기본 제목 (`template`을 쓰면 꼭 필요) |
| `title: { default, template }` | `title` 에 글자 대신 **객체**를 줘도 `Metadata` 모양에 맞아요. 외울 필요는 없고, `title: {` 까지 치면 VS Code 자동완성이 `default`·`template` 을 알려 줘요 |
| `template: '%s \| ...'` | 안쪽 페이지 제목이 `%s` 자리에 들어가는 틀 |

### ✍️ 따라 치기 — Step 11. 상세 페이지 제목 만들기

⏱ 훈련생 실습 13분

상세 페이지는 slug마다 제목이 달라서 고정된 `metadata` 대신 **함수**로 만들어요. `app/projects/[slug]/page.tsx` 맨 위 import 들에 `import type { Metadata } from 'next';` 를 추가하고, import 들 **아래**, `export default async function ProjectDetailPage` **위**에 칩니다. 먼저 프로젝트를 찾는 부분 — 페이지 본문(Step 3~5)과 똑같아요.
```tsx
export async function generateMetadata(
  props: PageProps<'/projects/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }
```
이어서 바로 아래에 돌려줄 제목·설명과 닫는 중괄호를 칩니다.
```tsx
  return {
    title: project.title,
    description: project.summary,
  };
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/projects/cafe-app` 탭 제목이 `동네 카페 주문 앱 | 민지의 포트폴리오` 가 돼요. 페이지 본문과 **같은 방법**(await props.params → find → notFound)으로 데이터를 찾았다는 걸 눈여겨보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `): Promise<Metadata>` | 함수가 **돌려주는 값**의 타입. `await` 를 쓰는 `async` 함수는 항상 Promise 를 돌려줘서 `Promise<Metadata>` ("나중에 도착하는 메타데이터"). Day 16 `Promise<Product[]>` 와 같은 모양이에요 |
| `props: PageProps<'/projects/[slug]'>` | 페이지 본문과 **같은 타입**. 한 파일의 두 함수가 같은 주소의 값을 받으니까요 |

> 💡 `metadata`/`generateMetadata`는 **서버 컴포넌트에서만** 쓸 수 있어요. 무슨 뜻인지는 다음 시간(Day 23)에 배워요.

---

## 6. 빌드 때 미리 만들기

> ⏱ [둘째 날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 11분 (합계 20분)

### 개념 이해

⏱ 강사 설명 2분

`npm run build`는 배포용 결과물을 만드는 명령이에요. Next.js는 이때 **미리 HTML로 만들어 둘 수 있는 페이지는 만들어 둬요.** 그런데 `[slug]` 페이지는 "어떤 slug가 올지" 모르니 미리 만들 수 없어요. 알려 주면 미리 만들어요.

### 🤔 예상해 보기 — 먼저 지금 상태로 빌드

⏱ 훈련생 실습 2분

개발 서버를 `Ctrl + C`로 끄고 실행해 보세요.
```bash
npm run build
```
마지막에 나오는 표를 보세요.
```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /projects
└ ƒ /projects/[slug]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```
`○`는 미리 만든 페이지, `ƒ`는 누가 들어올 때마다 그때 만드는 페이지예요. (Day 21 과제로 Contact를 만들었다면 `/contact` 줄도 있어요.)

### ✍️ 따라 치기 — Step 12. 빌드 때 미리 만들기

⏱ 훈련생 실습 7분

`app/projects/[slug]/page.tsx`의 import 들 **아래**, `generateMetadata` **위**에 칩니다.
```tsx
export function generateStaticParams(): { slug: string }[] {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
```
다시 `npm run build`.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
└   /projects/[slug]
  ├ ● /projects/cafe-app
  ├ ● /projects/travel-web
  └ ● /projects/fitness-dashboard

●  (SSG)     prerendered as static HTML (uses generateStaticParams)
```
상세 페이지 3개가 **미리 만들어졌어요.** 방문자가 들어오면 이미 만든 HTML을 바로 줘서 빨라요. 확인했으면 `npm run dev`로 개발 서버를 다시 켜 두세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `generateStaticParams` | "이 slug들로 미리 만들어 줘" 목록을 돌려주는 함수 (Next.js가 이 이름을 찾아 불러요) |
| `(): { slug: string }[]` | 돌려주는 값의 타입: "`slug` 글자가 든 객체의 **배열**". 폴더 이름이 `[slug]` 라서 `slug` 예요. `string[]` 은 글자들의 배열이고, `{ slug: string }[]` 은 **객체들의** 배열이에요 |
| `projects.map((project) => ({ slug: project.slug }))` | `[{ slug: 'cafe-app' }, { slug: 'travel-web' }, ...]` 모양 만들기. `({ })` 는 "객체를 바로 돌려준다"는 뜻의 괄호 (Day 04 8절 "모아서 쓰기 — 좋아요 토글") |

### 💡 왜 이렇게 쓸까? — slug는 왜 영어일까?

⏱ 강사 설명 2분

주소에 한글을 쓰면 `/projects/%EC%B9%B4%ED%8E%98` 처럼 **알아보기 힘든 글자로 바뀌어**(인코딩) `params`에도 그 모양 그대로 들어와요. 그래서 주소용 이름(slug)은 영어 소문자와 하이픈으로 따로 둬요.

---

## 7. 필터 값은 어디에 둘까? — 주소에 담기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 15분 · 훈련생 실습 총 29분 (합계 44분)

### 개념 이해

⏱ 강사 설명 5분

Day 14·16에서 카테고리 버튼을 누르면 `useState` 로 "지금 고른 것"을 기억했죠. 그런데 `useState` 값은 **그 화면 안에만** 있어서 새로고침하면 사라지고, 링크로 보내도 친구는 처음 화면을 봐요.

고른 태그를 **주소에 담으면** (`/projects?tag=모바일`) 달라져요.
- 새로고침해도 그대로, 뒤로 가기도 되고, **북마크·링크 공유**도 돼요.
- 서버 페이지가 주소를 보고 **미리 걸러서** 화면을 만들어요. 그래서 `useState` 도, `onClick` 도 필요 없어요.

| 값 | 어디에 둘까 |
|---|---|
| 한 화면에서만 쓰는 값 (입력 중인 글자, 열림/닫힘) | `useState` |
| 검색어·필터·정렬처럼 **공유되거나 북마크될 화면 상태** | **주소(`searchParams`)** ← 오늘 |

주소의 `?` 뒤는 `searchParams` 라는 상자로 와요. `params` 처럼 **Promise** 라서 `await` 로 꺼내요. `/projects?tag=모바일` 이면 `{ tag: '모바일' }` 이에요.

> ⚠️ 이 값은 **`page.tsx` 에서만** 받을 수 있어요. `layout.tsx` 가 받는 값은 `children` 과 `params` 뿐이에요. (`LayoutProps` 타입에 `searchParams` 가 없어요.) 그래서 필터는 `projects/page.tsx` 에 만들어요.

### ✍️ 따라 치기 — Step 13. 고른 태그를 주소(URL)에 담기

⏱ 훈련생 실습 18분

`app/projects/page.tsx` 를 고칩니다. 먼저 `export default function ProjectsPage() {` **위**에 태그 목록을 만들어요.
```tsx
const allTags = [...new Set(projects.flatMap((project) => project.tags))];
```
이어서 `export default function ProjectsPage() {` 줄을 아래로 바꾸고, 그 안 `return` **위**에 주소에서 태그를 꺼내 거르는 코드를 칩니다.
```tsx
export default async function ProjectsPage(props: PageProps<'/projects'>) {
  const { tag } = await props.searchParams;
  const selectedTag = typeof tag === 'string' ? tag : undefined;
  const visibleProjects = selectedTag
    ? projects.filter((project) => project.tags.includes(selectedTag))
    : projects;
```
`<h1>Projects</h1>` **바로 아래**에 태그 버튼(링크)을 넣고,
```tsx
      <nav className="mt-6 flex flex-wrap gap-2 text-sm">
        <Link
          href="/projects"
          className={selectedTag ? 'rounded-full bg-white px-3 py-1' : 'rounded-full bg-blue-600 px-3 py-1 text-white'}
        >
          전체
        </Link>
        {allTags.map((name) => (
          <Link
            key={name}
            href={{ pathname: '/projects', query: { tag: name } }}
            className={name === selectedTag ? 'rounded-full bg-blue-600 px-3 py-1 text-white' : 'rounded-full bg-white px-3 py-1'}
          >
            {name}
          </Link>
        ))}
      </nav>
```
카드 목록의 `projects.map(` 을 `visibleProjects.map(` 으로 바꿉니다.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`모바일` 버튼을 누르면 주소창은 어떻게 바뀔까요? 카드는 몇 개 남을까요? (데이터의 `tags` 를 보고 세어 보세요.)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `모바일` 버튼 → 주소 `/projects?tag=모바일`, 카드 1개(`동네 카페 주문 앱`). 새로고침해도 그대로예요.
- `전체` → `/projects`, 카드 3개.
- 주소창에 `/projects?tag=없는태그` 를 직접 치면 카드가 0개예요.
- 이 화면에는 `useState` 도 `'use client'` 도 없어요. **서버가 주소를 읽고** 걸러서 보내 줘요.

`npm run build` 를 해 보면 표에서 `/projects` 가 `○` 에서 **`ƒ`** 로 바뀌어요. 방문자가 보내는 `?tag=` 값을 미리 알 수 없어서 **들어올 때마다** 만들기 때문이에요. (`searchParams` 를 쓰면 그 페이지는 이렇게 돼요.)
```
├ ƒ /projects
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `[...new Set(projects.flatMap((project) => project.tags))]` | 모든 프로젝트의 `tags` 를 한 줄로 펴고(`flatMap`), 겹치는 것을 한 번씩만 남겨요(`Set`). 결과는 `string[]` 이에요. 데이터가 늘면 버튼도 저절로 늘어요 |
| `props: PageProps<'/projects'>` | `/projects` 페이지가 받는 값의 타입. 이 안에 `searchParams` 가 들어 있어요 |
| `await props.searchParams` | `params` 처럼 Promise 예요. `await` 를 빼면 Step 3과 같은 오류가 나요 |
| `typeof tag === 'string' ? tag : undefined` | `tag` 의 타입은 `string` 또는 `string[]` 또는 `undefined` 예요. `?tag=a&tag=b` 처럼 **여러 번** 올 수도 있고(`string[]`), 없을 수도 있어서요. `typeof` 로 "글자일 때만" 쓰도록 **좁혀요** |
| `href={{ pathname: '/projects', query: { tag: name } }}` | `Link` 의 `href` 에는 글자 대신 이렇게 **객체**도 줄 수 있어요. `/projects?tag=모바일` 로 만들어 줘요 (한글·띄어쓰기도 알아서 바꿔요) |

### 💥 일부러 틀려 보기 — 좁히지 않고 쓰면?

⏱ 훈련생 실습 4분

`const selectedTag = typeof tag === 'string' ? tag : undefined;` 를 `const selectedTag = tag;` 로 바꾸고 `npm run build` 를 쳐 보세요.
```
app/projects/page.tsx(27,58): error TS2345: Argument of type 'string | string[]' is not assignable to parameter of type 'string'.
  Type 'string[]' is not assignable to type 'string'.
Failed to type check.
```
"`includes` 에는 글자(`string`)를 줘야 하는데 글자들의 배열(`string[]`)일 수도 있어요" 라는 뜻이에요. 주소는 사용자가 마음대로 칠 수 있어서, 타입이 "여러 개일 수도 있다"고 미리 알려 주는 거예요. 확인했으면 원래 줄로 **되돌려** 두세요.

### 🤔 방금 친 줄 중 하나를 말해 보기

⏱ 훈련생 실습 2분

`typeof tag === 'string' ? tag : undefined` 가 왜 필요한지 한 문장으로 말해 보세요. (예: "주소의 `tag` 가 글자 하나라는 걸 확인해야 `includes` 에 쓸 수 있어요.")

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 4분

- 검색어·필터·정렬처럼 **링크로 공유되면 좋은 값**은 `useState` 보다 주소가 알맞아요.
- 반대로 "메뉴가 열렸나?" 같은 값은 공유할 일이 없으니 `useState` 로 충분해요. 어디에 둘지는 Day 23 마지막 표에서 한 번에 정리해요.
- 클라이언트 컴포넌트(Day 23)에서 `useSearchParams()` 로 주소를 읽는 방법도 있어요. 이 프로젝트에서 직접 실험해 보니, **정적으로 미리 만드는 페이지**(예: `/about`)에서 이걸 쓰는 컴포넌트를 `<Suspense>` 없이 넣으면 `npm run build` 가 `useSearchParams() should be wrapped in a suspense boundary at page "/about"` 오류로 멈췄고, `<Suspense>` 로 감싸니 빌드가 통과했어요. 오늘 쓴 방법(서버 페이지의 `await props.searchParams`)은 이런 걱정이 없어요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 92분

### 기본 과제 — 상세 페이지 다듬기 + 홈 대표 작업

⏱ 훈련생 실습 58분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

두 파일 모두 내 프로젝트에 **이미 있는 파일**이에요. 덮어쓰면 그동안 바꾼 이름·소개 글이 사라지니, exercises 파일을 **옆에 열어 두고** TODO 주석이 있는 자리를 찾아 내 파일의 같은 자리에 코드를 **추가**하세요. (exercises 파일은 오늘 따라 치기를 마친 상태 기준이라, TODO 위아래 코드가 내 파일과 같아서 자리를 찾기 쉬워요.)

| exercises 파일 (보고 따라 할 것) | 내가 고칠 파일 |
|---|---|
| `exercises/app/projects/[slug]/page.tsx` | `next-portfolio/app/projects/[slug]/page.tsx` |
| `exercises/app/page.tsx` | `next-portfolio/app/page.tsx` |

> 💡 내 파일을 아직 거의 안 바꿨다면 그냥 덮어써도 돼요. 그때는 덮어쓰기 **전에** 내 파일의 이름·소개 문장을 메모해 두었다가 다시 넣으세요.

할 일 요약:
1. 상세 페이지 사진 위에 `← 목록으로` 링크 넣기 (1-1 import, 1-2 Link)
2. 상세 페이지에 `project.tags`를 `map`으로 태그 배지 목록 만들기
3. 홈 페이지에서 `projects` 데이터 불러오기
4. 홈 페이지에 첫 번째 프로젝트를 "대표 작업" 카드로 보여 주고 상세로 연결하기 (4-1 상수, 4-2 Link)

확인: 상세 페이지에 `모바일` `UX 리서치` 같은 태그가 보이고, `← 목록으로`를 누르면 `/projects`로, 홈의 대표 작업 카드를 누르면 `/projects/cafe-app`으로 가면 성공.

### 도전 과제 — 이전 / 다음 프로젝트 링크

⏱ 훈련생 실습 14분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md`를 읽고 직접 설계해 보세요. (힌트만 있어요!)

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev` 로 실행되는 프로젝트)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 공공 데이터(TourAPI) 목록 페이지 — 비밀 키 관리

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **비밀 키는 왜 숨길까?** API 키는 남이 가지면 **내 이름으로 요청**을 보낼 수 있는 열쇠예요. `.env.local` 은 Next.js가 읽지만 `.gitignore` 에 들어 있어 git에 올라가지 않아요. 이름이 `NEXT_PUBLIC_` 으로 시작하는 값은 **브라우저로 나가니** 비밀 키에는 붙이지 않고, 서버 컴포넌트에서만 읽어요. 그리고 Claude Code도 폴더의 파일을 읽으니, 키를 넣기 **전에** 권한 설정으로 `.env` 읽기를 막아요(아래 1).

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **API 키를 .env 로** 숨기고 서버에서 호출 |

1. **맥락 주기**: **키를 넣기 전에** `.claude/settings.json` 을 만들어 Claude Code가 `.env` 파일을 못 읽게 막아요(아래 1). 키는 수업 전에 공공데이터포털에서 받아 `.env.local` 에 넣어요. 키를 AI 대화에 붙여 넣지 않아요. 사진은 공공누리 표시를 확인하고 출처를 적어요.
2. **요청(사양)**: 아래 순서대로 **한 칸씩** 입력해요.

   1) `.claude/settings.json` 을 만들어 **직접** 쳐요(Claude Code가 `.env` 를 읽지 못하게 막는 권한 설정).

   ```json
   {
     "permissions": {
       "deny": ["Read(./.env)", "Read(./.env.*)"]
     }
   }
   ```

   2) Claude Code에 입력해요.

   ```text
   TourAPI 지역 관광지 목록을 서버 컴포넌트에서 불러와 /places 목록 페이지에 보여 주는 계획을 세워 줘.
   키는 process.env 에서만 읽고 NEXT_PUBLIC_ 을 붙이지 마. 바꿀 파일 목록부터.
   ```

3. **검증**: ① Claude Code에 "`.env.local` 내용을 보여 줘"라고 해서 **거절**되는지 ② 승인해 만든 목록 페이지에서 개발자 도구 Network·Sources에 **키가 보이지 않는지** ③ `git status` 에 `.env.local` 이 없는지 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

> 🧩 **안 될 때**: 키가 아직 없으면 수업 `data/*.ts` 파일로 같은 목록을 만들고, 키를 받은 뒤 바꿔요. "키가 맞지 않다"는 오류가 나면 공공데이터포털의 **Encoding 키와 Decoding 키를 바꿔** 넣어 봐요(이미 인코딩된 키를 다시 인코딩하면 틀려요). 공공누리 **3유형 사진은 변경 금지**라 `next/image` 최적화(크기·형식 변환) 대신 `<img>` 로 원본을 보여 줘요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 상세 페이지 제목이 텅 빔 + 터미널에 ``Route "/projects/[slug]" used `params.slug`. `params` is a Promise and must be unwrapped with `await` ...`` / 타입 오류 `Property 'slug' does not exist on type 'Promise<{ slug: string; }>'` | `await props.params` 대신 `props.params`를 바로 씀 | `const { slug } = await props.params;` 그리고 함수 앞에 `async` |
| `error TS18048: 'project' is possibly 'undefined'.` | `find` 결과가 `undefined` 일 수 있는데 확인 없이 씀 | `if (!project) { notFound(); }` 를 `project` 쓰기 전에 |
| `error TS2345: Argument of type 'string \| string[]' is not assignable ...` (`searchParams`) | 주소 값이 글자 하나인지 확인하지 않고 씀 | `typeof tag === 'string'` 으로 좁히기 (Step 13) |
| `Cannot read properties of undefined (reading 'title')` | 없는 slug라서 `find` 결과가 `undefined` | `if (!project) { notFound(); }` |
| 카드를 누르면 404 | 폴더 이름이 `[slug]`가 아님(`slug`, `(slug)`, `{slug}`), 또는 `projects` 폴더 밖에 만듦 | `app/projects/[slug]/page.tsx` 위치·이름 확인 |
| `Image with src "/images/cafe.jpg" is missing required "width" property.` (`"height"`일 수도) | `Image`에 `width`(또는 `height`)를 빠뜨림 | Step 7. 둘 다 숫자로 넣기 (`width={600} height={400}`) |
| 콘솔에 `Image is missing required "alt" property.` | `Image`에 `alt`가 없음 | `alt={project.title}` 처럼 사진 설명 넣기 |
| 탭 제목이 `About \| ...` 이 아니라 그냥 `About` | `layout.tsx`의 `title`이 아직 문자열 | Step 10의 `{ default, template }` 모양으로 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `[slug]` 폴더 하나가 여러 주소를 맡는 이유를 설명할 수 있다
- [ ] `const { slug } = await props.params;` 에서 `await`가 왜 필요한지, `PageProps<'/projects/[slug]'>` 가 무슨 약속인지 말할 수 있다
- [ ] 없는 slug에서 `notFound()`로 404를 보여 줄 수 있다
- [ ] `public/images/cafe.jpg` 사진을 `src="/images/cafe.jpg"` 로 쓰고, `width`·`height`를 꼭 넣는다 (다른 웹사이트 사진은 `remotePatterns` 허락이 따로 필요하다)
- [ ] `title.template`의 `%s` 자리에 무엇이 들어가는지 안다
- [ ] `find` 결과가 `Project` 또는 `undefined` 인 이유와, `notFound()` 뒤에 `project` 가 좁혀지는 이유를 말할 수 있다
- [ ] 필터 값을 `useState` 대신 주소(`?tag=`)에 담고 `await props.searchParams` 로 꺼낼 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

Day 21에 GitHub 연결(`remote add`, `push -u`)을 끝냈으니, 오늘부터는 세 줄이면 돼요. `next-portfolio` 터미널에서:
```bash
git add .
git commit -m "feat: 프로젝트 상세 페이지(동적 라우트)와 이미지·글꼴·메타데이터"
git push
```
과제까지 했다면 한 번 더:
```bash
git add .
git commit -m "feat: 태그·목록으로 링크·홈 대표 작업 추가"
git push
```
GitHub 저장소에서 `app/projects/[slug]/page.tsx`와 `data/projects.ts`, `types.ts` 가 보이면 끝!

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 만든 페이지에는 `useState` 가 하나도 없었죠? 태그 필터도 주소에 담았으니까요. 다음 시간에는 Day 16의 **상품 목록 앱**을 Next.js로 옮기면서, 데이터를 읽는 **서버 컴포넌트**와 좋아요·필터처럼 클릭에 반응하는 **클라이언트 컴포넌트(`'use client'`)** 를 나눠 써 봐요.
