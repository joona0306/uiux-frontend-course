# Day 19. Tailwind CSS — Figma 속성 값을 class로 바로 쓰기

> 📅 과정 117~118일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 108분 · 훈련생 실습 총 292분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma 속성 패널에서 `Padding 16`, `Radius 12`, `Fill White` 를 고르듯, 코드에서도 `p-4 rounded-xl bg-white` 처럼 **값을 class 이름으로 바로** 씁니다.
> 오늘은 **Tailwind CSS**(테일윈드 CSS)로 상품 카드 화면을 다시 만들고, **hover**와 **반응형**까지 붙여요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 README의 Step과 같아요.

> 📘 처음 보는 TypeScript 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] Vite 프로젝트에 Tailwind CSS를 설치하고, Figma 수치를 Tailwind class(간격·색·글꼴·모서리)로 옮길 수 있다.
- [ ] `flex`, `hover:`, 조건부 class로 헤더·카드·필터 버튼을 만들고, 상태별 class 묶음을 `Record<Variant, string>` 으로 정리할 수 있다.
- [ ] `sm:` `md:` `lg:` 로 모바일과 데스크톱에서 다르게 보이는 반응형 화면을 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| Tailwind CSS (테일윈드) | `p-4`, `bg-white` 처럼 **작은 class를 조합해** 스타일을 만드는 CSS 도구 |
| 유틸리티 클래스 (Utility class) | **한 가지 일만** 하는 작은 class. `p-4` = "안쪽 여백 16px" 하나만 |
| 플러그인 (Plugin) | 도구에 기능을 끼워 넣는 부품. 오늘은 Vite에 Tailwind 기능을 끼워요 (`@tailwindcss/vite`) |
| Preflight (프리플라이트) | Tailwind가 처음에 깔아 주는 **기본 초기화 CSS**. 제목 크기·굵기, 문단 여백 등을 모두 0/기본으로 맞춰요 |
| 변형 접두사 (Variant) | class 앞에 붙는 `hover:`, `sm:` 같은 조건. "마우스를 올렸을 때만", "640px 이상일 때만" |
| 반응형 (Responsive) | 화면 너비에 따라 배치가 바뀌는 것. Figma에서 모바일·데스크톱 프레임을 따로 그리는 것과 같아요 |
| 브레이크포인트 (Breakpoint) | 배치가 바뀌는 기준 너비. `sm` = 640px, `md` = 768px, `lg` = 1024px |
| 모바일 우선 (Mobile-first) | 접두사 없는 class = **모든 크기(모바일부터)**, 접두사 붙은 class = **그 너비 이상에서 덮어쓰기** |
| `Record<K, V>` (레코드) | "K의 이름마다 V 값을 가진 객체". `Record<'selected' \| 'default', string>` = `selected` 와 `default` 칸이 **꼭 있고** 값은 글자 |
| 임의 값 (Arbitrary value) | 정해진 크기표에 없는 값을 대괄호로 직접 쓰기. `w-[220px]`, `text-[28px]` |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

0. 강의 자료 폴더의 `04-react-advanced/day19-tailwind/` 를 열어 두세요. `examples/`(오늘 완성본), `exercises/`(실습), `solutions/`(정답)가 있어요.
1. 어제까지 쓴 **`my-shop` 폴더에서 이어서** 합니다. 어제 따라 치기를 끝까지 마친 상태(= 강의 자료 `day18-css-modules/examples/` 와 같은 상태)여야 해요.
   - 어제 것이 끝나지 않았거나 꼬였다면: `my-shop/src` 폴더를 지우고 강의 자료 `day18-css-modules/examples/src` 를 복사해 넣으세요. 상품 사진이 안 보이면 `day18-css-modules/examples/public/images` 폴더도 `my-shop/public/` 에 복사하세요.
2. VS Code로 `my-shop` 을 열고 터미널에서 `npm run dev` → `http://localhost:5173/` 에 상품 목록이 보이면 준비 끝!
3. (추천) VS Code 왼쪽 **확장(Extensions)** 아이콘 → `Tailwind CSS IntelliSense` 검색 → 설치. class를 칠 때 **자동 완성**과 **실제 CSS 값 미리 보기**를 보여 줘요. (Tailwind 공식 문서가 권하는 확장이에요.)

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 유틸리티 클래스란?

> ⏱ [첫날 1교시] 강사 설명 24분

### 개념 이해

⏱ 강사 설명 4분

지금까지는 이렇게 했어요: ① CSS 파일에 이름(`.card`)을 짓고 ② 속성을 쓰고 ③ JSX에 그 이름을 붙이기.
Tailwind는 **이름 짓기를 건너뛰고**, 속성 하나하나가 이미 class로 준비되어 있어요.

```tsx
// 읽기만 하세요 — 같은 결과, 다른 방식
// CSS Modules (어제)
<li className={styles.card}>          // + ProductCard.module.css 에 .card { ... } 7줄

// Tailwind (오늘)
<li className="relative w-55 overflow-hidden rounded-xl bg-white shadow-sm">
```

Figma 속성 패널을 떠올려 보세요. **값을 하나씩 고르는 것**과 Tailwind class를 하나씩 붙이는 것이 거의 똑같아요.

