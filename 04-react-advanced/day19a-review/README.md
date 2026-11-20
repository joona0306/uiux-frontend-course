# React 복습 ② Router·스타일링

> 📅 과정 119~120일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 66분 · 훈련생 실습 총 334분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 17~19에서 `my-shop` 에 **페이지**(React Router)를 붙이고, **스타일**을 CSS Modules와 Tailwind로 두 번 정리했어요. 오늘은 그 세 가지를 **표 한 장**으로 다시 보고, 결과를 맞혀 보는 문제를 푼 뒤, 작은 카탈로그 앱을 **처음부터** 만들어요.
> 내일(Day 20)은 포트폴리오 사이트를 **혼자** 처음부터 만드는 날이에요. 오늘이 그 리허설이에요. 설치부터 라우트·반응형까지 한 번에 손에 익혀 둬요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.

> 📘 처음 보는 TypeScript 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 코드만 보고 "이 주소에서 어떤 화면이 나올지, 어떤 class가 붙을지" 먼저 말할 수 있다.
- [ ] Vite 프로젝트에 React Router와 Tailwind를 **혼자** 설치하고, 목록 → 상세(`/products/:id`) → 404 구조를 만들 수 있다.
- [ ] Tailwind 반응형 grid와 CSS Module 조건부 class를 한 프로젝트에서 함께 쓸 수 있다.
- [ ] 값마다 `useState` / props / Context 중 어디에 둘지 고르고, 같은 장바구니를 Zustand로 만든 코드를 읽을 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

대부분 **이미 배운 말**이에요. 바로 설명이 안 되는 줄에 표시하고 그 회차 README를 다시 보세요.

| 용어 | 쉬운 뜻 | 처음 배운 곳 |
|---|---|---|
| 라우트 (Route) | "이 주소면 이 화면" 짝. `<Route path="/about" element={<AboutPage />} />` | Day 17 |
| `Link` / `NavLink` | 새로고침 없이 이동하는 링크 / 지금 주소면 `active` 가 붙는 링크 | Day 17 |
| 레이아웃 + `Outlet` | 모든 페이지에 같은 틀, 가운데 빈자리에 페이지가 들어옴 | Day 17 |
| 동적 경로 `:id` / `useParams` | 아무 값이나 들어오는 주소 자리 / 그 값을 꺼내는 훅. 값의 타입은 `string \| undefined` | Day 17 |
| Context / Provider | props 없이 안쪽 어디서든 값을 꺼내 쓰는 통로 / 그 통로에 값을 넣어 나눠 주는 컴포넌트 (`CartProvider` + `useCart`) | Day 17 |
| Zustand (주스탄트) | Context처럼 여러 컴포넌트가 같은 값을 쓰게 해 주는 작은 라이브러리. Provider 없이 `create` 로 저장소를 만들어요 | 오늘 |
| CSS Modules | `이름.module.css`. class 이름이 그 파일 전용이 돼요. `styles.이름` 으로 써요 | Day 18 |
| 조건부 class | 조건에 따라 class를 붙였다 뗐다. `` `${styles.a} ${styles.b}` `` | Day 18 |
| 유틸리티 클래스 | `p-4`, `bg-white` 처럼 **한 가지 일만** 하는 Tailwind class. 간격 숫자 = px ÷ 4 | Day 19 |
| 브레이크포인트 | `sm` 640px · `md` 768px · `lg` 1024px **이상**에서 적용 (모바일 우선) | Day 19 |
| `grid` / `grid-cols-2` | 칸을 나눠 배치하는 CSS Grid. `grid-cols-숫자` = 한 줄에 몇 칸 | 오늘 (CSS Grid 는 웹 기초에서) |
| `data/products.ts` | `export const products: Product[] = [...]` — 상품 8개를 타입과 함께 담은 파일. fetch 없이 `import { products } from ...` 로 바로 써요 (JSON을 그대로 import 하면 `category` 가 그냥 `string` 이 돼서 `Product` 와 안 맞아요) | Day 14 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

1. 오늘 프로젝트는 **새로** 만들어요. `my-shop` 이 들어 있는 `react-basic` 폴더를 VS Code로 엽니다. (Git 저장소가 **아닌** 폴더여야 해요. `my-shop` **안**에서 만들면 안 돼요.)
2. `node -v` 로 `v22.22.0` 이상인지 확인해요. (Day 17)
3. 강의 자료 `04-react-advanced/day19a-review/` 를 옆에 열어 두세요. `examples/`(오늘 완성본), `exercises/`(과제), `solutions/`(정답)가 있어요.

```
react-basic/
├─ my-shop/          ← Day 16~19 (오늘은 건드리지 않아요)
└─ review-shop/      ← 오늘 Step 1에서 만들어요
   ├─ public/images/        상품 사진 8장
   └─ src/
      ├─ components/  Layout.tsx, ProductCard.tsx, PriceTag.tsx, PriceTag.module.css
      ├─ data/        products.ts
      ├─ pages/       HomePage.tsx, AboutPage.tsx, ProductDetailPage.tsx, NotFoundPage.tsx
      ├─ store/       cartStore.ts   (Step 7, Zustand)
      ├─ App.tsx  index.css  main.tsx  types.ts  utils.ts
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 한눈에 보는 Day 17~19

> ⏱ [첫날 1교시] 강사 설명 12분

| 하고 싶은 것 | 쓰는 모양 | 배운 곳 | ✔/✘ |
|---|---|---|---|
| 라우터 켜기 | `main.tsx` 에서 `<BrowserRouter><App /></BrowserRouter>` | Day 17 Step 2 | |
| 주소 → 페이지 | `<Routes>` 안에 `<Route path="/about" element={<AboutPage />} />` | Day 17 Step 4 | |
| 앱 안에서 이동 | `<Link to="/about">` (`<a href>` 는 새로 불러와서 state가 사라져요) | Day 17 Step 5 | |
| 모든 페이지에 헤더 | `<Route element={<Layout />}>` 로 감싸고 Layout 안에 `<Outlet />` | Day 17 Step 6 | |
| 지금 메뉴 표시 | `<NavLink className={({ isActive }) => ...}>` | Day 17·18 | |
| 상세 페이지 | `path="/products/:id"` + `const { id } = useParams<'id'>();` + `Number(id)` | Day 17 Step 8·9 | |
| 404 | `<Route path="*" element={<NotFoundPage />} />` (맨 아래) | Day 17 Step 11 | |
| 여러 페이지가 쓰는 값 | `createContext<CartContextValue \| null>(null)` + `CartProvider` + `useCart()` | Day 17 Step 13~15 | |
| 그 파일 전용 CSS | `import styles from './X.module.css';` → `className={styles.card}` | Day 18 | |
| class 두 개 / 조건부 | `` `${styles.likeBtn} ${styles.liked}` `` / `조건 ? A : B` | Day 18 Step 4·5 | |
| Tailwind 설치 | `npm install tailwindcss @tailwindcss/vite` → `vite.config.ts` 에 `tailwindcss()` → `@import "tailwindcss";` | Day 19 Step 1·2 | |
| Figma 수치 → class | 16px → `p-4`, 220px → `w-55`, 없는 값 → `text-[28px]` | Day 19 Step 3 | |
| 마우스 올리면 | `hover:shadow-md`, `transition` | Day 19 Step 5 | |
| 상태별 class 묶음 | `Record<FilterVariant, string>` | Day 19 Step 6 | |
| 조건부 Tailwind | **바뀌는 class만** 둘 중 하나: `liked ? 'bg-red-100' : 'bg-white/90'` | Day 19 Step 6 | |
| 반응형 | 접두사 없음 = 모바일부터, `sm:` `md:` `lg:` = 그 너비 **이상** | Day 19 Step 7 | |

---

## 2. 손으로 풀어 보는 문제

> ⏱ [첫날 1~2교시] 훈련생 실습 37분

⏱ 바로 아래 본문 — 훈련생 실습 7분

코드는 **읽기만 하세요.** 답을 공책에 적은 다음 정답을 여세요.

아래 문제 1~4는 이 라우트를 기준으로 해요.
```tsx
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<ProductListPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/products/:id" element={<ProductDetailPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

