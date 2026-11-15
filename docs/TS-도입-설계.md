# TypeScript 도입 설계 (2026-11-15, 앤디 결정)

## 결정
- **JavaScript 기초(01-javascript, 과정 30~48일)는 Vanilla JS 그대로**. 브라우저에서 바로 실행되고, 배우는 내용(변수·배열·함수·DOM·fetch)은 TypeScript에서도 그대로 쓴다.
- **React(Day 11, 과정 49일~)·Next.js·Figma→코드·실무 준비(R)·팀 프로젝트는 처음부터 TypeScript**. 같은 코드를 JS·TS 두 모양으로 보여 주지 않는다(혼란 방지).
- **목표 수준: "실무 코드를 만나면 읽을 수 있다."** 실무에서 자주 보는 표기(`interface`, 제네릭, `Record`, `Omit`, `satisfies`, `PageProps` 등)를 **따로 읽기 상자로 떼지 않고, 그 회차에 만드는 프로젝트 코드 안에서 직접 써 본다**(앤디 결정, 2026-11-15). 쓰는 이유가 자연스러운 자리에 넣고, 그 Step의 뜯어보기에서 설명한다. `docs/shared/ts-reading.md` 는 따로 공부하는 자료가 아니라, 처음 보는 표기를 찾아보는 **사전**으로만 쓴다.

## 실제로 확인한 도구 기준 (2026-11-15, 새로 만들어 확인)
| 도구 | 만드는 명령 | 확인한 내용 |
|---|---|---|
| Vite 8.3 + React 19.3 | `npm create vite@latest 이름 -- --template react-ts` | `.tsx`/`.ts`, TypeScript **7.0.2**, `tsconfig.json`(references) + `tsconfig.app.json` + `tsconfig.node.json`, `vite.config.ts`. 엄격 검사(strict)가 기본으로 켜짐(암시적 any·null 가능성 오류 확인). `verbatimModuleSyntax: true` → 타입만 가져올 때 **`import type`** 필수. `erasableSyntaxOnly: true` → `enum`·`namespace` 못 씀. `noUnusedLocals/Parameters: true`. `npm run build` = `tsc -b && vite build`(타입 검사 먼저). lint = `oxlint`(react·typescript 플러그인). `main.tsx` 에 `document.getElementById('root')!` |
| Next.js 16.4.6 | `npx create-next-app@latest 이름 --ts --tailwind --eslint --app --no-src-dir --no-react-compiler --no-cache-components --import-alias "@/*" --no-agents-md --use-npm` | TypeScript **5.9.3**, `strict: true`, `next.config.ts`(`import type { NextConfig } from "next"`), `app/layout.tsx` 에 `export const metadata: Metadata`, `RootLayout({ children }: LayoutProps<"/">)`. 동적 페이지는 `PageProps<'/projects/[slug]'>` 와 `await props.params` 로 빌드 확인. eslint는 `eslint-config-next/typescript` 포함 |

> 버전·기본값은 바뀔 수 있다. 자료를 고칠 때는 위처럼 **새로 만들어 보고** 맞춘다.

## 작성 규칙 (모든 단원 공통)
1. **파일 확장자**: JSX가 있으면 `.tsx`, 없으면 `.ts`. `main.jsx`→`main.tsx`, `App.jsx`→`App.tsx`, `next.config.mjs`→`next.config.ts`.
2. **props 타입**: 컴포넌트 바로 위에 `type 컴포넌트이름Props = { ... }`, 함수는 `function ProductCard({ name, price }: ProductCardProps)`. 기본은 `type`. `interface` 는 Day 12 Step 5(children 받기)에서 처음 직접 쳐 보고, Day 15a Step 1에서 한 번 더 쓰며, Day 26 `extends` 로 이어진다. 읽기 상자로만 두지 않는다.
3. **React 타입 가져오기**: `React.ReactNode` 처럼 전역 이름을 쓰지 않고 `import type { ReactNode, ChangeEvent } from 'react'` (verbatimModuleSyntax 때문에 `import type`).
4. **공통 데이터 타입**: `docs/shared/types.ts` 의 `Category`·`Product`·`Project` 를 그대로 복사해 Vite는 `src/types.ts`, Next는 `types.ts`(루트, `@/types` 로 가져오기)에 둔다. 이름·필드를 바꾸지 않는다.
5. **데이터**: `products.json` 은 그대로 쓰고(단, JSON을 `import` 하면 `category` 가 `string` 으로 읽혀 `Product[]` 에 넣을 때 TS2322가 나므로, import 해서 쓰는 회차는 `data/products.ts`(`products: Product[]`)로 둔다 — Day 14에서 확인), 읽어 온 값에 타입을 붙인다(`const products: Product[] = await res.json()` — "검사가 아니라 약속"임을 설명). 포트폴리오 데이터는 `docs/shared/projects.ts`(`projects: Project[]`).
6. **이벤트**: 처음엔 JSX 안에 바로 쓰는 화살표 함수(타입 추론)로 쓰고, 함수를 밖으로 뺄 때 `ChangeEvent<HTMLInputElement>`·`SubmitEvent<HTMLFormElement>`·`MouseEvent<HTMLButtonElement>` 를 직접 쓴다(설치된 @types/react 19.3.0에서 `FormEvent` 는 `@deprecated` — 2026-11-15 확인. 실무·옛 코드의 `FormEvent` 는 같은 뜻이라고 한 줄로 알려 준다).
7. **state**: 처음값으로 알 수 있으면 추론(`useState(0)`), 빈 배열·null 로 시작하면 꼭 적는다(`useState<Product[]>([])`, `useState<Product | null>(null)`).
8. **`!`(non-null) 와 `as`**: 직접 쓰는 곳은 템플릿의 `getElementById('root')!` 한 곳 정도. 나머지는 읽기 상자에서 "왜 위험한지"와 함께 설명. 대신 `if (!x) return` 같은 좁히기(narrowing)를 직접 쓴다.
9. **빌드·검사**: 따라 치기 확인은 `npm run dev` 로, 회차 끝 확인은 **`npm run build`(Vite는 타입 검사 포함)** 와 `npm run lint`. Next는 `npm run build` 가 타입 검사를 한다.
10. **오류 읽기**: TS 오류 첫 등장(Day 11)에서 "파일(줄,칸): error TS번호: 설명" 읽는 법을 가르치고, 회차마다 `💥 일부러 틀려 보기` 중 하나는 타입 오류로 한다.
11. **AI·Figma Make 코드**: Figma Make·AI가 주는 코드가 TypeScript라는 점을 회차 안에서 연결한다(특히 Day 26, R03).

