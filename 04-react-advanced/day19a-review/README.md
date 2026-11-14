# React 복습 ② Router·스타일링

> 📅 과정 60일차 · [109일 목차](../../README.md)

> Day 17~19에서 `my-shop` 에 **페이지**(React Router)를 붙이고, **스타일**을 CSS Modules와 Tailwind로 두 번 정리했어요. 오늘은 그 세 가지를 **표 한 장**으로 다시 보고, 결과를 맞혀 보는 문제를 푼 뒤, 작은 카탈로그 앱을 **처음부터** 만들어요.
> 내일(Day 20)은 포트폴리오 사이트를 **혼자** 처음부터 만드는 날이에요. 오늘이 그 리허설이에요. 설치부터 라우트·반응형까지 한 번에 손에 익혀 둬요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.

## 오늘의 목표
- [ ] 코드만 보고 "이 주소에서 어떤 화면이 나올지, 어떤 class가 붙을지" 먼저 말할 수 있다.
- [ ] Vite 프로젝트에 React Router와 Tailwind를 **혼자** 설치하고, 목록 → 상세(`/products/:id`) → 404 구조를 만들 수 있다.
- [ ] Tailwind 반응형 grid와 CSS Module 조건부 class를 한 프로젝트에서 함께 쓸 수 있다.

## 오늘 쓰는 말 (용어 사전)
대부분 **이미 배운 말**이에요. 바로 설명이 안 되는 줄에 표시하고 그 회차 README를 다시 보세요.

| 용어 | 쉬운 뜻 | 처음 배운 곳 |
|---|---|---|
| 라우트 (Route) | "이 주소면 이 화면" 짝. `<Route path="/about" element={<AboutPage />} />` | Day 17 |
| `Link` / `NavLink` | 새로고침 없이 이동하는 링크 / 지금 주소면 `active` 가 붙는 링크 | Day 17 |
| 레이아웃 + `Outlet` | 모든 페이지에 같은 틀, 가운데 빈자리에 페이지가 들어옴 | Day 17 |
| 동적 경로 `:id` / `useParams` | 아무 값이나 들어오는 주소 자리 / 그 값을 꺼내는 훅. 값은 늘 **문자열** | Day 17 |
| CSS Modules | `이름.module.css`. class 이름이 그 파일 전용이 돼요. `styles.이름` 으로 써요 | Day 18 |
| 조건부 class | 조건에 따라 class를 붙였다 뗐다. `` `${styles.a} ${styles.b}` `` | Day 18 |
| 유틸리티 클래스 | `p-4`, `bg-white` 처럼 **한 가지 일만** 하는 Tailwind class. 간격 숫자 = px ÷ 4 | Day 19 |
| 브레이크포인트 | `sm` 640px · `md` 768px · `lg` 1024px **이상**에서 적용 (모바일 우선) | Day 19 |
| `grid` / `grid-cols-2` | 칸을 나눠 배치하는 CSS Grid. `grid-cols-숫자` = 한 줄에 몇 칸 | 오늘 (CSS Grid 는 웹 기초에서) |
| JSON import | `import products from './data/products.json';` — fetch 없이 파일을 바로 배열로 (Day 14) | Day 14 |

---

## 준비하기

1. 오늘 프로젝트는 **새로** 만들어요. `my-shop` 이 들어 있는 `react-basic` 폴더를 VS Code로 엽니다. (Git 저장소가 **아닌** 폴더여야 해요. `my-shop` **안**에서 만들면 안 돼요.)
2. `node -v` 로 `v22.22.0` 이상인지 확인해요. (Day 17)
3. 강의 자료 `04-react-advanced/day19a-review/` 를 옆에 열어 두세요. `examples/`(오늘 완성본), `exercises/`(과제), `solutions/`(정답)가 있어요.