### 🤔 예상해 보기 — 문제 1. 어느 페이지가 나올까?

⏱ 훈련생 실습 3분

주소창에 차례로 치면 각각 어느 페이지 컴포넌트가 그려질까요?
① `/about` ② `/products/5` ③ `/products/abc` ④ `/products/5/review` ⑤ `/About`

<details>
<summary>정답 보기</summary>

① AboutPage ② ProductDetailPage (`id` = `'5'`) ③ ProductDetailPage (`id` = `'abc'` — `:id` 자리에는 아무 글자나 들어와요. 그래서 상세 페이지 안에서 "상품을 찾을 수 없어요"를 처리해요) ④ NotFoundPage (`:id` 뒤에 한 칸이 더 있어서 맞는 Route가 없어요) ⑤ AboutPage — React Router는 기본으로 대소문자를 구분하지 않아요. 그래도 주소는 소문자로 통일하는 게 좋아요.
</details>

### 🤔 예상해 보기 — 문제 2. 문자열 '3' 과 숫자 3

⏱ 훈련생 실습 3분

`/products/3` 에서 아래 코드의 `product` 는?
```tsx
const { id } = useParams<'id'>();
const product = products.find((item) => item.id === id);
```

<details>
<summary>정답 보기</summary>

`undefined`. `useParams()` 는 `{ id: '3' }`(문자열)을 주고, 데이터의 `id` 는 숫자 `3` 이라 `===` 로 같지 않아요. 사실 TS가 먼저 `error TS2367: This comparison appears to be unintentional because the types 'number' and 'string | undefined' have no overlap.` 로 알려 줘요. `item.id === Number(id)` 로 고쳐요. (Day 17 틀려 보기)
</details>

### 🤔 예상해 보기 — 문제 3. 메뉴 굵기

⏱ 훈련생 실습 2분

```tsx
<NavLink to="/">상품</NavLink>
<NavLink to="/about">소개</NavLink>
<NavLink to="/products">전체 상품</NavLink>
<NavLink to="/products" end>전체(정확히)</NavLink>
```
주소가 `/products/3` 일 때 `active` class가 붙는 링크는 어느 것일까요?

<details>
<summary>정답 보기</summary>

`전체 상품` **하나**예요. `to="/products"` 는 주소가 `/products` 로 **시작**하면 active예요. `end` 를 붙이면 **정확히 같을 때만** active라 `/products/3` 에서는 꺼져요. `to="/"` 는 모든 주소가 `/` 로 시작하는데도 늘 켜지지 않도록 React Router가 **정확히 `/` 일 때만** active로 처리해요. (reactrouter.com NavLink 문서의 `end` 설명)
</details>

### 🤔 예상해 보기 — 문제 4. `<a>` 와 `<Link>`

⏱ 훈련생 실습 2분

목록에서 하트를 3개 누른 뒤, 메뉴의 `소개` → `상품` 으로 돌아왔어요. 메뉴가 ① `<NavLink to="/about">` 일 때와 ② `<a href="/about">` 일 때 하트는 각각 어떻게 될까요?

<details>
<summary>정답 보기</summary>

① 그대로 3개 ♥ ② 모두 ♡ 로 돌아가요. `<a>` 는 페이지를 **통째로 새로** 불러와서 state가 처음 값으로 돌아가요. 앱 안 이동은 늘 `Link`/`NavLink`. (Day 17 Step 7)
</details>

### 🤔 예상해 보기 — 문제 5. CSS Module 오타

⏱ 훈련생 실습 2분

```tsx
import styles from './Card.module.css';   // 안에 .productName { color: crimson; }
<span className={styles.productNmae}>린넨 셔츠</span>
```
저장하면 오류가 날까요? 화면은?

<details>
<summary>정답 보기</summary>

**오류는 안 나요.** 빨간색만 사라져요. 표(`styles`)에 없는 이름이라 `undefined` 가 되어 class가 **아무것도 안 붙어요.** 스타일이 갑자기 사라지면 F12 → Elements에서 class가 붙었는지부터 봐요. (Day 18 틀려 보기)
</details>

### 🤔 예상해 보기 — 문제 6. 띄어쓰기 하나

⏱ 훈련생 실습 2분

```tsx
className={`${styles.likeBtn}${styles.liked}`}
```
버튼에 붙는 class는 몇 개일까요?

<details>
<summary>정답 보기</summary>

**한 덩어리 1개**예요 (`_likeBtn_..._liked_...` 처럼). 가운데 띄어쓰기가 없어서 두 이름이 붙어 버렸고, 그런 class는 CSS에 없으니 모양이 다 사라져요. `` `${styles.likeBtn} ${styles.liked}` `` (Day 18)
</details>

### 🤔 예상해 보기 — 문제 7. Figma 수치 → Tailwind

⏱ 훈련생 실습 3분

디자이너가 준 카드 수치예요. 알맞은 class를 적어 보세요.
안쪽 여백 16px · 아래 바깥 여백 8px · 모서리 12px · 글자 14px · 너비 220px · 굵게

<details>
<summary>정답 보기</summary>

`p-4 mb-2 rounded-xl text-sm w-55 font-bold`
간격·크기 숫자는 **px ÷ 4** 예요. Tailwind 기본 테마의 `--spacing` 이 `0.25rem`(= 4px)이고, `p-4` 는 `calc(var(--spacing) * 4)` = 16px 이에요. (tailwindcss.com padding·theme 문서) 글자 크기는 이름표(`text-sm` = 14px), 모서리도 이름표(`rounded-xl` = 12px).
</details>