### Figma 속성 ↔ Tailwind class 대응표

⏱ 강사 설명 20분

| Figma 속성 패널 | 값 | CSS | Tailwind class |
|---|---|---|---|
| Auto Layout 방향: 가로 | → | `display: flex` | `flex` |
| Auto Layout 방향: 세로 | ↓ | `flex-direction: column` | `flex flex-col` |
| Auto Layout 간격 (Gap) | 16 | `gap: 16px` | `gap-4` |
| Padding (상하좌우) | 16 | `padding: 16px` | `p-4` |
| Padding 좌우 / 상하 | 24 / 20 | `padding: 20px 24px` | `px-6 py-5` |
| Alignment: 가운데 | | `align-items: center` | `items-center` |
| Space between | | `justify-content: space-between` | `justify-between` |
| Width (고정) | 220 | `width: 220px` | `w-55` 또는 `w-[220px]` |
| Width: Fill container | | `width: 100%` | `w-full` |
| Max width | 400 / 960 | `max-width: 400px` | `max-w-100` / `max-w-240` (이것도 px ÷ 4) |
| Height (고정) | 160 | `height: 160px` | `h-40` |
| Corner radius | 8 / 12 / 16 | `border-radius` | `rounded-lg` / `rounded-xl` / `rounded-2xl` |
| Corner radius (원) | | `border-radius: 9999px` | `rounded-full` |
| Fill | 흰색 | `background: white` | `bg-white` |
| Fill + 불투명도 | 흰색 90% | | `bg-white/90` |
| Stroke | 1, 회색 | `border: 1px solid ...` | `border border-gray-300` |
| Drop shadow (작게) | | `box-shadow: ...` | `shadow-sm` |
| Text: Font size | 12 / 14 / 16 / 24 | `font-size` | `text-xs` / `text-sm` / `text-base` / `text-2xl` |
| Text: Weight Bold | 700 | `font-weight: 700` | `font-bold` |
| Text: Color | 회색 | `color: ...` | `text-gray-500` |
| Text align: 가운데 | | `text-align: center` | `text-center` |

> 💡 **간격·크기 숫자 = px ÷ 4.** Tailwind의 기본 간격 단위가 `0.25rem`(= 4px)이라 `p-4` = 4 × 4px = 16px, `gap-8` = 32px, `w-55` = 220px 이에요. 14px처럼 4로 딱 안 나눠지면 `p-3.5` 처럼 소수점도 돼요.
> 💡 **글자 크기는 이름표**예요: `text-xs`(12) `text-sm`(14) `text-base`(16) `text-lg`(18) `text-xl`(20) `text-2xl`(24) `text-3xl`(30). 이 크기들은 줄 간격도 함께 정해 줘요.
> 💡 **색은 팔레트**예요: `gray`, `red`, `blue` … 각각 `50`(가장 연함) ~ `950`(가장 진함). 우리 디자인의 `#6e6e73` 과 **똑같은 색은 없어서** 가장 가까운 `gray-500` 을 써요. 정확한 색이 꼭 필요하면 `text-[#6e6e73]` 처럼 임의 값을 쓸 수 있어요.

---

## 2. 설치하기

> ⏱ [첫날 1~2교시] 강사 설명 총 15분 · 훈련생 실습 총 30분 (합계 45분)

### ✍️ 따라 치기 — Step 1. Tailwind CSS 설치하기

⏱ 훈련생 실습 13분

**① 새 터미널**(터미널 오른쪽 위 **+**)에서 칩니다. (Tailwind 공식 문서의 Vite 설치 방법 그대로예요.)

```bash
npm install tailwindcss @tailwindcss/vite
```

`package.json` 의 `"dependencies"` 에 `"tailwindcss"` 와 `"@tailwindcss/vite"` 가 생겼으면 성공. (숫자가 **4**로 시작하면 돼요.)

**② `vite.config.ts`** 를 엽니다. 맨 위 import 줄들 **아래에** 한 줄 추가하고, `plugins` 배열에 `tailwindcss()` 를 넣어요.

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'   // ← 새로 추가

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],          // ← tailwindcss() 추가
})
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `tailwindcss` | Tailwind 본체 |
| `@tailwindcss/vite` | Vite용 Tailwind **플러그인**. Vite가 CSS를 만들 때 Tailwind class를 찾아 넣어 줘요 |
| `plugins: [react(), tailwindcss()]` | Vite에 끼울 부품 목록. 배열이라 쉼표로 이어요 |

> ⚠️ 인터넷에는 `tailwind.config.js` 를 만들고 `npx tailwindcss init` 을 치라는 글이 많아요. **옛날 버전(v3)** 방법이에요. 지금(v4)은 오늘처럼 플러그인 + CSS 한 줄이면 끝나요.

> 💡 `vite.config.ts` 를 바꾸면 개발 서버가 스스로 다시 시작해요. 화면이 이상하면 개발 서버 터미널에서 `Ctrl + C` → `npm run dev` 로 다시 켜 보세요.

### ✍️ 따라 치기 — Step 2. Tailwind 불러오고 첫 클래스 써 보기

⏱ 훈련생 실습 11분

**① `src/index.css`** 맨 위에 한 줄을 추가하고, `* { box-sizing: border-box; }` 줄은 **지웁니다.** (Tailwind의 Preflight가 같은 일을 해 줘요.)