```
react-basic/
├─ my-shop/          ← Day 16~19 (오늘은 건드리지 않아요)
└─ review-shop/      ← 오늘 Step 1에서 만들어요
   ├─ public/images/        상품 사진 8장
   └─ src/
      ├─ components/  Layout.jsx, ProductCard.jsx, PriceTag.jsx, PriceTag.module.css
      ├─ data/        products.json
      ├─ pages/       HomePage.jsx, AboutPage.jsx, ProductDetailPage.jsx, NotFoundPage.jsx
      ├─ App.jsx  index.css  main.jsx  utils.js
```

---

## 1. 한눈에 보는 Day 17~19

| 하고 싶은 것 | 쓰는 모양 | 배운 곳 | ✔/✘ |
|---|---|---|---|
| 라우터 켜기 | `main.jsx` 에서 `<BrowserRouter><App /></BrowserRouter>` | Day 17 Step 2 | |
| 주소 → 페이지 | `<Routes>` 안에 `<Route path="/about" element={<AboutPage />} />` | Day 17 Step 4 | |
| 앱 안에서 이동 | `<Link to="/about">` (`<a href>` 는 새로 불러와서 state가 사라져요) | Day 17 Step 5 | |
| 모든 페이지에 헤더 | `<Route element={<Layout />}>` 로 감싸고 Layout 안에 `<Outlet />` | Day 17 Step 6 | |
| 지금 메뉴 표시 | `<NavLink className={({ isActive }) => ...}>` | Day 17·18 | |
| 상세 페이지 | `path="/products/:id"` + `const { id } = useParams();` + `Number(id)` | Day 17 Step 8·9 | |
| 404 | `<Route path="*" element={<NotFoundPage />} />` (맨 아래) | Day 17 Step 11 | |
| 그 파일 전용 CSS | `import styles from './X.module.css';` → `className={styles.card}` | Day 18 | |
| class 두 개 / 조건부 | `` `${styles.likeBtn} ${styles.liked}` `` / `조건 ? A : B` | Day 18 Step 4·5 | |
| Tailwind 설치 | `npm install tailwindcss @tailwindcss/vite` → `vite.config.js` 에 `tailwindcss()` → `@import "tailwindcss";` | Day 19 Step 1·2 | |
| Figma 수치 → class | 16px → `p-4`, 220px → `w-55`, 없는 값 → `text-[28px]` | Day 19 Step 3 | |
| 마우스 올리면 | `hover:shadow-md`, `transition` | Day 19 Step 5 | |
| 조건부 Tailwind | **바뀌는 class만** 둘 중 하나: `liked ? 'bg-red-100' : 'bg-white/90'` | Day 19 Step 6 | |
| 반응형 | 접두사 없음 = 모바일부터, `sm:` `md:` `lg:` = 그 너비 **이상** | Day 19 Step 7 | |

---

## 2. 손으로 풀어 보는 문제

코드는 **읽기만 하세요.** 답을 공책에 적은 다음 정답을 여세요.

아래 문제 1~4는 이 라우트를 기준으로 해요.
```jsx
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
주소창에 차례로 치면 각각 어느 페이지 컴포넌트가 그려질까요?
① `/about` ② `/products/5` ③ `/products/abc` ④ `/products/5/review` ⑤ `/About`

<details>
<summary>정답 보기</summary>

① AboutPage ② ProductDetailPage (`id` = `'5'`) ③ ProductDetailPage (`id` = `'abc'` — `:id` 자리에는 아무 글자나 들어와요. 그래서 상세 페이지 안에서 "상품을 찾을 수 없어요"를 처리해요) ④ NotFoundPage (`:id` 뒤에 한 칸이 더 있어서 맞는 Route가 없어요) ⑤ AboutPage — React Router는 기본으로 대소문자를 구분하지 않아요. 그래도 주소는 소문자로 통일하는 게 좋아요.
</details>

### 🤔 예상해 보기 — 문제 2. 문자열 '3' 과 숫자 3
`/products/3` 에서 아래 코드의 `product` 는?
```jsx
const { id } = useParams();
const product = products.find((item) => item.id === id);
```

<details>
<summary>정답 보기</summary>

`undefined`. `useParams()` 는 `{ id: '3' }`(문자열)을 주고, 데이터의 `id` 는 숫자 `3` 이라 `===` 로 같지 않아요. `item.id === Number(id)` 로 고쳐요. (Day 17 틀려 보기)
</details>

### 🤔 예상해 보기 — 문제 3. 메뉴 굵기
```jsx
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
목록에서 하트를 3개 누른 뒤, 메뉴의 `소개` → `상품` 으로 돌아왔어요. 메뉴가 ① `<NavLink to="/about">` 일 때와 ② `<a href="/about">` 일 때 하트는 각각 어떻게 될까요?