### 🤔 예상해 보기 — 문제 8. 모바일 우선

⏱ 훈련생 실습 2분

```tsx
<li className="w-full sm:w-55 md:w-60">
```
화면 너비가 ① 375px ② 700px ③ 1280px 일 때 카드 너비는?

<details>
<summary>정답 보기</summary>

① `w-full`(꽉 채우기) ② 220px (640 이상이라 `sm:` 적용, 768 미만이라 `md:` 는 아직) ③ 240px (`md:` 가 `sm:` 를 덮어써요)
`sm:` 은 "작은 화면에서"가 아니라 "**640px 이상**에서"예요. 모바일 모양은 접두사 **없이** 써요. (tailwindcss.com Responsive design: "Don't think of `sm:` as meaning 'on small screens'")
</details>

### 🤔 예상해 보기 — 문제 9. 같이 붙이면 누가 이길까?

⏱ 훈련생 실습 2분

```tsx
<button className={`rounded-full bg-white ${liked ? 'bg-red-100' : ''}`}>
```
`liked` 가 `true` 일 때 배경은 흰색일까요, 연분홍일까요?

<details>
<summary>정답 보기</summary>

**class를 쓴 순서로는 알 수 없어요.** 같은 속성을 바꾸는 class 둘이 붙으면 **Tailwind가 만든 CSS 파일 안에서 나중에 나오는 쪽**이 이겨요. tailwindcss.com은 "충돌하는 class 두 개를 한 요소에 붙이지 말라"고 해요. 그래서 **바뀌는 class만 둘 중 하나로** 골라요: `` `rounded-full ${liked ? 'bg-red-100' : 'bg-white'}` `` (Day 19 Step 6)
</details>

### 🤔 예상해 보기 — 문제 10. class 이름 만들어 붙이기

⏱ 훈련생 실습 3분

```tsx
const color = isError ? 'red' : 'green';
<p className={`text-${color}-600`}>저장 결과</p>
```
글자가 빨강/초록으로 바뀔까요?

<details>
<summary>정답 보기</summary>

**안 바뀔 수 있어요.** Tailwind는 파일을 **글자 그대로** 훑어서 `text-red-600` 같은 **완성된 class 이름**을 찾아 CSS를 만들어요. `` `text-${color}-600` `` 처럼 조각을 이어 붙이면 그 이름이 파일에 없어서 CSS가 안 만들어져요. **완성된 이름을 통째로** 쓰세요: `isError ? 'text-red-600' : 'text-green-600'` (tailwindcss.com "Detecting classes in source files": Don't construct class names dynamically)
</details>

> 📝 **채점해 보기**: 10문제 중 몇 개? 틀린 문제의 "배운 곳"을 적어 두고, 아래 실습에서 같은 코드를 만나면 동그라미!


### 🤔 예상해 보기 — 문제 11. Context 훅의 `throw`

⏱ 훈련생 실습 3분

Day 17의 `useCart` 예요. `main.tsx` 에서 `<CartProvider>` 로 감싸는 걸 잊고 `Layout` 이 `useCart()` 를 부르면 어떻게 될까요? 그리고 `if (!context) { throw ... }` 세 줄이 **없다면** TS는 무엇을 알려 줄까요?
```ts
export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart는 CartProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}
```

<details>
<summary>정답 보기</summary>

Provider 밖에서는 `useContext` 가 처음값 `null` 을 줘요 → `throw` 가 실행돼 화면이 하얘지고 Console에 `useCart는 CartProvider 안에서만 쓸 수 있어요.` 가 보여요. "감싸는 걸 잊었다"를 바로 알 수 있죠.
세 줄이 없으면 `context` 의 타입이 `CartContextValue | null` 그대로라, 쓰는 곳에서 `error TS2339: Property 'cartIds' does not exist on type 'CartContextValue | null'.` 이 나요. `if (!context) throw` 가 `null` 을 걸러 주는 **좁히기**예요. (Day 17 Step 14)
</details>

### 🤔 예상해 보기 — 문제 12. 이 값은 어디에 둘까?

⏱ 훈련생 실습 3분

아래 값을 ㉠ 그 컴포넌트의 `useState` ㉡ 부모로 끌어올려 props ㉢ Context(또는 Zustand) 중 어디에 두면 좋을까요?
① 상세 페이지의 "사이즈 안내" 모달이 열렸는지 ② 회원가입 화면 안에서 1단계 → 2단계 → 3단계로 넘어가는 여러 단계 폼의 입력값 ③ 모든 페이지 머리글에 보이는 장바구니 개수 ④ 목록 페이지의 검색어 ⑤ 로그인한 사용자 이름(머리글·마이페이지·주문 페이지에서 씀)

<details>
<summary>정답 보기</summary>

① ㉠ — 그 화면 안에서만 열고 닫아요. 전역으로 올릴 이유가 없어요.
② ㉠ (또는 폼 컴포넌트에 두고 단계 컴포넌트에 ㉡) — 여러 단계여도 **한 화면 안**의 값이에요. "단계가 많다 = 전역"이 아니에요.
③ ㉢ — 서로 먼 여러 페이지·머리글이 같은 값을 써요. (Day 17)
④ ㉠ — 목록 페이지에서만 써요. (Day 17 Step 3에서 `ProductListPage` 로 옮겼죠) 공유하고 싶은 검색은 주소(`?q=`)에 두는 방법도 있어요 — Day 22에서 배워요.
⑤ ㉢ — 여러 페이지가 함께 쓰는 값이에요.
먼저 ㉠ → 필요하면 ㉡ → 그래도 여러 층을 내려보내야 할 때 ㉢ 순서로 생각해요. (react.dev 도 Context 전에 props와 `children` 을 먼저 써 보라고 권해요)
</details>

---

## 3. 작은 실습 — MY SHOP 카탈로그

> ⏱ [첫날 2교시~둘째 날 2교시] 강사 설명 총 30분 · 훈련생 실습 총 191분 (합계 221분)

### 개념 이해

⏱ 강사 설명 5분

`my-shop` 과 같은 상품 8개로, **페이지 4개짜리 카탈로그**를 처음부터 만들어요. 오늘은 복습이 목적이라 데이터를 `fetch` 하지 않고 JSON을 **바로 import** 해요. (그래서 불러오는 중·오류 상태가 없어요)

| 주소 | 페이지 | 쓰는 것 |
|---|---|---|
| `/` | HomePage | 상품 카드 grid (모바일 1칸 → `sm` 2칸 → `lg` 4칸) |
| `/about` | AboutPage | 글과 링크 |
| `/products/:id` | ProductDetailPage | `useParams` + `Number` + 못 찾았을 때 |
| `*` | NotFoundPage | 404 |

가격표만 **CSS Module** 로 만들어, Tailwind와 CSS Module을 한 프로젝트에서 함께 써 봐요. 5만 원 이상이면 검은 배지 모양이 돼요.

### ✍️ 따라 치기 — Step 1. 프로젝트 만들고 설치하기

⏱ 훈련생 실습 17분

① `react-basic` 폴더의 터미널에서 칩니다. (질문이 나오면 **Which linter to use?** → `Oxlint`, **Install with npm and start now?** → `No`)

```bash
npm create vite@latest review-shop -- --template react-ts
cd review-shop
npm install
npm i react-router
npm install tailwindcss @tailwindcss/vite
```

② VS Code **File → Open Folder…** 로 `review-shop` 을 엽니다.

③ `vite.config.ts` 에 Tailwind 플러그인을 넣어요. (Day 19 Step 1)

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'   // ← 새로 추가

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],          // ← tailwindcss() 추가
})
```

④ `src/App.tsx` 를 **먼저 전부 지우고 저장** → `src/App.css` 삭제. `src/index.css` 는 내용을 모두 지우고 칩니다.

```css
@import "tailwindcss";