```css
@import "tailwindcss";

body {
  margin: 0;
  ...  (아래는 그대로)
```

**② `src/pages/AboutPage.tsx`**: `<h2>MY SHOP 소개</h2>` 를 아래처럼 바꿉니다.

```tsx
      <h2 className="mb-4 text-3xl font-bold text-blue-600">MY SHOP 소개</h2>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`mb-4`, `text-3xl`, `font-bold`, `text-blue-600` — 위 대응표를 보고 이 제목이 어떻게 보일지 먼저 말해 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`/about` 의 제목이 **크고(30px) 굵은 파란 글씨**, 아래에 16px 여백. Tailwind가 동작해요!
F12 → Elements에서 제목을 고르고 오른쪽 **Styles** 를 보면 `.text-blue-600 { color: ... }` 같은 규칙이 보여요. Tailwind는 **우리가 쓴 class만** 골라 CSS로 만들어 줘요.

### 🔍 그런데 다른 곳이 조금 달라졌어요 — Preflight

⏱ 강사 설명 8분

페이지를 둘러보면 바뀐 곳이 있어요. 고장이 아니라 **Preflight(기본 초기화)** 때문이에요.

| 어디 | 무엇이 | 왜 |
|---|---|---|
| 소개 페이지 | 문단(`p`) 사이 간격이 사라짐 | Preflight가 `p`, `h2` 의 기본 여백을 0으로 |
| 헤더 `MY SHOP`, 상품 카드 이름, 상세 페이지 상품 이름 | **안 굵어짐** (보통 굵기 400) | Preflight가 제목(`h1`~`h6`)의 굵기·크기를 보통 글자와 같게. 우리 CSS에 크기는 적었지만 굵기는 안 적었거든요 |
| 버튼 커서 | 지금 있는 버튼(하트·필터 등)은 **그대로 손가락** | 우리 CSS Module·`App.css` 에 `cursor: pointer` 가 있기 때문. 하지만 앞으로 **Tailwind class로만 꾸민 버튼**은 기본 화살표예요 → `cursor-pointer` 를 붙여요 (Tailwind v4 기본값) |

Figma에서 빈 프레임에 텍스트를 넣으면 **기본 여백 없이** 시작하죠? Preflight도 브라우저마다 다른 기본 모양을 지우고 **0에서 시작**하게 해 줘요. 필요한 여백·굵기는 우리가 class로 정합니다. (상세·소개 페이지는 과제에서 고쳐요.)

---

## 3. 상품 카드를 Tailwind로 다시 만들기

> ⏱ [첫날 2~3교시] 강사 설명 총 9분 · 훈련생 실습 총 35분 (합계 44분)

### ✍️ 따라 치기 — Step 3. 간격·색·글꼴로 카드 만들기

⏱ 훈련생 실습 22분

어제 만든 `ProductCard.module.css` 의 값들을 **대응표를 보며** class로 옮겨요.

| ProductCard.module.css | 값 | Tailwind |
|---|---|---|
| `.card` | relative, 너비 220, overflow hidden, 모서리 12, 흰 배경, 그림자 | `relative w-55 overflow-hidden rounded-xl bg-white shadow-sm` |
| `.link` | block (색·밑줄은 Preflight가 이미 지워 줌) | `block` |
| `.image` | 높이 160, 너비 100%, 회색 배경, cover | `h-40 w-full bg-gray-200 object-cover` |
| `.info` | 위 12, 좌우 14, 아래 16 | `px-3.5 pt-3 pb-4` |
| `.category` | 12px, 회색 | `text-xs text-gray-500` |
| `.name` | 위 4, 아래 8, 16px (+ Preflight 때문에 굵게 직접) | `mt-1 mb-2 text-base font-bold` |
| `.price` | 굵게 | `font-bold` |

> 💡 순서가 중요해요. **class를 먼저 다 바꾸고**, 맨 마지막에 `import styles ...` 줄과 module 파일을 지워요. import 줄부터 지우면 아직 남은 `styles.xxx` 때문에 화면이 하얗게 되고 Console에 `Uncaught ReferenceError: styles is not defined` 가 나와요.

**① `src/components/ProductCard.tsx` 의 `return (` 안을** 아래처럼 바꿉니다. 먼저 카드 바깥과 링크·사진:

```tsx
    <li className="relative w-55 overflow-hidden rounded-xl bg-white shadow-sm">
      <Link className="block" to={`/products/${product.id}`}>
        <img
          className="h-40 w-full bg-gray-200 object-cover"
          src={product.image}
          alt={product.name}
        />
```

이어서 글자 영역:

```tsx
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h2 className="mt-1 mb-2 text-base font-bold">{product.name}</h2>
          <p className="font-bold">{formatPrice(product.price)}</p>
        </div>
      </Link>
```

이어서 하트 버튼 (조건부 배경은 Step 6에서 해요. 지금은 늘 흰 배경 90%):

```tsx
      <button
        className="absolute top-2.5 right-2.5 size-9 cursor-pointer rounded-full bg-white/90 text-lg text-red-500"
        type="button"
```

**② `ProductCard.tsx` 위쪽의 `const likeClassName = ...` 3줄은 지웁니다.** (어제 만든 CSS Module용이에요.)

**③ 이제 `import styles from './ProductCard.module.css';` 줄을 지웁니다.** 파일 안에 `styles.` 가 하나도 안 남았는지 `Ctrl + F` 로 찾아 확인하세요.

**④ 탐색기에서 `src/components/ProductCard.module.css` 파일을 지웁니다.** (오른쪽 클릭 → Delete)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

카드가 어제와 **거의 같게** 보여요. (회색이 아주 조금 다를 수 있어요. 팔레트에서 가장 가까운 색을 썼거든요.) 하트를 눌러도 아직 배경은 그대로 흰색이에요.

### 한 줄씩 뜯어보기 (새로 나온 class만)

⏱ 강사 설명 9분

| class | 뜻 |
|---|---|
| `w-55` | 너비 55 × 4 = 220px |
| `h-40` | 높이 40 × 4 = 160px |
| `px-3.5` | 좌우(x축) 안쪽 여백 14px. `px` = padding-x, `py` = padding-y |
| `pt-3` / `pb-4` | 위(top) 12px / 아래(bottom) 16px |
| `mt-1` / `mb-2` | 바깥 여백 위 4px / 아래 8px (`m` = margin) |
| `top-2.5 right-2.5` | `absolute` 위치: 위에서 10px, 오른쪽에서 10px |
| `size-9` | 너비와 높이를 **한 번에** 36px |
| `bg-white/90` | 흰색 배경, 불투명도 90% (`/숫자` = 불투명도) |
| `object-cover` | 사진을 잘라서라도 상자를 꽉 채우기 (`object-fit: cover`) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

카드의 `rounded-xl` 을 `rounded-xll` 로 오타를 내 보세요. **오류가 없어요.** 모서리만 각지게 변해요.
Tailwind는 모르는 class를 **그냥 무시**하거든요(CSS를 안 만들어요). 어제 `styles.오타` 와 비슷하죠? 그래서 IntelliSense 확장이 큰 도움이 돼요. 확장이 있으면 맞는 class에 마우스를 올렸을 때 실제 CSS가 보이고, 틀린 class에는 아무것도 안 보여요. 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `w-55` 를 `w-[220px]` 로 바꿔 보세요. 똑같아요. 대괄호는 **크기표에 없는 값을 직접** 쓸 때 써요. 이번엔 `w-[260px]` 로 바꿔 넓어지는 걸 보고, `w-55` 로 돌려 두세요.
- `rounded-xl` 을 `rounded-none` / `rounded-2xl` 로 바꿔 보세요. Figma Radius 값을 바꾸는 느낌이죠.

---

## 4. flex로 배치하기

> ⏱ [첫날 3~4교시] 강사 설명 총 11분 · 훈련생 실습 총 19분 (합계 30분)

### 개념 이해

⏱ 강사 설명 7분

`flex` 와 친구들은 Figma **Auto Layout** 과 거의 1:1 이에요.

| Auto Layout | Tailwind |
|---|---|
| 방향 → / ↓ | `flex` / `flex flex-col` |
| 간격 | `gap-숫자` |
| 정렬 (세로 가운데) | `items-center` |
| Space between | `justify-between` |
| Wrap(줄 바꿈) | `flex-wrap` |

### ✍️ 따라 치기 — Step 4. flex로 헤더와 목록 배치하기

⏱ 훈련생 실습 16분

**① `src/components/Layout.tsx`**: `getNavClassName` 함수를 바꿉니다.

```tsx
function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500';
}
```
(`: NavLinkRenderProps` 와 그 `import type` 줄은 어제 그대로예요.)

**② 같은 파일의 `<header>` 부분**을 바꿉니다.

```tsx
      <header className="flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-6 py-5">
        <h1 className="text-2xl font-bold">
          <Link to="/">MY SHOP</Link>
        </h1>

        <nav className="flex gap-5">