<details>
<summary>정답 보기</summary>

① 그대로 3개 ♥ ② 모두 ♡ 로 돌아가요. `<a>` 는 페이지를 **통째로 새로** 불러와서 state가 처음 값으로 돌아가요. 앱 안 이동은 늘 `Link`/`NavLink`. (Day 17 Step 7)
</details>

### 🤔 예상해 보기 — 문제 5. CSS Module 오타
```jsx
import styles from './Card.module.css';   // 안에 .productName { color: crimson; }
<span className={styles.productNmae}>린넨 셔츠</span>
```
저장하면 오류가 날까요? 화면은?

<details>
<summary>정답 보기</summary>

**오류는 안 나요.** 빨간색만 사라져요. 표(`styles`)에 없는 이름이라 `undefined` 가 되어 class가 **아무것도 안 붙어요.** 스타일이 갑자기 사라지면 F12 → Elements에서 class가 붙었는지부터 봐요. (Day 18 틀려 보기)
</details>

### 🤔 예상해 보기 — 문제 6. 띄어쓰기 하나
```jsx
className={`${styles.likeBtn}${styles.liked}`}
```
버튼에 붙는 class는 몇 개일까요?

<details>
<summary>정답 보기</summary>

**한 덩어리 1개**예요 (`_likeBtn_..._liked_...` 처럼). 가운데 띄어쓰기가 없어서 두 이름이 붙어 버렸고, 그런 class는 CSS에 없으니 모양이 다 사라져요. `` `${styles.likeBtn} ${styles.liked}` `` (Day 18)
</details>

### 🤔 예상해 보기 — 문제 7. Figma 수치 → Tailwind
디자이너가 준 카드 수치예요. 알맞은 class를 적어 보세요.
안쪽 여백 16px · 아래 바깥 여백 8px · 모서리 12px · 글자 14px · 너비 220px · 굵게

<details>
<summary>정답 보기</summary>

`p-4 mb-2 rounded-xl text-sm w-55 font-bold`
간격·크기 숫자는 **px ÷ 4** 예요. Tailwind 기본 테마의 `--spacing` 이 `0.25rem`(= 4px)이고, `p-4` 는 `calc(var(--spacing) * 4)` = 16px 이에요. (tailwindcss.com padding·theme 문서) 글자 크기는 이름표(`text-sm` = 14px), 모서리도 이름표(`rounded-xl` = 12px).
</details>

### 🤔 예상해 보기 — 문제 8. 모바일 우선
```jsx
<li className="w-full sm:w-55 md:w-60">
```
화면 너비가 ① 375px ② 700px ③ 1280px 일 때 카드 너비는?

<details>
<summary>정답 보기</summary>

① `w-full`(꽉 채우기) ② 220px (640 이상이라 `sm:` 적용, 768 미만이라 `md:` 는 아직) ③ 240px (`md:` 가 `sm:` 를 덮어써요)
`sm:` 은 "작은 화면에서"가 아니라 "**640px 이상**에서"예요. 모바일 모양은 접두사 **없이** 써요. (tailwindcss.com Responsive design: "Don't think of `sm:` as meaning 'on small screens'")
</details>

### 🤔 예상해 보기 — 문제 9. 같이 붙이면 누가 이길까?
```jsx
<button className={`rounded-full bg-white ${liked ? 'bg-red-100' : ''}`}>
```
`liked` 가 `true` 일 때 배경은 흰색일까요, 연분홍일까요?