body {
  margin: 0;
  font-family: 'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  background: #f5f5f7;
  color: #1d1d1f;
}
```

⑤ 재료 복사 (타이핑 대상이 아니라서 복사해요)
   - `docs/shared/types.ts` 를 `src/types.ts` 로 **그대로** 복사 (Day 14와 같은 파일)
   - `src/data/products.ts` 를 만들고, 맨 위에 `import type { Product } from '../types.ts';` 와 빈 줄, 그다음 `export const products: Product[] = ` 를 치고, 그 뒤에 `docs/shared/products.json` 의 내용(`[` 부터 `]` 까지)을 **그대로** 붙여 넣고 끝에 `;` (Day 14와 같은 방법)
   - `public/images/` 폴더를 만들고 `docs/shared/images/` 의 상품 사진 8장(`shirt` `knit` `denim` `chino` `sneakers` `loafer` `crossbag` `tote` `.jpg`) 복사
   - `src/utils.ts` 를 만들고 아래 한 줄을 칩니다. (Day 16과 같아요)

     ```ts
     export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
     ```
   - `src/components`, `src/pages` 폴더 만들기
   - `index.html` 의 `lang="en"` → `lang="ko"`, `<title>` → `MY SHOP 카탈로그`

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`package.json` 의 `dependencies` 에 `react-router`(**8**로 시작), `tailwindcss`·`@tailwindcss/vite`(**4**로 시작)가 있으면 성공. 아직 `npm run dev` 는 켜지 않아요. (App.tsx 가 비어 있으니까요)

### ✍️ 따라 치기 — Step 2. 라우트와 레이아웃

⏱ 훈련생 실습 42분

① `src/main.tsx` 에서 `import { createRoot } ...` **바로 아래에** 한 줄 추가하고, `<App />` 을 감쌉니다.

```tsx
import { BrowserRouter } from 'react-router'
```

```tsx
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
```

② `src/components/Layout.tsx` 를 만들고 위쪽을 칩니다.

```tsx
import { Link, NavLink, Outlet } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';

function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}
```

**바로 아래에** 머리글을 칩니다.

```tsx
function Layout() {
  return (
    <>
      <header className="flex flex-col gap-3 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">
          <Link to="/">MY SHOP</Link>
        </h1>
```

**바로 아래에** 메뉴와 본문 자리, 마무리를 칩니다.

```tsx
        <nav className="flex gap-5">
          <NavLink className={getNavClassName} to="/">상품</NavLink>
          <NavLink className={getNavClassName} to="/about">소개</NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-240 px-6 py-8">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
```

③ `src/pages/AboutPage.tsx` 를 만들고 칩니다.

```tsx
import { Link } from 'react-router';

function AboutPage() {
  return (
    <section>
      <h2 className="mb-4 text-3xl font-bold">MY SHOP 소개</h2>
      <p className="mb-6 text-gray-600">매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
      <Link className="text-blue-600 hover:underline" to="/">상품 보러 가기 →</Link>
    </section>
  );
}

export default AboutPage;
```

④ `src/pages/HomePage.tsx` 를 만들고, 지금은 제목만 칩니다. (Step 3에서 채워요)

```tsx
function HomePage() {
  return <h2 className="text-xl font-bold">전체 상품</h2>;
}

export default HomePage;
```

⑤ `src/App.tsx` 에 칩니다.

```tsx
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.tsx';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  );
}

export default App;
```

⑥ 이제 개발 서버를 켜요: `npm run dev` → `http://localhost:5173/`

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 흰 머리글에 `MY SHOP`, 오른쪽에 `상품` `소개`. 지금 페이지 메뉴만 굵고 진해요.
- `소개` 를 누르면 새로고침 없이 소개 페이지로. `상품 보러 가기 →` 로 돌아와요.
- 브라우저 폭을 640px보다 좁히면(F12 → 기기 아이콘) 메뉴가 `MY SHOP` **아래로** 내려가요.

### 💥 일부러 틀려 보기 — BrowserRouter 를 빼면

⏱ 훈련생 실습 3분

`main.tsx` 에서 `<BrowserRouter>` 와 `</BrowserRouter>` 두 줄을 지우고 저장해 보세요. 화면이 하얘지고 Console에:

```
Uncaught Error: useRoutes() may be used only in the context of a <Router> component.
```
"`<Routes>` 는 `<Router>` 안에서만 쓸 수 있어요"라는 뜻이에요. 우리는 `useRoutes` 를 직접 쓰지 않았지만, `<Routes>` 가 속에서 그 훅을 써요. 라우터 관련 오류가 나면 **`main.tsx` 의 감싸기**부터 확인하세요. 두 줄을 다시 넣어 두세요.

### ✍️ 따라 치기 — Step 3. 상품 카드 목록 — Tailwind 반응형 grid

⏱ 훈련생 실습 27분

① `src/components/ProductCard.tsx` 를 만들고 칩니다. (가격 줄은 Step 5에서 `PriceTag` 로 바꿀 거라 지금은 간단히)

```tsx
import { Link } from 'react-router';
import type { Product } from '../types.ts';
import { formatPrice } from '../utils.ts';

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/products/${product.id}`}>
        <img className="h-40 w-full bg-gray-200 object-cover" src={product.image} alt={product.name} />
```

**바로 아래에** 칩니다.

```tsx
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h3 className="mt-1 mb-2 text-base font-bold">{product.name}</h3>
          <p className="font-bold">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </li>
  );
}

