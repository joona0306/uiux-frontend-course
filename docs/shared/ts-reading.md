# 실무 TypeScript 읽기 사전

> React·Next.js 코드(팀 프로젝트, AI가 준 코드, Figma Make가 만든 코드)에서 처음 보는 표기를 만나면 여기서 찾아보세요.
> **TypeScript = JavaScript + 타입(값의 모양 설명서).** 타입 부분은 실행할 때 지워져요. 그래서 "타입을 지우면 남는 것"이 우리가 JS 단원에서 배운 코드예요.
> 오른쪽 "배우는 회차"에서 직접 써 보고, 나머지는 읽을 수만 있으면 충분해요.

## 1. 기본 표기

| 표기 | 읽는 법 | 예 | 배우는 회차 |
|---|---|---|---|
| `: string` `: number` `: boolean` | "이 값은 글자 / 숫자 / 참거짓" | `let name: string = '린넨 셔츠'` | Day 11 |
| (타입을 안 적음) | **추론** — TS가 처음값을 보고 알아서 정함 | `const price = 39000` → number | Day 11 |
| `string[]` / `Array<string>` | 글자들의 배열 (두 표기는 같은 뜻) | `tags: string[]` | Day 14 |
| `type 이름 = { … }` | 객체의 모양에 이름 붙이기 | `type Product = { id: number; name: string }` | Day 12 |
| `interface 이름 { … }` | `type` 과 거의 같은 일. 실무에서 아주 많이 봐요 | `interface ButtonProps { label: string }` | Day 12 Step 5·Day 15a Step 1 에서 직접, Day 26 `extends` |
| `이름?:` | **있어도 되고 없어도 되는** 값 (선택) | `size?: 'md' \| 'sm'` | Day 12 |
| `A \| B` | **A 또는 B** (유니언) | `variant: 'primary' \| 'secondary'` — Figma Variant와 같아요 | Day 12 |
| `null` · `undefined` 포함 | "없을 수도 있음" | `Product \| null` | Day 16 |
| `(a: string) => void` | 함수의 모양: 글자를 받고, 돌려주는 값 없음 | `onAdd: (text: string) => void` | Day 13·15 |
| `Promise<T>` | 나중에(비동기로) T가 옴 | `async function load(): Promise<Product[]>` | Day 16 |
| `<T>` (꺾쇠) | **제네릭** — "안에 들어갈 타입"을 따로 알려 줌 | `useState<Product[]>([])` | Day 16 |

## 2. 객체·타입 다루기

| 표기 | 읽는 법 | 예 |
|---|---|---|
| `extends` | 다른 타입을 **이어받아** 더 붙이기 | `interface ButtonProps extends ComponentProps<'button'> { variant: … }` |
| `A & B` | A와 B를 **합친** 모양 | `type Props = BaseProps & { size: 'md' }` |
| `Record<K, V>` | K를 열쇠로, V를 값으로 가진 객체 | `Record<Category, string>` = `{ 상의: string; 하의: string; … }` |
| `Partial<T>` | T의 모든 칸을 선택(?)으로 | 수정 폼 값 |
| `Omit<T, 'id'>` | T에서 `id` 칸만 뺀 모양 | 새로 만들 상품(아직 id 없음) |
| `Pick<T, 'name' \| 'price'>` | T에서 고른 칸만 | |
| `readonly` / `Readonly<T>` | 바꾸지 말라는 표시 | `Readonly<{ children: ReactNode }>` (Next 템플릿) |
| `keyof T` | T의 칸 이름들 (`'id' \| 'name' \| …`) | |
| `typeof 값` | 그 값의 타입을 가져오기 | `keyof typeof styles` |
| `import type { … }` | **타입만** 가져오기 (실행 코드에는 안 남음) | `import type { Product } from './types'` |
| `export type` | 다른 파일이 쓰게 타입을 내보내기 | |

## 3. 조심해서 읽어야 하는 표기 (AI 코드에서 특히 확인)