<details>
<summary>정답 보기</summary>

**class를 쓴 순서로는 알 수 없어요.** 같은 속성을 바꾸는 class 둘이 붙으면 **Tailwind가 만든 CSS 파일 안에서 나중에 나오는 쪽**이 이겨요. tailwindcss.com은 "충돌하는 class 두 개를 한 요소에 붙이지 말라"고 해요. 그래서 **바뀌는 class만 둘 중 하나로** 골라요: `` `rounded-full ${liked ? 'bg-red-100' : 'bg-white'}` `` (Day 19 Step 6)
</details>

### 🤔 예상해 보기 — 문제 10. class 이름 만들어 붙이기
```jsx
const color = isError ? 'red' : 'green';
<p className={`text-${color}-600`}>저장 결과</p>
```
글자가 빨강/초록으로 바뀔까요?

<details>
<summary>정답 보기</summary>

**안 바뀔 수 있어요.** Tailwind는 파일을 **글자 그대로** 훑어서 `text-red-600` 같은 **완성된 class 이름**을 찾아 CSS를 만들어요. `` `text-${color}-600` `` 처럼 조각을 이어 붙이면 그 이름이 파일에 없어서 CSS가 안 만들어져요. **완성된 이름을 통째로** 쓰세요: `isError ? 'text-red-600' : 'text-green-600'` (tailwindcss.com "Detecting classes in source files": Don't construct class names dynamically)
</details>

> 📝 **채점해 보기**: 10문제 중 몇 개? 틀린 문제의 "배운 곳"을 적어 두고, 아래 실습에서 같은 코드를 만나면 동그라미!

---

## 3. 작은 실습 — MY SHOP 카탈로그

### 개념 이해
`my-shop` 과 같은 상품 8개로, **페이지 4개짜리 카탈로그**를 처음부터 만들어요. 오늘은 복습이 목적이라 데이터를 `fetch` 하지 않고 JSON을 **바로 import** 해요. (그래서 불러오는 중·오류 상태가 없어요)

| 주소 | 페이지 | 쓰는 것 |
|---|---|---|
| `/` | HomePage | 상품 카드 grid (모바일 1칸 → `sm` 2칸 → `lg` 4칸) |
| `/about` | AboutPage | 글과 링크 |
| `/products/:id` | ProductDetailPage | `useParams` + `Number` + 못 찾았을 때 |
| `*` | NotFoundPage | 404 |

가격표만 **CSS Module** 로 만들어, Tailwind와 CSS Module을 한 프로젝트에서 함께 써 봐요. 5만 원 이상이면 검은 배지 모양이 돼요.

### ✍️ 따라 치기 — Step 1. 프로젝트 만들고 설치하기
① `react-basic` 폴더의 터미널에서 칩니다. (`Oxlint`, `No`)

```bash
npm create vite@latest review-shop -- --template react
cd review-shop
npm install
npm i react-router
npm install tailwindcss @tailwindcss/vite
```

② VS Code **File → Open Folder…** 로 `review-shop` 을 엽니다.

③ `vite.config.js` 에 Tailwind 플러그인을 넣어요. (Day 19 Step 1)

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'   // ← 새로 추가

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],          // ← tailwindcss() 추가
})
```

④ `src/App.jsx` 를 **먼저 전부 지우고 저장** → `src/App.css` 삭제. `src/index.css` 는 내용을 모두 지우고 칩니다.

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
   - `src/data/` 폴더를 만들고 `docs/shared/products.json` 을 **그대로** 복사
   - `public/images/` 폴더를 만들고 `docs/shared/images/` 의 상품 사진 8장(`shirt` `knit` `denim` `chino` `sneakers` `loafer` `crossbag` `tote` `.jpg`) 복사
   - `src/utils.js` 를 만들고 아래 한 줄을 칩니다. (Day 16과 같아요)

     ```js
     export const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
     ```
   - `src/components`, `src/pages` 폴더 만들기
   - `index.html` 의 `lang="en"` → `lang="ko"`, `<title>` → `MY SHOP 카탈로그`

### 🔍 결과 확인
`package.json` 의 `dependencies` 에 `react-router`(**8**로 시작), `tailwindcss`·`@tailwindcss/vite`(**4**로 시작)가 있으면 성공. 아직 `npm run dev` 는 켜지 않아요. (App.jsx 가 비어 있으니까요)

### ✍️ 따라 치기 — Step 2. 라우트와 레이아웃
① `src/main.jsx` 에서 `import { createRoot } ...` **바로 아래에** 한 줄 추가하고, `<App />` 을 감쌉니다.

```jsx
import { BrowserRouter } from 'react-router'
```

```jsx
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
```

② `src/components/Layout.jsx` 를 만들고 위쪽을 칩니다.

```jsx
import { Link, NavLink, Outlet } from 'react-router';