```
(`<NavLink ...>` 두 개는 그대로 둬요. `className={getNavClassName}` 이 이미 붙어 있어요.) 장바구니 개수 `<span>` 의 class도 바꿔요.

```tsx
          <span className="text-[15px] text-gray-900">장바구니 {cartIds.length}</span>
```

**③ 같은 파일 맨 위의 `import styles from './Layout.module.css';` 줄을 지우고**(이제 `styles.` 가 안 남았어요), **`src/components/Layout.module.css` 파일도 지웁니다.**

**④ `src/pages/ProductListPage.tsx`**: 아래 표대로 바꿉니다. 필터 버튼(`styles.filterBtn`)과 맨 위 `import styles ...` 줄은 **Step 6에서** 바꿀 테니 그대로 둬요.

| 지금 | 바꿀 것 |
|---|---|
| `className={styles.toolbar}` | `className="px-6 pt-4"` |
| `className={styles.search}` | `className="w-60 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base"` |
| `className={styles.filters}` | `className="flex flex-wrap gap-2 px-6 pt-4"` |
| `className={styles.resultCount}` | `className="mx-6 mt-3 text-sm text-gray-500"` |
| `className={styles.list}` | `className="flex flex-wrap gap-4 px-6 pt-4 pb-10"` |
| `className={styles.empty}` | `className="px-6 py-10 text-center text-gray-500"` |

### 🔍 결과 확인

⏱ 훈련생 실습 3분

헤더: 왼쪽 `MY SHOP`, 오른쪽 메뉴(지금 페이지만 굵게). 아래에 검색창, 필터 버튼, 개수, 카드 목록. 어제와 거의 같은 화면이에요.

### 💡 왜 이렇게 쓸까? — class가 길어도 괜찮을까?

⏱ 강사 설명 4분

처음엔 class 줄이 길어 보여요. 하지만 ① **이름 짓기가 필요 없고** ② CSS 파일을 왔다 갔다 하지 않고 **JSX만 보면 모양이 다 보이며** ③ 지운 컴포넌트의 CSS가 남아 쌓이는 일이 없어요. 같은 class 묶음이 여러 곳에서 반복되면? 그때는 **컴포넌트**(예: `<Button>`)로 만들어 재사용해요. Figma에서 반복되는 모양을 컴포넌트로 만드는 것과 같아요.

---

## 5. hover — 마우스를 올렸을 때

> ⏱ [첫날 4교시] 강사 설명 총 3분 · 훈련생 실습 총 15분 (합계 18분)

### 개념 이해

⏱ 강사 설명 3분

CSS에서는 `.card:hover { ... }` 를 따로 썼죠. Tailwind에서는 class 앞에 **`hover:`** 를 붙이면 "마우스를 올렸을 때만" 이 돼요. Figma 프로토타입의 **While hovering → Change to (Hover 변형)** 과 같아요.

```
hover:shadow-md         마우스를 올리면 그림자 크게
hover:-translate-y-1    마우스를 올리면 위로 4px (앞의 - 는 "반대 방향")
hover:bg-gray-100       마우스를 올리면 배경 연회색
transition              바뀌는 순간을 부드럽게 (Figma의 Smart animate 느낌)
```

### ✍️ 따라 치기 — Step 5. hover로 움직임 주기

⏱ 훈련생 실습 8분

**① `ProductCard.tsx`** 의 `<li className="...">` 끝에 class 3개를 **덧붙입니다.**

```tsx
    <li className="relative w-55 overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