export default ProductCard;
```

② `src/pages/HomePage.tsx` 를 **전부 지우고** 칩니다.

```tsx
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';

function HomePage() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">전체 상품 {products.length}개</h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}

export default HomePage;
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

DevTools 기기 모드에서 너비를 ① 375 ② 700 ③ 1100 으로 바꾸면 한 줄에 카드가 몇 장씩 보일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`전체 상품 8개` 와 카드 8장. ① 375 → **1장씩** ② 700 → **2장씩** ③ 1100 → **4장씩**. 카드에 마우스를 올리면 살짝 떠올라요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `import { products } from '../data/products.ts';` | 타입이 붙은 상품 배열(`Product[]`)을 이름으로 가져오기 (Day 14). `products.map((product) => ...)` 의 `product` 는 TS가 알아서 `Product` 로 알아요(추론) |
| `grid` | 칸 나누기 배치를 켜요 (CSS `display: grid`) |
| `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | 한 줄의 칸 수: 기본 1 → 640px 이상 2 → 1024px 이상 4 |
| `gap-4` | 칸 사이 16px (Auto Layout 간격) |
| `h3` | 페이지 제목(`h2`) 아래의 카드 제목이라 한 단계 아래 태그 (Preflight 때문에 크기·굵기는 class로) |

### 💡 Day 19와 무엇이 다를까?

⏱ 강사 설명 2분

Day 19는 `flex flex-wrap` + 카드 너비 `sm:w-55` 로 배치했어요. 오늘은 **`grid` + 칸 수**로 정해서 카드 너비가 화면에 맞게 늘어나요. Figma로 치면 Auto Layout(Wrap)과 **Layout grid(열 개수)** 의 차이예요. 둘 다 쓸 줄 알면 시안에 맞춰 고를 수 있어요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `lg:grid-cols-4` 를 `lg:grid-cols-3` 으로 바꿔 보세요. 넓은 화면에서 한 줄에 3장. 확인했으면 4로 돌려 두세요.

### ✍️ 따라 치기 — Step 4. 상세 페이지 — useParams와 Number

⏱ 훈련생 실습 22분

① `src/pages/ProductDetailPage.tsx` 를 만들고 위쪽을 칩니다.

```tsx
import { useParams, Link } from 'react-router';
import { products } from '../data/products.ts';
import { formatPrice } from '../utils.ts';