function getNavClassName({ isActive }) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}
```

**바로 아래에** 머리글을 칩니다.

```jsx
function Layout() {
  return (
    <>
      <header className="flex flex-col gap-3 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">
          <Link to="/">MY SHOP</Link>
        </h1>
```

**바로 아래에** 메뉴와 본문 자리, 마무리를 칩니다.

```jsx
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

③ `src/pages/AboutPage.jsx` 를 만들고 칩니다.

```jsx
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

④ `src/pages/HomePage.jsx` 를 만들고, 지금은 제목만 칩니다. (Step 3에서 채워요)

```jsx
function HomePage() {
  return <h2 className="text-xl font-bold">전체 상품</h2>;
}

export default HomePage;
```

⑤ `src/App.jsx` 에 칩니다.

```jsx
import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';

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
- 흰 머리글에 `MY SHOP`, 오른쪽에 `상품` `소개`. 지금 페이지 메뉴만 굵고 진해요.
- `소개` 를 누르면 새로고침 없이 소개 페이지로. `상품 보러 가기 →` 로 돌아와요.
- 브라우저 폭을 640px보다 좁히면(F12 → 기기 아이콘) 메뉴가 `MY SHOP` **아래로** 내려가요.

### 💥 일부러 틀려 보기 — BrowserRouter 를 빼면
`main.jsx` 에서 `<BrowserRouter>` 와 `</BrowserRouter>` 두 줄을 지우고 저장해 보세요. 화면이 하얘지고 Console에:

```
Uncaught Error: useRoutes() may be used only in the context of a <Router> component.
```
"`<Routes>` 는 `<Router>` 안에서만 쓸 수 있어요"라는 뜻이에요. 우리는 `useRoutes` 를 직접 쓰지 않았지만, `<Routes>` 가 속에서 그 훅을 써요. 라우터 관련 오류가 나면 **`main.jsx` 의 감싸기**부터 확인하세요. 두 줄을 다시 넣어 두세요.

### ✍️ 따라 치기 — Step 3. 상품 카드 목록 — Tailwind 반응형 grid
① `src/components/ProductCard.jsx` 를 만들고 칩니다. (가격 줄은 Step 5에서 `PriceTag` 로 바꿀 거라 지금은 간단히)

```jsx
import { Link } from 'react-router';
import { formatPrice } from '../utils.js';

function ProductCard({ product }) {
  return (
    <li className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/products/${product.id}`}>
        <img className="h-40 w-full bg-gray-200 object-cover" src={product.image} alt={product.name} />
```

**바로 아래에** 칩니다.

```jsx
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

② `src/pages/HomePage.jsx` 를 **전부 지우고** 칩니다.

```jsx
import products from '../data/products.json';
import ProductCard from '../components/ProductCard.jsx';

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
DevTools 기기 모드에서 너비를 ① 375 ② 700 ③ 1100 으로 바꾸면 한 줄에 카드가 몇 장씩 보일까요?

### 🔍 결과 확인
`전체 상품 8개` 와 카드 8장. ① 375 → **1장씩** ② 700 → **2장씩** ③ 1100 → **4장씩**. 카드에 마우스를 올리면 살짝 떠올라요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `import products from '../data/products.json';` | JSON 파일을 바로 배열로 가져오기 (Day 14) |
| `grid` | 칸 나누기 배치를 켜요 (CSS `display: grid`) |
| `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | 한 줄의 칸 수: 기본 1 → 640px 이상 2 → 1024px 이상 4 |
| `gap-4` | 칸 사이 16px (Auto Layout 간격) |
| `h3` | 페이지 제목(`h2`) 아래의 카드 제목이라 한 단계 아래 태그 (Preflight 때문에 크기·굵기는 class로) |

### 💡 Day 19와 무엇이 다를까?
Day 19는 `flex flex-wrap` + 카드 너비 `sm:w-55` 로 배치했어요. 오늘은 **`grid` + 칸 수**로 정해서 카드 너비가 화면에 맞게 늘어나요. Figma로 치면 Auto Layout(Wrap)과 **Layout grid(열 개수)** 의 차이예요. 둘 다 쓸 줄 알면 시안에 맞춰 고를 수 있어요.

### 🔧 바꿔보기
- `lg:grid-cols-4` 를 `lg:grid-cols-3` 으로 바꿔 보세요. 넓은 화면에서 한 줄에 3장. 확인했으면 4로 돌려 두세요.

### ✍️ 따라 치기 — Step 4. 상세 페이지 — useParams와 Number
① `src/pages/ProductDetailPage.jsx` 를 만들고 위쪽을 칩니다.

```jsx
import { useParams, Link } from 'react-router';
import products from '../data/products.json';
import { formatPrice } from '../utils.js';

function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
```

**바로 아래에** 못 찾았을 때를 칩니다.

```jsx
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

```jsx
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

② `src/App.jsx` 에 import 한 줄과 Route 한 줄을 추가합니다. (`/about` Route **바로 아래에**)

```jsx
import ProductDetailPage from './pages/ProductDetailPage.jsx';
```

```jsx
        <Route path="/products/:id" element={<ProductDetailPage />} />
```

### 🔍 결과 확인
- 카드를 누르면 `/products/1` … 상세 화면. 768px 이상에서는 사진 **옆**에 정보, 좁으면 사진 **아래**.
- `/products/99` → `상품을 찾을 수 없어요` / `99번 상품은 없어요.`

### 🔧 바꿔보기
- `Number(id)` 를 `id` 로 바꾸고 `/products/1` 을 열면? (→ 늘 `상품을 찾을 수 없어요`. 문제 2의 답이에요) 확인했으면 `Number(id)` 로 돌려 두세요.

### ✍️ 따라 치기 — Step 5. CSS Module 가격표 — 조건부 class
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

② `src/components/PriceTag.jsx` 를 만들고 칩니다.

```jsx
import styles from './PriceTag.module.css';
import { formatPrice } from '../utils.js';

function PriceTag({ price }) {
  const className = price >= 50000 ? `${styles.price} ${styles.premium}` : styles.price;

  return <p className={className}>{formatPrice(price)}</p>;
}

export default PriceTag;
```

③ `ProductCard.jsx` 에서 `import { formatPrice } ...` 줄을 `import PriceTag from './PriceTag.jsx';` 로 **바꾸고**, `<p className="font-bold">...</p>` 한 줄을 바꿉니다.

```jsx
          <PriceTag price={product.price} />
```

④ `ProductDetailPage.jsx` 도 똑같이: `import { formatPrice } ...` 줄을 `import PriceTag from '../components/PriceTag.jsx';` 로 바꾸고, `<p className="font-bold">...</p>` 를 `<PriceTag price={product.price} />` 로.

### 🤔 예상해 보기
카드 8장 중 **검은 배지** 가격표는 몇 장일까요? 어느 상품일까요?

### 🔍 결과 확인
**3장**: 와이드 데님 `59,000원`, 캔버스 스니커즈 `59,000원`, 레더 로퍼 `89,000원`. 상세 페이지에서도 똑같이 보여요. F12 → Elements로 보면 그 `<p>` 에만 `_price_..._premium_...` 처럼 class가 **두 개** 붙어 있어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `price >= 50000 ? A : B` | 5만 원 **이상**이면 A (Day 02 비교 + 삼항) |
| `` `${styles.price} ${styles.premium}` `` | 진짜 이름 두 개를 **띄어쓰기 한 칸**으로 이어 붙이기 (Day 18) |
| `.premium` 을 `.price` **아래에** | 점수가 같으면 나중 규칙이 이겨요 |
| `PriceTag` 를 카드와 상세에서 함께 | 두 곳 이상에서 쓰는 모양 = 컴포넌트 |

### 💡 Tailwind 프로젝트에 왜 CSS Module 을?
실무에서는 한 프로젝트에 둘이 섞여 있는 경우가 흔해요. 배지처럼 **이름을 붙여 두고 싶은 모양**은 CSS Module로, 배치·여백처럼 **그 자리에서 정하는 것**은 Tailwind로 쓰는 식이에요. Day 19의 `AboutPage.module.css` 도 Tailwind와 함께 동작했죠. 단, 한 요소의 **같은 속성**을 둘이 동시에 정하지는 마세요(문제 9와 같은 이유).

### ✍️ 따라 치기 — Step 6. 404 페이지
① `src/pages/NotFoundPage.jsx` 를 만들고 칩니다.

```jsx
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

② `src/App.jsx` 에 import 를 추가하고, `/products/:id` Route **아래, `</Route>` 바로 위에** 칩니다.

```jsx
import NotFoundPage from './pages/NotFoundPage.jsx';
```

```jsx
        <Route path="*" element={<NotFoundPage />} />
```

### 🔍 결과 확인
`/hello`, `/products/3/abc` → 머리글 아래 큰 회색 `404` 와 `홈으로 가기`. `/products/abc` 는 404가 아니라 `상품을 찾을 수 없어요` (문제 1의 ③④를 직접 확인했어요!)

🎉 **완성!** 설치 → 라우트 → 반응형 → 동적 경로 → CSS Module → 404 를 한 번에 해냈어요. 내일 포트폴리오도 이 순서 그대로예요.

---

## 실습 과제

### 기본 과제 — 찜 목록 페이지 `/likes`
카드마다 하트를 달고, 찜한 상품만 모아 보는 `/likes` 페이지를 만들어요. 머리글 메뉴에는 `찜 2` 처럼 개수가 보여요.

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `react-basic` 안에 `review-shop-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태 + 하트 버튼 뼈대 `LikeButton.jsx`, 빈 `LikesPage.jsx` 가 들어 있어요)
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다.