```

**② 같은 파일의 하트 버튼** className 끝에 덧붙입니다.

```tsx
        className="absolute top-2.5 right-2.5 size-9 cursor-pointer rounded-full bg-white/90 text-lg text-red-500 transition hover:scale-110"
```

**③ `Layout.tsx`** 의 `getNavClassName` 에서 꺼진 메뉴에 hover를 덧붙입니다.

```tsx
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 카드에 마우스를 올리면 **살짝 떠오르며 그림자가 진해져요.**
- 하트에 올리면 조금 커져요.
- 지금 페이지가 아닌 메뉴에 올리면 진해져요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 카드의 `hover:-translate-y-1` 을 `hover:-translate-y-2` 로 바꿔 보세요. 더 높이(8px) 떠요.
- `transition` 을 지워 보세요. 움직임이 **뚝** 끊겨요. 다시 넣어 두세요.

---

## 6. 조건부 class와 Tailwind

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 14분 · 훈련생 실습 총 33분 (합계 47분)

### 개념 이해

⏱ 강사 설명 4분

어제처럼 조건에 따라 class를 붙여요. 다만 Tailwind에는 **꼭 지킬 것이 하나** 있어요.

> ⚠️ **같은 속성의 class를 둘 다 붙이지 마세요.** `bg-white bg-red-100` 처럼 쓰면 어느 쪽이 이길지 **class를 쓴 순서로 정해지지 않아요.** (CSS 파일 안에서 Tailwind가 정한 순서로 정해져요.) 그래서 **바뀌는 class만** 조건으로 골라 붙여요.

```ts
// 읽기만 하세요
// ❌ 공통에 bg-white/90 을 두고, 조건으로 bg-red-100 을 "더하기" → 결과를 장담할 수 없음
// ✅ 배경 class는 조건으로 "둘 중 하나만" 고르기
const likeBgClass = product.liked ? 'bg-red-100' : 'bg-white/90';
```

### ✍️ 따라 치기 — Step 6. 조건부 클래스와 Tailwind

⏱ 훈련생 실습 22분

**⓪ class 이어 주는 도구 설치**: 터미널에서 `Ctrl + C` 로 개발 서버를 멈추고 아래를 친 뒤, 다시 `npm run dev`.

```bash
npm install clsx
```

`clsx`(클래스엑스)는 class 덩어리 여러 개를 **띄어쓰기로 이어 주는** 작은 함수예요. 실무 React·Tailwind 코드에서 조건부 class를 붙일 때 거의 늘 써요.

**① `ProductCard.tsx`**: `function ProductCard(...) {` **바로 아래에** 추가.

```tsx
  const likeBgClass = product.liked ? 'bg-red-100' : 'bg-white/90';
```

**② 같은 파일 맨 위** import 줄들 **맨 위에** `import clsx from 'clsx';` 를 넣고, **하트 버튼 className** 을 `clsx(공통 class, 바뀌는 class)` 로 바꿔요. 공통 쪽에서 `bg-white/90` 은 빼요.