function ProductDetailPage() {
  const { id } = useParams<'id'>();
  const product = products.find((item) => item.id === Number(id));
```

**바로 아래에** 못 찾았을 때를 칩니다.

```tsx
  if (!product) {
    return (
      <section>
        <h2 className="mb-2 text-2xl font-bold">상품을 찾을 수 없어요</h2>
        <p className="mb-4 text-gray-600">{id}번 상품은 없어요.</p>
        <Link className="text-blue-600 hover:underline" to="/">← 목록으로</Link>
      </section>
    );
  }
```

**바로 아래에** 찾았을 때와 마무리를 칩니다.

```tsx
  return (
    <section className="flex flex-col gap-8 md:flex-row">
      <img className="w-full max-w-100 rounded-xl bg-gray-200" src={product.image} alt={product.name} />
      <div className="flex flex-col items-start gap-3">
        <span className="text-xs text-gray-500">{product.category}</span>
        <h2 className="text-[28px] font-bold">{product.name}</h2>
        <p className="font-bold">{formatPrice(product.price)}</p>
        <Link className="text-gray-500 hover:underline" to="/">← 목록으로</Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
```

② `src/App.tsx` 에 import 한 줄과 Route 한 줄을 추가합니다. (`/about` Route **바로 아래에**)

```tsx
import ProductDetailPage from './pages/ProductDetailPage.tsx';
```

```tsx
        <Route path="/products/:id" element={<ProductDetailPage />} />
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 카드를 누르면 `/products/1` … 상세 화면. 768px 이상에서는 사진 **옆**에 정보, 좁으면 사진 **아래**.
- `/products/99` → `상품을 찾을 수 없어요` / `99번 상품은 없어요.`

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `Number(id)` 를 `id` 로 바꾸면? VS Code에 빨간 밑줄(`error TS2367` — 숫자와 `string | undefined` 비교)이 먼저 생기고, `/products/1` 을 열면 늘 `상품을 찾을 수 없어요`. (문제 2의 답이에요) 확인했으면 `Number(id)` 로 돌려 두세요.
- `if (!product) { ... }` 를 지우면 아래 `product.image` 들에 `error TS18048: 'product' is possibly 'undefined'.` 가 생겨요. `find` 결과가 `Product | undefined` 라서예요. 되돌려 두세요.

### ✍️ 따라 치기 — Step 5. CSS Module 가격표 — 조건부 class

⏱ 훈련생 실습 19분

① `src/components/PriceTag.module.css` 를 만들고 칩니다.

```css
.price {
  display: inline-block;
  font-weight: 700;
}

.premium {
  padding: 2px 8px;
  border-radius: 999px;
  background: #1d1d1f;
  color: #ffffff;
}
```

② `src/components/PriceTag.tsx` 를 만들고 칩니다.

```tsx
import styles from './PriceTag.module.css';
import { formatPrice } from '../utils.ts';

type PriceTagProps = {
  price: number;
};

function PriceTag({ price }: PriceTagProps) {
  const className = price >= 50000 ? `${styles.price} ${styles.premium}` : styles.price;

  return <p className={className}>{formatPrice(price)}</p>;
}

export default PriceTag;
```

③ `ProductCard.tsx` 에서 `import { formatPrice } ...` 줄을 `import PriceTag from './PriceTag.tsx';` 로 **바꾸고**, `<p className="font-bold">...</p>` 한 줄을 바꿉니다.

```tsx
          <PriceTag price={product.price} />
```

④ `ProductDetailPage.tsx` 도 똑같이: `import { formatPrice } ...` 줄을 `import PriceTag from '../components/PriceTag.tsx';` 로 바꾸고, `<p className="font-bold">...</p>` 를 `<PriceTag price={product.price} />` 로.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

카드 8장 중 **검은 배지** 가격표는 몇 장일까요? 어느 상품일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

**3장**: 와이드 데님 `59,000원`, 캔버스 스니커즈 `59,000원`, 레더 로퍼 `89,000원`. 상세 페이지에서도 똑같이 보여요. F12 → Elements로 보면 그 `<p>` 에만 `_price_..._premium_...` 처럼 class가 **두 개** 붙어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `price >= 50000 ? A : B` | 5만 원 **이상**이면 A (Day 02 비교 + 삼항) |
| `` `${styles.price} ${styles.premium}` `` | 진짜 이름 두 개를 **띄어쓰기 한 칸**으로 이어 붙이기 (Day 18) |
| `.premium` 을 `.price` **아래에** | 점수가 같으면 나중 규칙이 이겨요 |
| `PriceTag` 를 카드와 상세에서 함께 | 두 곳 이상에서 쓰는 모양 = 컴포넌트 |

### 💡 Tailwind 프로젝트에 왜 CSS Module 을?

⏱ 강사 설명 3분

실무에서는 한 프로젝트에 둘이 섞여 있는 경우가 흔해요. 배지처럼 **이름을 붙여 두고 싶은 모양**은 CSS Module로, 배치·여백처럼 **그 자리에서 정하는 것**은 Tailwind로 쓰는 식이에요. Day 19의 `AboutPage.module.css` 도 Tailwind와 함께 동작했죠. 단, 한 요소의 **같은 속성**을 둘이 동시에 정하지는 마세요(문제 9와 같은 이유).

### ✍️ 따라 치기 — Step 6. 404 페이지

⏱ 훈련생 실습 15분

① `src/pages/NotFoundPage.tsx` 를 만들고 칩니다.

```tsx
import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="py-10 text-center">
      <p className="text-6xl font-bold text-gray-300">404</p>
      <h2 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h2>
      <Link
        className="mt-6 inline-block rounded-full bg-gray-900 px-5 py-2 text-white hover:bg-gray-700"
        to="/"
      >
        홈으로 가기
      </Link>
    </section>
  );
}

export default NotFoundPage;
```

② `src/App.tsx` 에 import 를 추가하고, `/products/:id` Route **아래, `</Route>` 바로 위에** 칩니다.

```tsx
import NotFoundPage from './pages/NotFoundPage.tsx';
```

```tsx
        <Route path="*" element={<NotFoundPage />} />
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/hello`, `/products/3/abc` → 머리글 아래 큰 회색 `404` 와 `홈으로 가기`. `/products/abc` 는 404가 아니라 `상품을 찾을 수 없어요` (문제 1의 ③④를 직접 확인했어요!)


### ✍️ 따라 치기 — Step 7. Zustand로 같은 장바구니 만들어 보기

⏱ 훈련생 실습 18분

Day 17에서는 헤더의 `장바구니 N` 을 **Context**(`CartContext.ts` + `CartProvider.tsx` + `useCart`)로 만들었어요. 실무에서는 같은 일을 **Zustand**(주스탄트, 독일어로 "상태")라는 작은 라이브러리로 하는 코드도 아주 많이 봐요. 오늘은 **알아보는 수준**으로 같은 장바구니를 한 번 만들어 비교해요.

① 개발 서버는 그대로 두고 새 터미널에서 설치합니다.

```bash
npm i zustand
```
`package.json` 의 `dependencies` 에 `"zustand"` 가 **5**로 시작하면 성공이에요.

② `src/store/cartStore.ts` 를 만들고 칩니다. (`store` 폴더도 새로 만들어요)

```ts
import { create } from 'zustand';

type CartState = {
  cartIds: number[];
  addToCart: (id: number) => void;
};
```

**바로 아래에** 칩니다.

```ts
export const useCartStore = create<CartState>()((set) => ({
  cartIds: [],
  addToCart: (id) => set((state) => ({ cartIds: [...state.cartIds, id] })),
}));
```

③ `Layout.tsx`: import 줄들 아래에 한 줄, `function Layout() {` 바로 아래에 한 줄, `소개` NavLink 아래에 한 줄을 추가합니다.

```tsx
import { useCartStore } from '../store/cartStore.ts';
```

```tsx
  const cartCount = useCartStore((state) => state.cartIds.length);
```

```tsx
          <span className="text-gray-900">장바구니 {cartCount}</span>
```

④ `ProductDetailPage.tsx`: import 줄들 아래에 한 줄, `const { id } = useParams<'id'>();` 바로 아래에 한 줄, `<PriceTag ... />` 바로 아래에 버튼을 추가합니다.

```tsx
import { useCartStore } from '../store/cartStore.ts';
```

```tsx
  const addToCart = useCartStore((state) => state.addToCart);
```

```tsx
        <button
          className="cursor-pointer rounded-full bg-gray-900 px-4.5 py-2.5 text-sm text-white hover:bg-gray-700"
          type="button"
          onClick={() => addToCart(product.id)}
        >
          장바구니 담기
        </button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

상세 페이지에서 `장바구니 담기` 를 누를 때마다 머리글의 `장바구니 0` → `1` → `2`. 다른 페이지로 가도 숫자가 남아 있어요. `main.tsx` 는 **고치지 않았어요** — Provider로 감쌀 필요가 없거든요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `create<CartState>()(...)` | 저장소(store)를 만들고, 그걸 꺼내 쓰는 **훅**(`useCartStore`)을 돌려줘요. `<CartState>` 는 저장소 모양(제네릭). 괄호가 **두 번**인 모양은 설치된 zustand 5.1.0 안내서(`node_modules/zustand/readme.md`의 TypeScript Usage)가 TS에서 쓰라고 한 모양이에요 |
| `(set) => ({ ... })` | 처음 값과 함수를 담은 객체. `set` 은 저장소 값을 바꾸는 함수 (`setState` 와 비슷) |
| `set((state) => ({ cartIds: [...state.cartIds, id] }))` | 지금 값(`state`)을 받아 **새 배열**로 바꿔요. Day 13부터 해 온 "늘 새 배열로"와 같아요 |
| `useCartStore((state) => state.cartIds.length)` | 저장소에서 **필요한 값만 골라** 꺼내기. 고른 값이 바뀔 때만 이 컴포넌트를 다시 그려요 |

| | Day 17 Context | 오늘 Zustand |
|---|---|---|
| 준비 | `createContext` + Provider 컴포넌트 + `useCart` 훅 (파일 2개) | `create` 한 번 (파일 1개) |
| 감싸기 | `main.tsx` 에서 `<CartProvider>` 로 감싸야 해요 | 감쌀 필요 없음 |
| 꺼내 쓰기 | `const { cartIds } = useCart();` | `useCartStore((state) => state.cartIds)` |
| 설치 | React에 들어 있음 | `npm i zustand` |

> 💡 둘 다 "여러 페이지의 서로 먼 컴포넌트가 같은 값을 쓸 때" 써요. 팀 프로젝트 스타터는 **Context** 로 되어 있어요. Zustand는 실무 코드에서 만나면 "아, 장바구니 같은 걸 모아 둔 저장소구나" 하고 읽을 수 있으면 충분해요.

### 💥 일부러 틀려 보기 — 저장소에 없는 이름

⏱ 훈련생 실습 3분

`Layout.tsx` 의 `state.cartIds.length` 를 `state.cartId.length` 로 바꾸고 `npx tsc -b` 를 쳐 보세요.

```
src/components/Layout.tsx:15:51 - error TS2551: Property 'cartId' does not exist on type 'CartState'. Did you mean 'cartIds'?
```
`create<CartState>()` 로 모양을 알려 줬기 때문에, TS가 "`CartState` 에 `cartId` 는 없어요. `cartIds` 아닌가요?"라고 고칠 이름까지 알려 줘요. (줄·칸 숫자는 달라요) 되돌려 두세요.

### 🔍 마무리 검사

⏱ 강사 설명 3분

새 터미널에서 `npm run build` 와 `npm run lint` 를 쳐서 오류 없이 끝나는지 확인하세요. (`npm run build` 는 타입 검사 `tsc -b` 를 먼저 해요)

🎉 **완성!** 설치 → 라우트 → 반응형 → 동적 경로 → CSS Module → 404 → 전역 상태(Zustand)를 한 번에 해냈어요. 내일 포트폴리오도 이 순서 그대로예요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 87분

### 기본 과제 — 찜 목록 페이지 `/likes`

⏱ 훈련생 실습 55분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

카드마다 하트를 달고, 찜한 상품만 모아 보는 `/likes` 페이지를 만들어요. 머리글 메뉴에는 `찜 2` 처럼 개수가 보여요.

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `react-basic` 안에 `review-shop-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태 + 하트 버튼 뼈대 `LikeButton.tsx`, 빈 `LikesPage.tsx` 가 들어 있어요)
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다.

이번 과제는 일부러 **props로** 내려보내요. 찜 개수가 머리글·목록·찜 페이지로 몇 층이나 내려가는지 세어 보세요. (다 하면 "이걸 Context로 옮기면 어디가 줄어들까?"를 문제 12와 함께 생각해 봐요)

할 일 요약:
1. `App.tsx` — `likedIds` state(1-1, `useState<number[]>([])`), `handleToggleLike`(1-2)
2. `App.tsx` — `LikesPage` import(2-1), Layout·HomePage에 props(2-2·2-3), `/likes` Route(2-4)
3. `Layout.tsx` — `likedCount` 받기(3-1, `type LayoutProps` 도 만들기), `찜 N` NavLink(3-2)
4. `LikeButton.tsx` — 배경 class를 **하나만** 고르는 `likeBgClass`
5. `ProductCard.tsx` — import(5-1), props와 타입(5-2), `relative`(5-3), 링크 밖 하트(5-4) · `HomePage.tsx` — props 타입 만들고 받고 넘기기(5-5)
6. `LikesPage.tsx` — 찜한 것만 계산(6-1), 0개 안내(6-2), 반응형 grid(6-3)

> 💡 TODO를 채우기 전에는 `npm run build` 가 `error TS6133: 'Link' is declared but its value is never read.` 같은 "가져왔는데 안 씀" 오류를 내요. 다 채우면 사라져요. 확인은 `npm run dev` 로 하고, 끝난 뒤 `npm run build` 로 마무리하세요.

**확인 방법**: 처음 메뉴 `찜 0`. 린넨 셔츠·와이드 데님 하트 → 하트 배경이 연분홍, 메뉴 `찜 2`. `찜 2` 를 누르면 `/likes` 에 `찜한 상품 2개` 와 카드 2장(메뉴 `찜 2` 가 굵게). 거기서 하트를 누르면 카드가 빠지고, 다 빠지면 `아직 찜한 상품이 없어요.`

### 도전 과제 — 상세 페이지 다듬기

⏱ 훈련생 실습 17분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 상세 페이지에도 하트 (목록·메뉴와 함께 바뀌기)
- `같은 하의 상품` 처럼 같은 카테고리의 다른 상품 카드

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 공식 플러그인 설치하고 써 보기

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제·AI 코드 다루기)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **플러그인·마켓플레이스란?** **플러그인**은 스킬·서브에이전트·훅·MCP 연결을 **한 번에 설치하는 묶음**, **마켓플레이스**는 플러그인 목록(저장소)이에요. Anthropic 공식 마켓플레이스 `claude-plugins-official` 은 처음 실행할 때 자동으로 추가돼요. 플러그인은 **내 권한으로 코드를 실행**할 수 있으니 설치 전에 확인해요: ① 만든 곳(공식 마켓플레이스인가) ② 들어 있는 명령·훅·MCP 목록 ③ 그 명령이 push·삭제처럼 되돌리기 어려운 일을 하는가.
>
> 자세한 표: [기능 사전](../../docs/AI-실무-설계.md#claude-code-기능-사전-수업에서-쓰는-것만)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) — 플러그인 | 도구 관리자 | **플러그인·마켓플레이스**로 기능 늘리기 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) `/plugin` 을 열어 공식 마켓플레이스(claude-plugins-official)의 목록을 봐요. 설치 전에 플러그인이 하는 일을 읽어요(내 권한으로 코드를 실행할 수 있어요). ⚠️ 오늘은 **연습용 프로젝트에서만** 해요. 이 플러그인은 실제로 커밋을 만들고, push·PR까지 하는 명령도 있어요 — 오늘은 `/commit` 만 써요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
/plugin install commit-commands@claude-plugins-official
(설치 뒤 /plugin 에서 어떤 명령이 생겼는지 확인)
```

3. **검증**: 새 명령이 만든 커밋 메시지를 `git log -1` 로 **직접 읽고** 수업 규칙(type: 무엇)에 맞는지 확인해요. 마지막에 `/plugin` 화면에서 이 플러그인을 끄거나 제거해 봐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## AI 코드 다루기

> ⏱ [둘째 날 4교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

> 🤖 **AI 사용**: 이 과제는 🔴 **AI 없이** 해요. 오늘은 AI 를 *쓰는* 게 아니라, AI 가 만든 코드를 **판단하는** 연습이에요.

AI 에게 "상품 상세 페이지를 만들어 줘. 가격을 보여 주고, 머문 시간을 초로 세고, 장바구니 담기 버튼과 담은 개수는 Context 로 나눠 줘"라고 시킨 **것처럼 꾸민** 코드예요. 겉으로는 멀쩡해 보이지만 **틀린 곳이 4군데** 있어요. (어디인지는 비밀이에요!) 빌드가 잡아 주는 것도, TS 의 입을 막아서 아무 도구도 알려 주지 못하는 것도 있어요.

1. **예상** — `exercises/ai-draft/ProductDetailDraft.tsx` 를 읽고, **실행하기 전에** `npm run build` 결과와 `/products/3` 에서 보일 화면을 공책에 적어요.
2. **찾기** — 오늘 만든 `review-shop` 의 `src/pages/` 에 이 파일을 복사해요. `App.tsx` 에서 `ProductDetailPage` 대신 이 컴포넌트를 `/products/:id` 에 연결하고, `main.tsx` 에서 `<App />` 을 `CartProvider` 로 감싸는 건 **하지 않고** 먼저 실행해 봐요. (`CartProvider` 는 이 초안 파일 안에서 `export` 돼요. 나중에 감쌀 때는 `import { CartProvider } from './pages/ProductDetailDraft.tsx'` 로 가져와요.) `npm run build` 와 화면, 콘솔로 틀린 곳을 찾아요. (확인이 끝나면 원래대로 되돌려요)
3. **고치기** — 한 군데씩 고치고 다시 확인해요. 고치면 **다음 문제**가 나타날 수 있어요.
4. **설명** — 고친 줄마다 아래 표에 **한 줄**씩 적어요. (`as`·`@ts-ignore` 는 TS 를 속이거나 입을 막는 표기예요. [TS 읽기 표](../../docs/shared/ts-reading.md))

| 줄 | 무엇이 틀렸나 | 어떻게 고쳤나 | 왜 |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |

정답과 설명은 `solutions/ai-draft/` (`정답.md`, 고친 `ProductDetailDraft.tsx`)에 있어요. **끝까지 해 본 다음** 비교하세요.
(`exercises/ai-draft/` 는 일부러 틀린 파일이라 `npm run lint` 에서 빠져 있어요.)

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면이 하얗고 Console: `Uncaught Error: useRoutes() may be used only in the context of a <Router> component.` | `main.tsx` 에서 `<BrowserRouter>` 로 안 감쌈 | Step 2 ① |
| 화면에 오류 창: `[plugin:vite:import-analysis] Failed to resolve import "react-router-dom" ...` | 옛날 글을 보고 `react-router-dom` 에서 import | `from 'react-router'` |
| 화면이 비고 Console: `Functions are not valid as a React child. ...` | `element={AboutPage}` 처럼 태그 없이 | `element={<AboutPage />}` |
| 머리글만 보이고 페이지 내용이 없음 | Layout에 `<Outlet />` 이 없음 | `<main>` 안에 `<Outlet />` |
| `error TS2367: ... the types 'number' and 'string \| undefined' have no overlap.` (상세 페이지가 늘 `상품을 찾을 수 없어요`) | `item.id === id` (숫자 vs 문자열) | `Number(id)` |
| `error TS18048: 'product' is possibly 'undefined'.` | `find` 결과를 확인 없이 씀 | `if (!product) return ...` |
| `error TS2551: Property 'cartId' does not exist on type 'CartState'. Did you mean 'cartIds'?` | 저장소 값 이름 오타 | TS가 알려 준 이름으로 |
| `Failed to resolve import "zustand"` | `npm i zustand` 를 안 함 | Step 7 ① |
| Tailwind class가 하나도 안 먹음 (오류 없음) | `vite.config.ts` 의 `tailwindcss()` 나 `@import "tailwindcss";` 가 빠짐 | Step 1 ③④ 확인 후 `Ctrl + C` → `npm run dev` |
| class 하나만 안 먹음 (오류 없음) | 오타(`rounded-xll`), 또는 `` `text-${color}-600` `` 처럼 조각내 만든 이름 | 완성된 class 이름을 통째로 쓰기 (문제 10) |
| 조건에 따라 배경이 안 바뀜 | `bg-white` 와 `bg-red-100` 을 함께 붙임 | 바뀌는 class는 조건으로 **하나만** (문제 9) |
| 스타일이 갑자기 사라짐 (오류 없음) | `styles.이름` 오타 → `undefined` | Elements에서 class 확인, `.module.css` 의 이름과 비교 |
| 화면이 하얗고 Console: `Uncaught SyntaxError: The requested module '/src/components/PriceTag.css' does not provide an export named 'default'` | 파일 이름에 `.module` 이 빠짐 | `PriceTag.module.css` 와 import 줄 맞추기 |
| 카드 사진이 안 나옴 (`alt` 글자만) | `public/images/` 에 사진이 없거나 이름이 다름 | Step 1 ⑤ |

## 오늘의 체크리스트 (자기 점검표)

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `npm create vite` → `npm i react-router` → Tailwind 설치·연결을 **보지 않고** 할 수 있다
- [ ] 주소를 보고 어느 Route가 맞는지 말할 수 있다 (`:id`, `*`)
- [ ] `useParams()` 값이 `string | undefined` 라 `Number()` 와 `if (!product)` 좁히기가 필요한 이유를 말할 수 있다
- [ ] 모달 열림·여러 단계 폼은 `useState`, 여러 페이지가 쓰는 값은 Context로 고를 수 있다
- [ ] `create<CartState>()(...)` 로 만든 Zustand 저장소 코드를 읽고, Context와 무엇이 다른지 말할 수 있다
- [ ] `npm run build` 와 `npm run lint` 가 오류 없이 끝난다
- [ ] `NavLink` 가 언제 `active` 가 되는지(`end`, `/`) 말할 수 있다
- [ ] CSS Module에서 class 두 개를 띄어쓰기로 이어 붙이고, 조건부로 붙일 수 있다
- [ ] Figma px 값을 Tailwind class로 바꾸고, `sm:` `md:` `lg:` 로 반응형 grid를 만들 수 있다
- [ ] 충돌하는 Tailwind class를 함께 붙이지 않고, class 이름을 조각내 만들지 않는다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`review-shop` 은 새 프로젝트라 **새 저장소**로 시작해요. (`node_modules` 는 `.gitignore` 덕분에 올라가지 않아요)

1. VS Code 터미널에서 `review-shop` 폴더가 열린 상태로 칩니다. (개발 서버가 켜져 있으면 새 터미널에서)

```bash
git init
git add .
git commit -m "feat: Router·Tailwind·CSS Module·Zustand로 상품 카탈로그 복습"
```

2. GitHub에서 **New repository** → 이름 `review-shop` → **Add a README file 옵션은 끈 채로** → **Create repository**.
3. 연결하고 올립니다. (`내아이디` 자리는 여러분 GitHub 아이디)

```bash
git remote add origin https://github.com/내아이디/review-shop.git
git branch -M main
git push -u origin main
```

- `git init` 은 줄 앞에 `review-shop` 이 보이는 상태에서 쳐야 해요. `react-basic` 에서 쳤다면 Day 09 "자주 나는 오류" 표의 해결법을 강사와 함께 따라 하세요.
- 과제 폴더(`review-shop-exercise`)는 강사가 제출 방법을 안내하면 그대로 따르세요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간(Day 20)은 **나의 포트폴리오 사이트**를 처음부터 혼자 만들어요. Home / About / Projects / 프로젝트 상세(`/projects/:slug`) — 오늘 만든 카탈로그와 **구조가 똑같아요.** 상품이 프로젝트로, `:id` 가 `:slug` 로 바뀔 뿐이에요. 오늘 Step 1~6 순서를 메모해 두세요.