할 일 요약:
1. `App.jsx` — `likedIds` state(1-1), `handleToggleLike`(1-2)
2. `App.jsx` — `LikesPage` import(2-1), Layout·HomePage에 props(2-2·2-3), `/likes` Route(2-4)
3. `Layout.jsx` — `likedCount` 받기(3-1), `찜 N` NavLink(3-2)
4. `LikeButton.jsx` — 배경 class를 **하나만** 고르는 `likeBgClass`
5. `ProductCard.jsx` — import(5-1), props(5-2), `relative`(5-3), 링크 밖 하트(5-4) · `HomePage.jsx` — props 받고 넘기기(5-5)
6. `LikesPage.jsx` — 찜한 것만 계산(6-1), 0개 안내(6-2), 반응형 grid(6-3)

**확인 방법**: 처음 메뉴 `찜 0`. 린넨 셔츠·와이드 데님 하트 → 하트 배경이 연분홍, 메뉴 `찜 2`. `찜 2` 를 누르면 `/likes` 에 `찜한 상품 2개` 와 카드 2장(메뉴 `찜 2` 가 굵게). 거기서 하트를 누르면 카드가 빠지고, 다 빠지면 `아직 찜한 상품이 없어요.`

### 도전 과제 — 상세 페이지 다듬기
`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 상세 페이지에도 하트 (목록·메뉴와 함께 바뀌기)
- `같은 하의 상품` 처럼 같은 카테고리의 다른 상품 카드

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면이 하얗고 Console: `Uncaught Error: useRoutes() may be used only in the context of a <Router> component.` | `main.jsx` 에서 `<BrowserRouter>` 로 안 감쌈 | Step 2 ① |
| 화면에 오류 창: `[plugin:vite:import-analysis] Failed to resolve import "react-router-dom" ...` | 옛날 글을 보고 `react-router-dom` 에서 import | `from 'react-router'` |
| 화면이 비고 Console: `Functions are not valid as a React child. ...` | `element={AboutPage}` 처럼 태그 없이 | `element={<AboutPage />}` |
| 머리글만 보이고 페이지 내용이 없음 | Layout에 `<Outlet />` 이 없음 | `<main>` 안에 `<Outlet />` |
| 상세 페이지가 늘 `상품을 찾을 수 없어요` | `item.id === id` (숫자 vs 문자열) | `Number(id)` |
| Tailwind class가 하나도 안 먹음 (오류 없음) | `vite.config.js` 의 `tailwindcss()` 나 `@import "tailwindcss";` 가 빠짐 | Step 1 ③④ 확인 후 `Ctrl + C` → `npm run dev` |
| class 하나만 안 먹음 (오류 없음) | 오타(`rounded-xll`), 또는 `` `text-${color}-600` `` 처럼 조각내 만든 이름 | 완성된 class 이름을 통째로 쓰기 (문제 10) |
| 조건에 따라 배경이 안 바뀜 | `bg-white` 와 `bg-red-100` 을 함께 붙임 | 바뀌는 class는 조건으로 **하나만** (문제 9) |
| 스타일이 갑자기 사라짐 (오류 없음) | `styles.이름` 오타 → `undefined` | Elements에서 class 확인, `.module.css` 의 이름과 비교 |
| 화면이 하얗고 Console: `Uncaught SyntaxError: The requested module '/src/components/PriceTag.css' does not provide an export named 'default'` | 파일 이름에 `.module` 이 빠짐 | `PriceTag.module.css` 와 import 줄 맞추기 |
| 카드 사진이 안 나옴 (`alt` 글자만) | `public/images/` 에 사진이 없거나 이름이 다름 | Step 1 ⑤ |

## 오늘의 체크리스트 (자기 점검표)
- [ ] `npm create vite` → `npm i react-router` → Tailwind 설치·연결을 **보지 않고** 할 수 있다
- [ ] 주소를 보고 어느 Route가 맞는지 말할 수 있다 (`:id`, `*`)
- [ ] `useParams()` 값이 문자열이라 `Number()` 가 필요한 이유를 말할 수 있다
- [ ] `NavLink` 가 언제 `active` 가 되는지(`end`, `/`) 말할 수 있다
- [ ] CSS Module에서 class 두 개를 띄어쓰기로 이어 붙이고, 조건부로 붙일 수 있다
- [ ] Figma px 값을 Tailwind class로 바꾸고, `sm:` `md:` `lg:` 로 반응형 grid를 만들 수 있다
- [ ] 충돌하는 Tailwind class를 함께 붙이지 않고, class 이름을 조각내 만들지 않는다

---

## 오늘 작업 커밋하기
`review-shop` 은 새 프로젝트라 **새 저장소**로 시작해요. (`node_modules` 는 `.gitignore` 덕분에 올라가지 않아요)

1. VS Code 터미널에서 `review-shop` 폴더가 열린 상태로 칩니다. (개발 서버가 켜져 있으면 새 터미널에서)

```bash
git init
git add .
git commit -m "feat: Router·Tailwind·CSS Module로 상품 카탈로그 복습"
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
다음 시간(Day 20)은 **나의 포트폴리오 사이트**를 처음부터 혼자 만들어요. Home / About / Projects / 프로젝트 상세(`/projects/:slug`) — 오늘 만든 카탈로그와 **구조가 똑같아요.** 상품이 프로젝트로, `:id` 가 `:slug` 로 바뀔 뿐이에요. 오늘 Step 1~6 순서를 메모해 두세요.