```tsx
        className={clsx(
          'absolute top-2.5 right-2.5 size-9 cursor-pointer rounded-full text-lg text-red-500 transition hover:scale-110',
          likeBgClass,
        )}
```

**③ `ProductListPage.tsx`**: 필터 버튼은 상태가 둘이에요(고름 / 안 고름). Figma 버튼 컴포넌트의 **Variant** 처럼, 상태마다 바뀌는 class를 **한 묶음**으로 정리해 둘게요. `type ProductListPageProps` 줄 **바로 위에** 칩니다.

```tsx
type FilterVariant = 'selected' | 'default';

const filterVariantClasses: Record<FilterVariant, string> = {
  selected: 'border-gray-900 bg-gray-900 text-white',
  default: 'border-gray-300 bg-white hover:bg-gray-100',
};
```

**④ 같은 파일** 맨 위에 `import clsx from 'clsx';` 를 넣고, **필터 버튼** className을 바꿉니다.

```tsx
          <button
            key={category}
            className={clsx(
              'cursor-pointer rounded-full border px-4 py-2 text-sm',
              filterVariantClasses[category === selectedCategory ? 'selected' : 'default'],
            )}
```

**⑤ `ProductListPage.tsx`** 맨 위 `import styles from './ProductListPage.module.css';` 줄을 지우고, **`ProductListPage.module.css` 파일도 지웁니다.**

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`하의` 버튼을 누르면 그 버튼에는 어떤 class들이 붙을까요? `전체` 버튼에는요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 하트를 누른 카드만 연분홍 배경.
- 고른 카테고리 버튼만 검은 배경·흰 글자, 나머지는 마우스를 올리면 연회색.
- Elements에서 버튼을 보면 공통 class + 조건 class가 띄어쓰기로 이어져 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 10분

| 코드 | 뜻 |
|---|---|
| `import clsx from 'clsx'` | `npm install clsx` 로 받은 함수를 가져오기 |
| `clsx('공통 class', 바뀌는 class)` | 넣은 덩어리를 **띄어쓰기로 이어** 한 줄의 class로 만들어요. `false`·`undefined`·빈 글자는 빼고 이어요 |
| `clsx('px-4', isActive && 'bg-gray-900')` | 이렇게 조건을 바로 넣어도 돼요. `isActive` 가 `false` 면 `'px-4'` 만 남아요 |
| `border` + `border-gray-900` | `border` = 두께 1px 테두리, `border-색` = 테두리 색. 둘이 한 쌍 |
| `type FilterVariant = 'selected' \| 'default'` | 버튼 상태 이름 두 개 (Day 12 문자열 유니언, Figma Variant 값과 같은 생각) |
| `Record<FilterVariant, string>` | "`selected`·`default` 두 열쇠가 **모두** 있고, 값은 글자인 객체". 하나라도 빠지거나 오타가 나면 TS가 알려 줘요 |
| `filterVariantClasses[조건 ? 'selected' : 'default']` | 상태 이름으로 class 묶음을 꺼내요. 대괄호 `[ ]` 는 Day 14의 "객체에서 `[열쇠]` 로 값 꺼내기"(`categoryEmojis[selectedCategory]`) |

### 💥 일부러 틀려 보기 — 빠진 Variant

⏱ 훈련생 실습 5분

`filterVariantClasses` 에서 `default: ...` 줄을 지우고 저장해 보세요. `filterVariantClasses` 아래에 빨간 밑줄이 생기고, `npx tsc -b` 로 보면:

```
src/pages/ProductListPage.tsx:15:7 - error TS2741: Property 'default' is missing in type '{ selected: string; }' but required in type 'Record<FilterVariant, string>'.
```
"`Record<FilterVariant, string>` 이라면 `default` 칸이 꼭 있어야 하는데 빠졌어요"라는 뜻이에요. Figma에서 Variant를 하나 빼먹은 채 컴포넌트를 넘기는 실수를, 코드에서는 TS가 잡아 줘요. (Tailwind class 이름 오타는 TS가 못 잡아요 — 그건 글자일 뿐이니까요.) 줄을 되돌려 두세요.

---

## 7. 반응형 — sm·md·lg

> ⏱ [둘째 날 1~2교시] 강사 설명 총 11분 · 훈련생 실습 총 19분 (합계 30분)

### 개념 이해

⏱ 강사 설명 7분

Figma에서 **모바일(375)** 과 **데스크톱(1440)** 프레임을 따로 그리죠. Tailwind에서는 **class 하나에 접두사**를 붙여 "이 너비 이상일 때는 이렇게" 를 정해요.

| 접두사 | 이 너비 **이상**에서 | 대략 |
|---|---|---|
| (없음) | 모든 크기 | 모바일부터 |
| `sm:` | 640px | 큰 폰 가로, 작은 태블릿 |
| `md:` | 768px | 태블릿 |
| `lg:` | 1024px | 노트북 |

**모바일 우선**이 핵심이에요. 먼저 접두사 없이 **모바일 모양**을 쓰고, 큰 화면에서 바뀔 것만 접두사로 덮어써요.

```
w-full sm:w-55
│       └ 640px 이상: 220px
└ 기본(모바일): 꽉 채우기
```