## 회차별 TypeScript 개념 지도
두 열 모두 **그 회차 프로젝트 코드에 실제로 들어간다**. "기본" = 처음 배우는 표기, "실무 표기" = 실무 코드에서 자주 보는 표기를 그 회차 코드의 자연스러운 자리에 넣어 직접 쓰는 것. 따로 떼어 낸 읽기 상자는 만들지 않는다. 실무 코드에는 있지만 우리 코드에 넣기 어색한 표기(`React.FC`, 다른 템플릿의 `Readonly<…>` 등)는 그 Step 뜯어보기에 "다른 코드에서는 이렇게도 써요" 한 줄로만 덧붙인다.

| 회차 | 기본 (직접 씀) | 실무 표기 (프로젝트 코드에 넣어 직접 씀) |
|---|---|---|
| Day 11 React 시작 | `.tsx`, 타입 표기 `: string`/`: number`, 추론, TS 오류 메시지 읽기, `npm run build` 의 `tsc -b` | `getElementById('root')!` 의 `!` |
| Day 12 컴포넌트·props | `type Props`, 선택 `?`, 문자열 리터럴 유니언 `'primary' \| 'secondary'`(Figma 속성 F04와 연결), `children: ReactNode`, `import type` | `interface Props {}`, `React.FC`(옛 코드), 기본값 `= 'md'` |
| Day 13 state·이벤트 | `useState` 추론, `useState<string[]>`, 이벤트 함수 밖으로 뺄 때 `MouseEvent<HTMLButtonElement>`, 함수 타입 props `onClick: () => void` | `Dispatch<SetStateAction<number>>`(setter 타입) |
| Day 14 조건·목록 | `Product[]`, `Category` 유니언 state, `map` 추론, `Product` 타입 파일 `src/types.ts` | `Array<Product>`, `readonly`, `Record<Category, string>` |
| Day 15 폼 | `ChangeEvent<HTMLInputElement>`, `SubmitEvent<HTMLFormElement>`, 폼 값 객체 타입, 끌어올린 state의 함수 props 타입 `onAdd: (text: string) => void` | `Partial<T>`, `Omit<T, 'id'>` |
| Day 15a 복습 | 위 내용 복습 | 실무 코드 한 덩어리 읽기 |
| Day 16 useEffect·fetch | `useState<Product[]>([])`, `Product \| null`, `async`·`Promise<Product[]>`, `try/catch` 의 `unknown` | `as Product[]` 와 검증하지 않는 위험, `?.`·`??` |
| Day 16a 실습 | 적용 | — |
| Day 17 Router | `useParams()` 의 `string \| undefined` 좁히기, `Number(id)` 변환 | 라우터 타입 정의 읽기 |
| Day 18 CSS Modules | `styles.card` (Vite `vite/client` 타입) | `*.module.css` 타입 선언 |
| Day 19 Tailwind | `Record<Variant, string>` 로 class 묶음 | `clsx` 류 코드 |
| Day 19a 복습·점검 | 복습 | — |
| Day 20 포트폴리오 | `Project` 타입, `projects: Project[]` | — |
| Day 21 Next 시작 | `--ts`, `Metadata`, `LayoutProps<'/'>` / `{ children }: { children: ReactNode }`, `next.config.ts` | `Readonly<{ children: React.ReactNode }>`(다른 템플릿) |
| Day 22 동적 라우트 | `PageProps<'/projects/[slug]'>`, `await props.params`, `generateStaticParams` 반환 모양, `notFound()` 좁히기 | `{ params }: { params: Promise<{ slug: string }> }`(직접 적은 형태) |
| Day 23 서버·클라이언트 | `'use client'` 컴포넌트 props 타입, 서버에서 넘기는 데이터 타입 | `satisfies` |
| Day 24 배포 | 배포 빌드에서 타입 오류로 실패하는 경우 읽기 | — |
| Day 24a·24b | 복습·적용 | — |
| Day 25 Figma→코드 ① | 토큰은 CSS라 TS 변화 적음. 컴포넌트 props 타입 | — |
| Day 26 Figma→코드 ② | `interface ButtonProps extends ComponentProps<'button'>`, Figma Variants → 유니언 타입, 기본값 | Figma Make·AI가 만드는 것과 같은 모양의 컴포넌트를 학생이 직접 완성(interface·extends·유니언·선택·기본값·className 합치기) |
| R01 인터랙션 | `useRef<HTMLDivElement>(null)`, `KeyboardEvent` | 이벤트 리스너 타입 |
| R02 품질 | ESLint TS 규칙 경고 읽기 | — |
| R03 AI 코딩 | AI가 준 TS 코드 검증(타입 오류·`any`·`as` 찾기) | `any` 남용 |
| R04 분석 | `window.gtag` 전역 타입 선언(`declare global`) | `declare` |
| R05·프로젝트 | 스타터가 TS | — |