| 표기 | 뜻 | 왜 조심하나 |
|---|---|---|
| `값!` | "이건 절대 null 아님"이라고 **우기기** (non-null) | 틀리면 실행 중에 터져요. `if (!값) return` 처럼 확인하는 쪽이 안전 |
| `값 as 타입` | "이 값은 이 타입이라고 치자" (**단언**) | 검사가 아니라 약속. 서버 데이터가 다르면 TS도 못 잡아요 |
| `any` | **타입 검사를 끔** | AI 코드에 많아요. 보이면 실제 타입으로 바꿀 수 있는지 확인 |
| `unknown` | "모르는 값" — 쓰기 전에 확인을 강제 | `catch (error)` 의 error는 unknown |
| `// @ts-ignore` · `// @ts-expect-error` | 다음 줄 오류를 무시 | 오류를 숨긴 것. 이유가 적혀 있는지 확인 |
| `?.` | 있으면 꺼내고, 없으면 `undefined` | `product?.name` |
| `??` | 왼쪽이 null/undefined면 오른쪽 | `size ?? 'md'` |
| `satisfies` | 타입에 맞는지 **검사만** 하고 값의 자세한 모양은 유지 | `const config = { … } satisfies NextConfig` |

## 4. React에서 자주 보는 타입

| 표기 | 뜻 | 배우는 회차 |
|---|---|---|
| `ReactNode` | JSX에 넣을 수 있는 모든 것 (글자, 태그, 컴포넌트) | Day 12 `children` |
| `ComponentProps<'button'>` | `<button>` 이 받는 모든 속성(`onClick`, `disabled`, `type` …) | Day 26 |
| `ChangeEvent<HTMLInputElement>` | input 값이 바뀔 때의 이벤트 | Day 15 |
| `SubmitEvent<HTMLFormElement>` | 폼을 보낼 때의 이벤트 (@types/react 19.3 기준) | Day 15 |
| `FormEvent<HTMLFormElement>` | 같은 뜻의 예전 표기 — @types/react 19.3에서 `@deprecated`(사용 중단 예정) 표시. 실무·옛 코드에서 아주 많이 봐요 | Day 15 |
| `MouseEvent<HTMLButtonElement>` | 버튼 클릭 이벤트 | Day 13 |
| `KeyboardEvent` | 키 이벤트 | R01 |
| `useRef<HTMLDivElement>(null)` | DOM 요소를 가리키는 ref | R01 |
| `Dispatch<SetStateAction<T>>` | `setState` 함수의 타입 (props로 넘길 때 보임) | Day 13 읽기 |
| `React.FC<Props>` | 옛 코드에서 자주 보던 컴포넌트 타입 표기 | Day 12 읽기 |

## 5. Next.js에서 자주 보는 타입

| 표기 | 뜻 | 배우는 회차 |
|---|---|---|
| `Metadata` | 페이지 제목·설명 | Day 21 |
| `LayoutProps<'/'>` / `{ children }: { children: ReactNode }` | 레이아웃이 받는 값 (두 표기 다 실무에서 봐요) | Day 21 |
| `PageProps<'/projects/[slug]'>` | 그 주소의 페이지가 받는 값 | Day 22 |
| `{ params }: { params: Promise<{ slug: string }> }` | 위와 같은 뜻을 직접 적은 형태 | Day 22 읽기 |
| `NextConfig` | `next.config.ts` 설정 모양 | Day 21 |

## 6. 오류 메시지 읽는 법

```
src/ProductCard.tsx(12,7): error TS2322: Type 'string' is not assignable to type 'number'.
└ 파일       └ 줄,칸        └ 오류 번호   └ "string 을 number 자리에 넣을 수 없어요"
```
- **파일과 줄**부터 봐요. 그 줄에서 어떤 값이 어떤 자리에 들어가는지 찾아요.
- 자주 보는 것: `TS2322`(타입이 안 맞음) · `TS2339`(그런 속성 없음 — 오타 의심) · `TS18047`/`TS2531`(null일 수 있음) · `TS7006`(매개변수 타입이 없음, 암시적 any) · `TS2741`(필수 props가 빠짐).