> ⚠️ `sm:` 은 "작은 화면에서"가 **아니에요.** "640px **이상**에서"예요. 모바일에만 주고 싶은 스타일은 접두사 **없이** 쓰고, 큰 화면에서 되돌려요.

### ✍️ 따라 치기 — Step 7. 반응형 — sm·md·lg

⏱ 훈련생 실습 8분

**① `ProductCard.tsx`** 의 `<li>` class에서 `w-55` 를 `w-full ... sm:w-55` 로 바꿉니다.

```tsx
    <li className="relative w-full overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:w-55">
```

**② `Layout.tsx`** 의 `<header>` class: 모바일에서는 위아래로 쌓고, 640px 이상에서 가로로.

```tsx
      <header className="flex flex-col gap-3 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
```

**③ `ProductListPage.tsx`** 의 검색창: `w-60` 을 `w-full ... sm:w-60` 으로.

```tsx
          className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base sm:w-60"
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

1. 브라우저에서 **F12** → DevTools 왼쪽 위의 **폰·태블릿 모양 아이콘**(Toggle device toolbar, 단축키 `Ctrl + Shift + M`)을 누르세요.
2. 위쪽 기기 목록에서 폰(예: iPhone 계열)을 고르거나 너비를 375로 맞춰 보세요.
   - **모바일**: 헤더의 `MY SHOP` 아래에 메뉴, 검색창이 꽉 차고, 카드가 **한 줄에 하나씩** 꽉 차요.
   - 너비를 **640 이상**으로 늘리면: 헤더가 가로, 검색창 240px, 카드 220px로 여러 장씩.
3. 다 봤으면 같은 아이콘을 다시 눌러 끄세요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`sm:w-55` 를 `md:w-55` 로 바꾸면, 너비 700px 화면에서 카드는 어떻게 보일까요? (힌트: md = 768px 이상)

<details>
<summary>정답 보기</summary>

700px는 768px보다 작으니 `md:w-55` 가 **적용되지 않아요.** 카드가 `w-full` 로 한 줄에 하나씩 꽉 차요. 768px 이상이 되는 순간 220px로 바뀌어요. 확인했으면 `sm:w-55` 로 돌려 두세요.
</details>

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 목록 `ul` 의 `gap-4` 를 `gap-4 lg:gap-6` 으로 바꿔 보세요. 1024px 이상에서만 카드 사이가 넓어져요.

### 💡 커스텀 색은? — Day 25 예고

⏱ 강사 설명 4분

우리 디자인의 회색은 `#6e6e73` 인데 Tailwind 팔레트에는 똑같은 색이 없어서 `gray-500` 으로 맞췄죠. Tailwind v4에서는 CSS 파일 안의 **`@theme`** 에 **`--color-이름`** 처럼 정해진 이름 규칙으로 변수를 적으면 `text-이름`, `bg-이름` class가 새로 생겨요(간격은 `--spacing-*`, 모서리는 `--radius-*`, 글자 크기는 `--text-*`).
**Day 25(Figma → 코드)** 에서 Figma 변수(색·간격·글꼴)를 이 방식으로 옮겨 **우리만의 디자인 토큰**을 만들어요. 오늘은 기본 팔레트만 씁니다.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 127분

### 기본 과제 — 상세·404 페이지를 Tailwind로

⏱ 훈련생 실습 80분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

1. 강의 자료 `exercises/` 폴더를 통째로 복사해 `my-shop-day19-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태예요.)
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다. 각 TODO에는 **디자이너가 넘겨준 수치**가 적혀 있어요. 대응표를 보고 class로 바꾸세요.

할 일 요약:
1. `ProductDetailPage.tsx` — 불러오는 중 / 상품 없음 화면의 여백
2. 같은 파일 — 상세 영역: 모바일 세로 → `md` 이상 가로, 간격 32px
3. 같은 파일 — 사진: 너비 100%, 최대 400px, 모서리 12px
4. 같은 파일 — 정보 영역 4곳 (28px 제목은 임의 값 `[ ]` 으로)
5. 같은 파일 — 좋아요 버튼: `clsx(공통 class, 바뀌는 class)` 로 (바뀌는 class만 조건으로 고르기) (바로 아래 `장바구니 담기` 버튼도 함께)
6. 같은 파일 — `← 목록으로` 링크: 회색, hover 밑줄
7. `NotFoundPage.tsx` — 404 페이지
8. 정리 — `App.css` 와 그 import 줄 지우기, `index.css` 의 `.product-category` 지우기

**확인 방법**: `/products/1` 을 폰 크기(375)와 넓은 화면에서 각각 보세요. 모바일은 사진 아래 정보, 768px 이상은 사진 옆에 정보. 좋아요를 누르면 빨간 버튼, 다시 누르면 흰 버튼. `App.css` 가 없어도 멀쩡하면 성공!

### 도전 과제 — 소개 페이지 새로 디자인하기

⏱ 훈련생 실습 22분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 의 "디자인 시안 설명"을 보고 소개 페이지를 **Tailwind만으로** 새로 만들어요. (힌트만 있어요!)
- 흰 소개 상자 + 특징 카드 3개(모바일 세로, `md` 이상 가로 3칸) + 버튼 모양 링크
- 카드 hover 효과
- 힌트: `flex-col md:flex-row`, `flex-1`, `map`, `max-w-240 mx-auto`

정답은 `solutions/` 폴더에 있어요(기본·도전 모두). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — Figma 값 표를 맥락으로 Tailwind 변환

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **디자인 값 표**를 맥락으로 주기 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) Figma에서 읽은 값 표(간격·색·모서리)를 `docs/design-values.md` 로 저장해요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
@docs/design-values.md 값만 써서 ProductCard 를 Tailwind 클래스로 바꿔 줘. 표에 없는 값이 필요하면 멈추고 물어봐.
```