## 학생용 자료
- `docs/shared/ts-reading.md` — **실무 TS 읽기 사전**. 위 표기를 한곳에 모아, 처음 보는 표기를 찾아보는 용도(따로 수업하지 않음).

## 바꾸지 않는 것
- 01-javascript(Vanilla), 00-web, 00-figma-ux, 02-git 은 그대로.
- 브레이크포인트·토큰·이미지·데이터 값 등 기존 공통 약속은 그대로.

## 함께 반영: 전역 상태 — "이 값은 어디에 둘까" (2026-11-15, 앤디 결정)
TS 전환 때 같은 회차에서 함께 반영한다. 109일은 늘리지 않는다.

| 회차 | 내용 | TS |
|---|---|---|
| Day 15 | 층이 깊어지면 `children` 으로 넘겨 층 줄이기 (Step 1개, 약 20분) | `children: ReactNode` |
| Day 17 ⭐ | 페이지가 나뉘며 헤더에 장바구니 개수가 필요해짐 → props로 내려보내 보기(불편 체감) → **Context**로 해결: `CartProvider` + `useCart` | `createContext<CartContextValue \| null>(null)` + null이면 throw 하는 훅 |
| Day 19a | Context 복습 + "모달·한 화면 안 여러 단계 폼은 `useState` 로 충분" 구분 연습 + **Zustand** 로 같은 장바구니를 `create` 로 짧게 만들어 비교 (실무에서 알아보는 수준) | `create<CartState>()(…)` (설치 버전으로 문법 확인) |
| Day 22 | 카테고리 필터를 `useState` → URL `?category=` 로, 서버 페이지에서 `await searchParams` | `PageProps` 의 `searchParams` |
| Day 23 | Context Provider를 `'use client'` 로 만들어 layout 에서 `{children}` 만 감싸기 + 찜 개수 헤더 표시. 회차 끝 정리표: 서버 데이터→서버 컴포넌트 / 공유·북마크될 화면 상태→URL / 한 화면 값→useState / 여러 페이지가 쓰는 브라우저 값(DB 없는 장바구니·찜, 테마, 전역 알림)→Context / 크고 자주 바뀌면→Zustand 등 | |
| Day 24a·24b | 기존 searchParams 내용을 Day 22 방식과 맞추기 | |
| 팀 스타터 | `CartProvider`(Context) 예시 + README 구조 설명 (Zustand는 넣지 않음) | |

확인된 사실(다른 세션이 공식 문서로 확인, 2026-11-15): react.dev — Context는 prop drilling 해결용이고 쓰기 전에 ① props ② children으로 층 줄이기를 먼저 권함(예: 테마, 현재 계정, reducer+context). Next.js — Context는 서버 컴포넌트에서 못 씀, `'use client'` Provider를 만들어 layout 등에서 `{children}` 만 감싸고 가능한 안쪽에 둠. 검색·필터는 URL 권장. 페이지 `searchParams` 는 Promise라 `await`, 레이아웃은 searchParams를 못 받음, 클라이언트 `useSearchParams` 는 정적 페이지에서 `<Suspense>` 없으면 빌드 실패. Zustand 5.1.0 — Next App Router에서는 `createStore`(zustand/vanilla)+Context Provider+훅으로 요청별 스토어, RSC에서 읽기·쓰기 금지(공식 안내에 "곧 업데이트" 공지). npm 주간 내려받기(2026-11-15): zustand 약 9,180만, redux 6,530만, RTK 4,910만, jotai 970만.

주의: 모달 열림·여러 단계 폼은 대부분 useState나 URL로 충분하다(전역이 필요한 예로 들지 않는다). "Next에 브라우저 전역 상태 기능이 따로 없다"는 공식 문구가 아니라 추론이므로 단정하지 않는다. Suspense 규칙·Zustand TS 문법은 실제 빌드로 확인한다.