3. **검증**: 표에 없는 값(임의 px)이 들어갔는지 찾고, 화면을 시안과 나란히 비교해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| class를 써도 **아무 변화 없음** (오류 없음) | ① `index.css` 에 `@import "tailwindcss";` 가 없음 ② `vite.config.ts` 에 `tailwindcss()` 를 안 넣음 ③ 개발 서버를 다시 안 켬 | Step 1·2 확인 후 `Ctrl + C` → `npm run dev` |
| 특정 class 하나만 안 먹음 (오류 없음) | class 이름 오타(`rounded-xll`, `text-gray500`) — Tailwind는 모르는 class를 무시 | IntelliSense로 확인, 대응표와 비교 |
| 화면에 오류 창: `Failed to resolve import "./ProductCard.module.css"` | module 파일은 지웠는데 `import styles ...` 줄이 남음 | 그 import 줄 지우기 |
| 화면이 하얗고 Console에 `Uncaught ReferenceError: styles is not defined` | import 줄은 지웠는데 `styles.xxx` 가 아직 남음 | 그 파일에서 `styles.` 를 검색(`Ctrl + F`)해 모두 Tailwind로 |
| 조건에 따라 배경이 바뀌어야 하는데 안 바뀜 | `bg-white` 와 `bg-red-100` 을 함께 붙임 | 바뀌는 class는 조건으로 **하나만** |
| 제목이 안 굵고 문단 사이 여백이 없음 | Preflight가 기본 스타일을 지움 (정상) | `font-bold`, `mb-4` 등을 직접 붙이기 |
| `sm:` 을 붙였는데 폰에서 적용 안 됨 | `sm:` = 640px **이상**에서만 | 모바일 스타일은 접두사 없이, 큰 화면을 `sm:` 으로 |
| Tailwind class로만 꾸민 버튼에 손가락 커서가 안 나옴 | Tailwind v4 기본값(Preflight) | `cursor-pointer` |
| `error TS2741: Property 'default' is missing in type '{ selected: string; }' but required in type 'Record<FilterVariant, string>'.` | `Record` 객체에 상태 하나를 빠뜨림 | 빠진 열쇠(`default`) 추가 |
| `npm run build` 에서 `error TS6133: 'styles' is declared but its value is never read.` | `styles.` 를 다 바꿨는데 `import styles ...` 줄이 남음 | 그 import 줄과 `.module.css` 파일 지우기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `npm install tailwindcss @tailwindcss/vite` → `vite.config.ts` 플러그인 → `@import "tailwindcss";` 순서로 설치할 수 있다
- [ ] Figma 수치(px)를 Tailwind 간격 class로 바꿀 수 있다 (px ÷ 4)
- [ ] 크기표에 없는 값은 `w-[220px]` 처럼 임의 값으로 쓸 수 있다
- [ ] `flex`, `gap`, `items-center`, `justify-between` 을 Auto Layout과 짝지어 설명할 수 있다
- [ ] `hover:` 와 `transition` 으로 마우스 반응을 만들 수 있다
- [ ] 바뀌는 class만 조건으로 골라 붙일 수 있다
- [ ] 상태별 class 묶음을 `Record<FilterVariant, string>` 으로 만들고, 빠진 상태를 TS가 잡아 준다는 것을 확인했다
- [ ] `npm run build` 와 `npm run lint` 가 오류 없이 끝난다
- [ ] 모바일 우선으로 `sm:` `md:` `lg:` 반응형을 만들 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`my-shop` 은 이미 GitHub 저장소와 연결되어 있으니 커밋하고 올리기만 해요. VS Code 터미널에서 `my-shop` 폴더가 열린 상태로 칩니다.

```bash
git add .
git commit -m "style: Tailwind CSS로 헤더·카드·목록 다시 만들기 (hover, 반응형)"
git push
```

- `package.json` 이 바뀐 것(Tailwind·clsx 설치)도 함께 커밋돼요. 다른 컴퓨터에서 `npm install` 하면 Tailwind도 같이 설치돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

React Router, CSS Modules, Tailwind까지 배웠어요. 다음 시간에는 이 세 가지를 **복습**해요(React 복습 ②): 결과 맞히기 문제를 풀고, 작은 카탈로그 앱을 처음부터 만들어 봐요. (복습 회차를 건너뛰는 반은 바로 아래 미니 프로젝트로 가요)
그다음에는 이 모두를 써서 **나만의 포트폴리오 사이트**(Home / About / Projects / 프로젝트 상세)를 **처음부터 혼자** 만들어 봅니다. 따라 치기 대신 **설계 → 단계별 가이드 → 체크리스트** 로 진행해요. 오늘 만든 화면 중 마음에 드는 class 조합을 메모해 두세요!
