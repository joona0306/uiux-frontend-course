# Day 23. 서버 컴포넌트 vs 클라이언트 컴포넌트

> 📅 과정 129~130일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 82분 · 훈련생 실습 총 318분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 식당으로 치면 **서버 컴포넌트는 주방**(재료 창고에서 꺼내 요리를 완성해 내보냄), **클라이언트 컴포넌트는 손님 테이블 위의 벨·소스통**(손님이 직접 누르고 뿌리는 것)이에요.
> 오늘은 Day 16의 **상품 카드 목록 앱**을 Next.js로 옮기면서, 데이터는 서버에서 읽고 좋아요·필터는 브라우저에서 동작하게 나눠 봅니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

> 📘 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 서버 컴포넌트와 클라이언트 컴포넌트가 **어디서 실행되는지** 설명하고, `'use client'`가 필요한 때를 고를 수 있다.
- [ ] 서버 컴포넌트에서 `async`/`await`로 데이터를 읽어 화면에 그릴 수 있다.
- [ ] 서버에서 읽은 데이터를 props로 클라이언트 컴포넌트에 넘겨 좋아요·필터를 만들고, 그 props에 타입(`Product[]`, `boolean`)을 붙일 수 있다.
- [ ] `'use client'` 인 Context Provider를 layout에서 `{children}` 에만 씌워, 여러 컴포넌트가 같은 찜 목록을 보게 할 수 있다.
- [ ] "이 값은 어디에 둘까?"(서버 / URL / `useState` / Context)를 값마다 골라 말할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 서버 (Server) | 웹사이트 파일을 내주는 컴퓨터. 수업 중에는 `npm run dev`를 켠 **내 컴퓨터**, 배포하면 **Vercel의 컴퓨터** |
| 클라이언트 (Client) | 사이트를 보는 사람의 **브라우저** |
| 서버 컴포넌트 (Server Component) | 서버에서만 실행되어 **완성된 화면(HTML)** 으로 보내지는 컴포넌트. Next.js `app/` 안의 컴포넌트는 **기본이 서버 컴포넌트** |
| 클라이언트 컴포넌트 (Client Component) | 브라우저에서도 실행되어 **클릭·입력에 반응**하는 컴포넌트. 파일 맨 위에 `'use client'` |
| `'use client'` (유즈 클라이언트) | "이 파일부터는 브라우저에서도 돌아야 해요" 라는 **경계 표시**. 함수나 변수가 아니라 파일 맨 첫 줄에 쓰는 약속된 문장 |
| 경계 (Boundary) | 서버 쪽과 브라우저 쪽이 나뉘는 선. `'use client'` 파일이 불러오는(import) 컴포넌트도 모두 브라우저 쪽으로 넘어간다 |
| 직렬화 (Serialize) | 서버 → 브라우저로 props를 보낼 수 있게 **글자(JSON 같은 모양)로 바꾸는 것**. 숫자·문자·배열·객체는 되고, **함수는 안 된다** |
| 데이터 불러오기 (Data fetching) | 화면에 필요한 데이터를 파일·데이터베이스·API에서 가져오는 일 |
| `readFile` | 서버(Node.js)에서 파일 내용을 읽는 함수. 브라우저에서는 쓸 수 없다 |
| 터미널 로그 | `npm run dev`를 켠 터미널에 찍히는 글. 서버에서 실행된 `console.log`가 여기 나온다 |
| Context / Provider (컨텍스트 / 프로바이더) | Day 17에서 배운 "여러 컴포넌트가 props 없이 같이 쓰는 값"과 그 값을 나눠 주는 감싸는 컴포넌트. Provider 는 state를 가지므로 Next.js에서는 **클라이언트 컴포넌트** |
| `satisfies` (새티스파이즈) | "이 값이 이 타입 약속을 지키는지 **검사만** 해요" 라는 표기. 값의 타입을 바꾸지는 않아요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 6분 (합계 9분)

오늘은 포트폴리오가 아닌 **새 프로젝트** `next-shop`을 만들어요.

1. VS Code **File → Open Folder…** 로 Day 21에 만든 `next-course` 폴더를 엽니다. (`next-portfolio` **안이 아니라** 그 바깥 폴더예요!)
2. 터미널(``Ctrl + ` ``)이 `...\next-course>` 인지 확인하고 실행합니다. Day 21과 거의 같은데 **`--no-tailwind`** 만 달라요.
   ```bash
   npx create-next-app@latest next-shop --ts --no-tailwind --eslint --app --no-src-dir --no-react-compiler --no-cache-components --import-alias "@/*" --no-agents-md --use-npm
   ```
   > 💡 왜 Tailwind를 끄나요? Day 08·16에서 만든 **상품 앱 CSS를 그대로** 쓸 거라서예요. Tailwind는 기본 스타일을 초기화(제목 굵기 등)해서 그 CSS와 모양이 달라져요.
3. 끝나면 **File → Open Folder…** 로 `next-course\next-shop` 폴더를 엽니다.

```
next-shop/
├─ app/
│  ├─ globals.css      ← Step 1에서 상품 앱 CSS로 바꿈
│  ├─ layout.tsx       ← Step 1에서 다시 씀
│  ├─ page.tsx         ← Step 3에서 다시 씀
│  └─ page.module.css  ← 안 쓰므로 Step 1에서 지움
├─ components/         ← 오늘 만듦
├─ context/            ← 오늘 만듦 (Step 8)
├─ data/               ← 오늘 만듦
├─ lib/                ← 오늘 만듦
├─ types.ts            ← Step 1에서 복사 (Product 타입)
└─ public/
   └─ images/          ← Step 1에서 상품 사진 8개 복사
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 서버 컴포넌트와 클라이언트 컴포넌트

> ⏱ [첫날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 15분 (합계 20분)

### 개념 이해

⏱ 강사 설명 5분

Vite React(Day 11~20)에서는 **모든 컴포넌트가 브라우저에서** 실행됐어요. 브라우저가 JS를 받아서 화면을 그렸죠. Next.js는 컴포넌트를 둘로 나눠요.

```
        서버 (내 컴퓨터 / Vercel)                      브라우저 (사용자)
 ┌──────────────────────────────┐            ┌──────────────────────────┐
 │ 서버 컴포넌트 (기본)            │   HTML     │ 받은 화면을 바로 보여 줌      │
 │ - 파일·DB 읽기 OK              │ ────────▶  │                          │
 │ - 비밀 키 사용 OK               │            │ 클라이언트 컴포넌트          │
 │ - 클릭·useState ✕              │  + 필요한 JS │ - 클릭, 입력, useState OK  │
 └──────────────────────────────┘            └──────────────────────────┘
```

| 이런 게 필요하면 | 고를 것 |
|---|---|
| `useState`, `useEffect`, `onClick`·`onChange` 같은 이벤트 | **클라이언트** (`'use client'`) |
| `window`, `localStorage` 같은 브라우저 기능 | **클라이언트** |
| 파일·데이터베이스·API에서 데이터 읽기 | **서버** (기본) |
| API 비밀 키처럼 사용자에게 보이면 안 되는 값 | **서버** |
| 그냥 보여 주기만 하는 화면(제목, 카드 모양) | **서버** (브라우저로 보내는 JS가 줄어 빨라요) |

> 💡 Day 21~22에서 만든 페이지들은 클릭해서 바뀌는 게 없었죠? 그래서 전부 서버 컴포넌트였고, 그래서 `async`/`await`를 그냥 쓸 수 있었어요.

### ✍️ 따라 치기 — Step 1. 상품 데이터·CSS·사진 넣기

⏱ 훈련생 실습 13분

1. **데이터와 타입**: 프로젝트 맨 위에 `data` 폴더를 만들고, 강의 자료의 `docs/shared/products.json`(공통 데이터 기준 파일)을 `next-shop/data/products.json`으로 **복사**합니다. (Day 08·16과 같은 상품 8개) 그리고 `docs/shared/types.ts` 를 `next-shop/types.ts`(프로젝트 맨 위, `app`과 같은 높이)로 **복사**합니다. `Product`·`Category` 타입이 들어 있어요. (Day 14에서 쓴 것과 같은 파일이에요.)
2. **CSS**: 강의 자료의 `docs/shared/product-app.css`(Day 08·16과 같은 상품 앱 CSS 기준 파일)를 열어 전체 복사 → 내 `app/globals.css`의 내용을 **전부 지우고** 붙여넣기.
3. `app/page.module.css` 파일을 **삭제**합니다. (오른쪽 클릭 → Delete)
4. `app/layout.tsx`를 **전부 지우고** 칩니다.
```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MY SHOP',
  description: 'Next.js로 다시 만든 상품 카드 목록 앱',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
```
5. **사진**: 프로젝트 맨 위의 `public` 폴더 안에 `images` 폴더를 만들고, 강의 자료 `docs/shared/images/` 의 상품 사진 8개(`shirt.jpg` `knit.jpg` `denim.jpg` `chino.jpg` `sneakers.jpg` `loafer.jpg` `crossbag.jpg` `tote.jpg`)를 **복사**합니다. `products.json`의 `"image": "/images/shirt.jpg"` 가 바로 `public/images/shirt.jpg` 파일이에요. 내 `public` 폴더의 사진이라서 `next.config.ts`는 **고치지 않아요.** (Day 22 참고 상자처럼 다른 웹사이트 사진을 쓸 때만 설정이 필요해요.)

### 🔍 결과 확인

⏱ 훈련생 실습 2분

아직 **화면으로 확인할 것은 없어요.** 재료(데이터·CSS·사진)만 넣은 단계예요. 지금 `npm run dev`를 켜면 `app/page.tsx`가 create-next-app이 만든 그대로라 지운 `page.module.css`를 찾다가 `Module not found: Can't resolve './page.module.css'` 오류가 나요. Step 3에서 `page.tsx`를 새로 쓰면 사라지니 걱정 마세요.

---

## 2. 서버에서 데이터 불러오기

> ⏱ [첫날 1~3교시] 강사 설명 총 16분 · 훈련생 실습 총 61분 (합계 77분)

### 개념 이해

⏱ 강사 설명 3분

Day 16 `App.tsx`에서는 브라우저가 데이터를 불러오느라 이런 것들이 필요했죠. (요약이에요. 읽기만 하세요)
```tsx
// Day 16 (브라우저에서): 화면을 먼저 그린 뒤 → useEffect 안에서 불러오고 → state에 넣어 다시 그리기
const [products, setProducts] = useState<Product[]>([]);
const [isLoading, setIsLoading] = useState(true);   // "불러오는 중..." 표시용
const [error, setError] = useState('');             // 실패 문구용
useEffect(() => {
  let ignore = false;                               // 늦게 온 응답 무시용
  async function loadProducts() {
    try { /* await fetch → response.ok 확인 → await json() → setProducts */ }
    catch (err) { /* setError(...) */ }
    finally { /* setIsLoading(false) */ }
  }
  loadProducts();
  return () => { ignore = true; };
}, []);
```
서버 컴포넌트는 **데이터를 다 읽은 다음에** 화면을 완성해서 보내요. 그래서 이 부분에서는 `useState`도 `useEffect`도, `ignore`도, "불러오는 중…" 화면도 필요 없어요. 그냥 **`await`로 기다리면** 끝이에요. (파일을 못 읽는 것 같은 실패 처리는 Next.js의 오류 화면 기능으로 따로 다루는데, 이 수업에서는 넘어가요.)

### ✍️ 따라 치기 — Step 2. 서버에서 상품 데이터 읽기

⏱ 훈련생 실습 10분

프로젝트 맨 위에 `lib` 폴더를 만들고, 그 안에 `products.ts`를 만들어 칩니다.
```tsx
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { Product } from '@/types';

export async function getProducts(): Promise<Product[]> {
  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const text = await readFile(filePath, 'utf8');
  const products: Product[] = JSON.parse(text);
  return products;
}
```
같은 `lib` 폴더에 `utils.ts`를 하나 더 만들어 칩니다. Day 08·16의 `utils.ts`와 **똑같은** 가격 모양 도구예요.
```tsx
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

아직 **화면 변화는 없어요.** 데이터를 읽는 함수와 가격 도구를 만들어만 둔 단계예요. 다음 Step에서 페이지가 이 함수들을 불러 써요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `import { readFile } from 'node:fs/promises';` | Node.js에 들어 있는 **파일 읽기** 기능. `node:`는 "Node.js 기본 도구"라는 표시 |
| `import path from 'node:path';` | 폴더 경로를 운영체제(Windows/Mac)에 맞게 이어 붙여 주는 도구 |
| `process.cwd()` | 지금 프로젝트 폴더 위치 (예: `C:\...\next-shop`) |
| `path.join(..., 'data', 'products.json')` | → `C:\...\next-shop\data\products.json` |
| `await readFile(filePath, 'utf8')` | 파일 내용을 **글자로** 읽기 (한글이 깨지지 않게 `utf8`) |
| `JSON.parse(text)` | JSON 글자 → JS 배열로 (Day 07) |
| `): Promise<Product[]>` | 이 함수가 **돌려주는 값**의 타입: "나중에 도착하는 `Product` 배열". `async` 함수는 항상 Promise 를 돌려줘요 (Day 16) |
| `const products: Product[] = JSON.parse(text);` | `JSON.parse` 는 무엇이 나올지 몰라요(`any`). `: Product[]` 는 "이 모양일 거예요" 라는 **약속**이지 검사가 아니에요. 파일 내용이 이 모양과 다르면 TypeScript도 알아채지 못해요. 그래서 이 파일은 우리가 직접 관리하는 데이터에만 써요 |
| `(price: number) =>` | `formatPrice` 에 글자를 넣으면 빨간 밑줄 — Day 16 `utils.ts` 와 같아요 |
| `formatPrice(39000)` | → `'39,000원'`. `'ko-KR'`을 꼭 넣어 서버와 브라우저의 숫자 표기를 같게 해요 |

> 💡 이 코드는 브라우저에서는 **절대 돌 수 없어요.** 브라우저가 내 컴퓨터 파일을 마음대로 읽으면 큰일이겠죠? 서버 컴포넌트라서 가능한 일이에요.

### ✍️ 따라 치기 — Step 3. 페이지에 상품 목록 그리기

⏱ 훈련생 실습 18분

`app/page.tsx`를 **전부 지우고** 칩니다. 먼저 위쪽.
```tsx
import { getProducts } from '@/lib/products';
import { formatPrice } from '@/lib/utils';

export default async function HomePage() {
  const products = await getProducts();
  console.log('상품 개수:', products.length);

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>
```
이어서 목록 상자와 닫는 부분.
```tsx
      <ul className="product-list">
        {/* 카드가 여기에 들어가요 */}
      </ul>
    </>
  );
}
```
마지막으로 `{/* 카드가 여기에 들어가요 */}` 줄을 지우고 그 자리에 카드를 칩니다.
```tsx
        {products.map((product) => (
          <li key={product.id} className="product-card">
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h2 className="product-name">{product.name}</h2>
              <p className="product-price">{formatPrice(product.price)}</p>
            </div>
          </li>
        ))}
```
터미널에서 개발 서버를 켜고 `localhost:3000` 을 엽니다.
```bash
npm run dev
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`console.log('상품 개수:', products.length);` 는 **어디에** 찍힐까요? 브라우저 콘솔? 터미널? 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 화면: `MY SHOP` 헤더 아래 카드 8개(`린넨 셔츠` … `캔버스 토트백`), 가격은 `39,000원` 모양.
- **VS Code 터미널**: 페이지를 열 때마다 `상품 개수: 8` 이 찍혀요. 서버에서 실행됐다는 증거예요.
- 브라우저 콘솔(F12 → Console)에도 `Server` 라는 회색 꼬리표가 붙은 `상품 개수: 8` 이 보일 거예요. 개발할 때 보기 편하라고 Next.js가 서버 로그를 **옮겨 보여 주는 것**이에요. 꼬리표가 `Server`라는 걸 꼭 확인하세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `export default async function HomePage()` | **컴포넌트에 `async`!** Vite React에서는 못 하던 일이에요. 서버 컴포넌트라서 가능해요 |
| `const products = await getProducts();` | 파일을 다 읽을 때까지 기다린 뒤 배열 받기. 기다리는 동안 화면을 보내지 않으니 "빈 화면"이 없어요. `getProducts` 가 `Promise<Product[]>` 를 돌려주니, `await` 한 `products` 는 `Product[]` 로 **저절로 추론**돼요 (그래서 아래 `product.` 에서 자동완성이 돼요) |
| `<> ... </>` | 여러 덩어리를 감싸는 빈 껍데기(Fragment). 화면에는 아무 태그도 안 생겨요 |
| `formatPrice(product.price)` | Step 2에서 만든 가격 도구. `39000` → `'39,000원'` |
| `className="product-card"` | Day 08·16의 클래스 이름 그대로 → 같은 CSS가 그대로 먹어요 |

### ✍️ 따라 치기 — Step 4. 상품 카드 컴포넌트로 나누기

⏱ 훈련생 실습 20분

프로젝트 맨 위에 `components` 폴더를 만들고 `ProductCard.tsx`를 만들어 칩니다.
```tsx
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

// 카드가 받는 값: 상품 하나
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="product-card">
      <Image
        className="product-image"
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
      />
```
이어서 같은 파일에 칩니다.
```tsx
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      <button className="like-btn" type="button" aria-label="좋아요">♡</button>
    </li>
  );
}
```
`app/page.tsx`에서는 맨 위의 `import { formatPrice } from '@/lib/utils';` 줄을 아래로 **바꾸고**(가격 표시는 이제 카드가 맡으니까요),
```tsx
import ProductCard from '@/components/ProductCard';
```
`<li key={product.id} className="product-card">` 부터 그 짝인 `</li>` 까지 7줄을 지우고 한 줄로 바꿉니다.
```tsx
          <ProductCard key={product.id} product={product} />
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

카드에 상품 사진과 오른쪽 위 하트 버튼 `♡`이 생겼어요. (사진 대신 `alt` 글자(상품 이름)만 보이면 `public/images/` 에 사진 8개가 있는지, 파일 이름이 맞는지 확인하세요 — Step 1의 5번) 하트를 눌러 보세요. **아무 일도 안 일어나요.** 아직 클릭 처리가 없으니까요.

### 💥 일부러 틀려 보기 — 서버 컴포넌트에 useState

⏱ 훈련생 실습 5분

Day 13처럼 `ProductCard.tsx`에서 바로 좋아요를 만들어 볼까요? `ProductCard.tsx` **맨 위**에 한 줄,
```tsx
import { useState } from 'react';
```
`export default function ProductCard({ product }: ProductCardProps) {` **바로 아래**에 한 줄을 추가하고 저장해 보세요.
```tsx
  const [liked, setLiked] = useState(product.liked);
```
화면에 빨간 오류 창이 뜨고 터미널에도 나와요.
```
Error: You're importing a module that depends on `useState` into a React Server Component module.
This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.

Import trace:
  Server Component:
    ./components/ProductCard.tsx
    ./app/page.tsx
```
- "`useState`를 쓰는 코드를 **서버 컴포넌트**에 불러왔어요. 이건 **클라이언트 컴포넌트**에서만 돼요."
- "고치려면 파일(또는 그 부모)에 `"use client"`를 표시하세요."
- `Import trace` → `app/page.tsx`가 `ProductCard.tsx`를 불러왔고, 둘 다 `Server Component`라고 알려 줘요.

(`useState(product.liked)` 의 타입은 `product.liked` 가 `boolean` 이라 `boolean` 으로 추론돼요. 타입은 문제가 없는데 **서버냐 클라이언트냐** 가 문제라서, 이 오류는 TypeScript가 아니라 Next.js가 알려 줘요.)

방금 추가한 **두 줄을 지워** 원래대로 돌려 두세요. 카드 전체를 클라이언트로 만들기보다, **하트 버튼만** 떼어 클라이언트 컴포넌트로 만들 거예요.

---

## 3. 'use client' — 클릭에 반응하는 부분만 클라이언트로

> ⏱ [첫날 3~4교시] 강사 설명 총 10분 · 훈련생 실습 총 28분 (합계 38분)

### 개념 이해

⏱ 강사 설명 2분

Figma 프로토타입으로 치면, 화면 전체에 인터랙션을 거는 게 아니라 **하트 아이콘 하나에만** 클릭 인터랙션을 거는 거예요. 브라우저로 보내는 JS가 그만큼 줄어요.

```
page.tsx (서버) ─▶ ProductCard (서버) ─▶ LikeButton ('use client' → 브라우저에서도 실행)
```

### ✍️ 따라 치기 — Step 5. 좋아요 버튼을 클라이언트 컴포넌트로

⏱ 훈련생 실습 16분

`components/LikeButton.tsx`를 만들고 칩니다. **첫 줄의 `'use client';`** 를 빼먹지 마세요.
```tsx
'use client';

import { useState } from 'react';

// 서버 컴포넌트(ProductCard)에서 받는 값의 모양
type LikeButtonProps = {
  initialLiked: boolean;
};

export default function LikeButton({ initialLiked }: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);

  function handleClick() {
    setLiked(!liked);
    console.log('좋아요 상태:', !liked);
  }
```
이어서 같은 파일에 칩니다.
```tsx
  return (
    <button className="like-btn" type="button" aria-label="좋아요" onClick={handleClick}>
      {liked ? '♥' : '♡'}
    </button>
  );
}
```
`components/ProductCard.tsx`에서는 맨 위 import 아래에 한 줄 추가하고,
```tsx
import LikeButton from '@/components/LikeButton';
```
`<button className="like-btn" ...>♡</button>` 한 줄을 아래로 바꿉니다.
```tsx
      <LikeButton initialLiked={product.liked} />
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

하트를 누르면 `좋아요 상태: true` 는 **어디에** 찍힐까요? Step 3의 `상품 개수: 8`과 같은 곳일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 하트를 누르면 `♡` ↔ `♥` 로 바뀌어요.
- `좋아요 상태: true` 는 **브라우저 콘솔에만** 찍히고 `Server` 꼬리표가 없어요. VS Code 터미널에는 안 나와요. 클릭 처리는 **브라우저에서** 실행되니까요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `'use client';` | 파일 **맨 첫 줄**(모든 import보다 위)에. 이 파일은 클라이언트 컴포넌트. (`examples/`처럼 그 위에 `//` 주석만 있는 건 괜찮아요) |
| `{ initialLiked }: LikeButtonProps` | 서버 컴포넌트(ProductCard)가 넘겨준 처음 값. `type LikeButtonProps` 로 "참/거짓 하나를 받아요"라고 적어 뒀어요. `true`/`false`는 글자로 바꿔 보낼 수 있어서(직렬화) 서버 → 클라이언트로 넘길 수 있어요 |
| `useState(initialLiked)` | Day 13 그대로. 처음 값만 props에서 받아요. `initialLiked` 가 `boolean` 이라 `liked` 도 `boolean` 으로 **추론**돼요 |
| `ProductCard`는 그대로 서버 | 카드 모양은 서버에서 완성, 하트만 브라우저에서 동작 |

### 💥 일부러 틀려 보기 — props 타입이 틀리면?

⏱ 훈련생 실습 3분

`components/ProductCard.tsx` 에서 `<LikeButton initialLiked={product.liked} />` 를 `<LikeButton initialLiked="true" />` 로 바꾸고 `npm run build` 를 쳐 보세요.
```
components/ProductCard.tsx(32,12): error TS2322: Type 'string' is not assignable to type 'boolean'.
Failed to type check.
```
"`initialLiked` 는 참/거짓(`boolean`)인데 글자(`string`) `"true"` 를 줬어요" 라는 뜻이에요. 서버 → 클라이언트로 값을 넘길 때도 **타입이 맞는지** TS가 봐 줘요. (줄·칸 숫자는 내 파일에 따라 달라요.) 확인했으면 되돌려 두세요.

### 🤔 방금 친 줄 중 하나를 말해 보기

⏱ 훈련생 실습 2분

`type LikeButtonProps = { initialLiked: boolean; };` 가 무엇을 막아 주는지 한 문장으로 말해 보세요. (예: "`LikeButton` 에 참/거짓이 아닌 값을 넘기면 빨간 밑줄로 알려 줘요.")

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

- `'use client'`는 "이 파일부터 브라우저 쪽" 이라는 **경계선**이에요. 경계 아래로 불러오는 컴포넌트들은 모두 브라우저 쪽에 함께 실려 가요. 그래서 **필요한 가장 작은 부분**에만 붙여요.
- 서버 컴포넌트가 클라이언트 컴포넌트에 넘길 수 있는 props는 **숫자·문자·참거짓·배열·객체**예요. `onClick` 같은 **함수는 넘길 수 없어요**(서버의 함수를 글자로 바꿔 브라우저로 보낼 수 없으니까요). 그래서 `onClick`은 클라이언트 컴포넌트 **안에서** 만들었어요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `data/products.json`에서 `"린넨 셔츠"`의 `"liked": false` 를 `true`로 바꾸고 저장 → 새로고침하면 그 카드만 `♥`로 시작해요. (데이터 → 서버 → props → 클라이언트 처음 값) 확인 후 `false`로 되돌려 두세요.
- `LikeButton.tsx` 첫 줄 `'use client';` 를 지우고 저장하면 어떤 오류가 날지 예상해 보세요. (힌트: 바로 위 "일부러 틀려 보기"와 같은 종류) 확인 후 되돌려 두세요.

---

## 4. 서버에서 읽고, 클라이언트에서 거르기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 11분 · 훈련생 실습 총 46분 (합계 57분)

### 개념 이해

⏱ 강사 설명 3분

카테고리 버튼(전체/상의/하의/신발/가방)은 **어떤 버튼을 눌렀는지 기억**(useState)해야 하니 클라이언트 컴포넌트예요. 그런데 데이터 읽기(`readFile`)는 서버에서만 돼요. 그래서 이렇게 나눠요.

> 💡 Day 22 Step 13에서는 필터를 **주소(`?tag=`)** 에 담았죠. 오늘은 "서버와 클라이언트를 나누는 연습"이 목적이라 일부러 `useState` 로 만들어요. 실제 서비스에서 링크로 공유·북마크해야 하는 필터라면 주소에 담는 쪽이 맞아요(6절 정리표).

```
page.tsx (서버)          : 데이터 읽기  ─── products (props) ───▶
ProductBrowser (클라이언트): 버튼 state, 거르기, 목록 그리기
  └ ProductCard          : ProductBrowser가 불러오니 이제 브라우저 쪽에서도 실행
      └ LikeButton       : 하트
```

### ✍️ 따라 치기 — Step 6. 카테고리 필터 만들기

⏱ 훈련생 실습 31분

`components/ProductBrowser.tsx`를 만들고 칩니다. state 이름은 Day 08·16과 같은 `selectedCategory`예요. 먼저 위쪽.
```tsx
'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import type { Category, Product } from '@/types';

// 고를 수 있는 값: '전체' 또는 카테고리 4개 중 하나 (유니언 타입, Day 14)
type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

// 서버(page.tsx)에서 넘겨받는 데이터의 모양
type ProductBrowserProps = {
  products: Product[];
};

export default function ProductBrowser({ products }: ProductBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');

  const visibleProducts = products.filter(
    (product) => selectedCategory === '전체' || product.category === selectedCategory
  );
```
이어서 `return`과 헤더(검색창은 아직 모양만).
```tsx
  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <input className="search" type="text" placeholder="상품 이름 검색" />
      </header>
```
이어서 카테고리 버튼 줄.
```tsx
      <nav className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>
```
이어서 개수와 목록.
```tsx
      <p className="result-count">{visibleProducts.length}개 상품</p>

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
```
마지막으로 빈 상태와 닫는 부분.
```tsx
      {visibleProducts.length === 0 && (
        <p className="empty">조건에 맞는 상품이 없어요.</p>
      )}
    </>
  );
}
```
(검색창은 모양만 있어요. 동작은 오늘의 **기본 과제**예요.)

### 🔍 결과 확인

⏱ 훈련생 실습 2분

아직 **화면은 그대로**예요. 컴포넌트를 만들기만 했고, 페이지(`page.tsx`)가 아직 이걸 쓰지 않으니까요. 다음 Step에서 연결해요.

### ✍️ 따라 치기 — Step 7. 페이지와 필터 연결하기

⏱ 훈련생 실습 8분

`app/page.tsx`를 이렇게 **바꿉니다.** `ProductCard` import 줄을 `ProductBrowser` import로 바꾸고, `return ( ... );` 전체를 한 줄로 바꿔요.
```tsx
import { getProducts } from '@/lib/products';
import ProductBrowser from '@/components/ProductBrowser';

export default async function HomePage() {
  const products = await getProducts();
  console.log('상품 개수:', products.length);

  return <ProductBrowser products={products} />;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 맨 위에 버튼 줄 `전체 상의 하의 신발 가방`, 그 아래 `8개 상품`.
- **신발**을 누르면 버튼이 검게 바뀌고(`is-active`) `2개 상품` — `캔버스 스니커즈`, `레더 로퍼`.
- 하트도 여전히 잘 눌려요.

Day 16과 **거의 같은 화면**이에요. 검색은 오늘 **기본 과제**로 남겨 두었고, Day 16 과제에서 더했던 좋아요 개수 표시·정렬 등은 빼서 서버/클라이언트 나누기에 집중했어요. 다른 점은 데이터를 서버에서 미리 읽어 HTML에 담아 보냈다는 것. 브라우저에서 새로고침하면 "불러오는 중"이나 빈 화면 없이 카드가 바로 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `<ProductBrowser products={products} />` | 서버에서 읽은 배열을 클라이언트 컴포넌트로. 배열·객체는 넘길 수 있어요. `products` 가 `Product[]` 라서 `ProductBrowserProps` 와 딱 맞아요 |
| `useState<CategoryFilter>('전체')` | 처음 값 `'전체'` 만 보면 TS는 그냥 `string` 이라고 생각해요. `<CategoryFilter>` 로 "`'전체'` 아니면 카테고리 넷 중 하나"라고 알려 주면 `setSelectedCategory('모자')` 같은 실수를 막아 줘요 (Day 14) |
| `selectedCategory === '전체' \|\| product.category === selectedCategory` | '전체'면 모두 통과, 아니면 고른 카테고리만 (Day 16과 같은 생각, 같은 이름) |
| `visibleProducts.length === 0 && (...)` | 0개일 때만 빈 상태 문구 (Day 14 조건부 렌더링) |
| `ProductCard`에 `'use client'`가 없는데? | `ProductBrowser`(클라이언트)가 불러오므로 경계 안쪽 → 브라우저 쪽에 함께 실려 가요. **표시는 한 번, 경계에만** |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `categories` 배열 끝에 `'모자'`를 추가하면? `'모자'` 에 **빨간 밑줄**이 생겨요. `CategoryFilter` 에 없는 값이라서요 (`Type '"모자"' is not assignable to type 'CategoryFilter'.`). 타입이 오타·없는 값을 미리 막아 줘요. 확인한 뒤 지워 두세요.
- `useState<CategoryFilter>('전체')` 의 `'전체'`를 `'가방'`으로 바꾸면 처음 화면이 어떻게 될까요? 확인 후 되돌려 두세요.

### 참고 — 다른 서버의 API를 부를 때 (읽기만 하세요)

⏱ 강사 설명 2분

오늘은 프로젝트 안의 파일을 읽었지만, 바깥 API를 부를 때도 서버 컴포넌트에서는 이렇게 **await 두 번**이면 돼요. (이 수업은 인터넷 상태에 흔들리지 않도록 로컬 파일을 써요.)
```tsx
export default async function Page() {
  const res = await fetch('https://api.example.com/products');
  const products = await res.json();
  return <ProductBrowser products={products} />;
}
```
API 비밀 키가 필요한 경우에도 서버 컴포넌트 안에서만 쓰면 사용자 브라우저에 노출되지 않아요.

---

## 5. 여러 곳이 같이 쓰는 값 — Context로 찜 개수 보여 주기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 70분 (합계 82분)

### 개념 이해

⏱ 강사 설명 3분

헤더에 **`♥ 찜 3`** 처럼 지금 하트를 누른 상품 개수를 보여 주고 싶어요. 그런데 하트 상태(`liked`)는 지금 **각 `LikeButton` 안에 갇혀** 있어서, 헤더는 알 수가 없어요.

```
ProductBrowser ─ 헤더 ─ 찜 개수  ← 알고 싶은 곳
              └ 목록 ─ ProductCard ─ LikeButton  ← 값이 있는 곳
```
어떻게 나눠 줄까요? 순서대로 생각해 봐요. (react.dev도 이 순서를 권해요.)
1. **props** 로 내려보내기 — 층이 얕으면 이게 가장 쉬워요.
2. **`children`** 으로 넘겨 층 줄이기 (Day 15).
3. 그래도 여러 컴포넌트·여러 페이지가 같이 써야 하면 **Context** (Day 17의 `CartContext`와 같은 방법).

오늘은 3번을 써요. Next.js에서는 한 가지가 달라요. Context의 **Provider 는 state 를 가지므로 클라이언트 컴포넌트**(`'use client'`)여야 해요. 그래도 layout 전체를 클라이언트로 만들 필요는 없어요. **`{children}` 만 Provider 로 감싸면** layout 은 서버 컴포넌트로 그대로 있어요. (Next.js 공식 문서도 Provider 는 가능한 안쪽에서 `children` 을 감싸라고 안내해요.)

### ✍️ 따라 치기 — Step 8. WishContext 만들기

⏱ 훈련생 실습 26분

프로젝트 맨 위에 `context` 폴더를 만들고, 그 안에 `WishContext.ts` 를 만들어 칩니다. Day 17 `CartContext.ts` 와 **같은 모양**이에요.
```tsx
import { createContext, useContext } from 'react';

export type WishContextValue = {
  wishIds: number[];
  toggleWish: (id: number) => void;
};

export const WishContext = createContext<WishContextValue | null>(null);

export function useWish() {
  const context = useContext(WishContext);
  if (!context) {
    throw new Error('useWish는 WishProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}
```
같은 폴더에 `WishProvider.tsx` 를 만들어 칩니다. **첫 줄의 `'use client';`** 를 잊지 마세요.
```tsx
'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { WishContext } from '@/context/WishContext';
import type { WishContextValue } from '@/context/WishContext';

type WishProviderProps = {
  children: ReactNode;
  initialWishIds: number[];
};

export default function WishProvider({ children, initialWishIds }: WishProviderProps) {
  const [wishIds, setWishIds] = useState(initialWishIds);

  function toggleWish(id: number) {
    if (wishIds.includes(id)) {
      setWishIds(wishIds.filter((wishId) => wishId !== id));
    } else {
      setWishIds([...wishIds, id]);
    }
  }

  const value = { wishIds, toggleWish } satisfies WishContextValue;

  return <WishContext value={value}>{children}</WishContext>;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

**화면 변화는 아직 없어요.** 값을 나눠 주는 부품만 만든 단계예요. 다음 Step에서 layout에 씌우고 꺼내 써요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `createContext<WishContextValue \| null>(null)` | 처음 값이 `null` 이라서 "값이 있거나(`WishContextValue`) 없거나(`null`)"라고 타입을 적어요. Provider 밖에서는 정말 값이 없으니까요 |
| `if (!context) { throw new Error(...) }` | Provider 로 안 감쌌으면 **바로 알려 주고 멈춰요.** 이 `if` 를 지난 아래에서는 `context` 가 `WishContextValue` 라고 TS가 **좁혀서** 알아요(Day 22 `notFound()` 와 같은 생각). 그래서 쓰는 쪽은 `null` 확인이 필요 없어요 |
| `children: ReactNode` | "화면에 그릴 수 있는 무엇이든" — Day 12 `children` 과 같아요. `import type` 으로 가져와요 |
| `initialWishIds: number[]` | 서버(layout)가 읽은 데이터로 만든 **처음 찜 목록**을 받아요. 숫자 배열은 서버 → 클라이언트로 넘길 수 있어요(직렬화) |
| `useState(initialWishIds)` | 처음 값이 `number[]` 라서 타입을 안 적어도 `wishIds` 는 `number[]` 로 추론돼요 |
| `{ wishIds, toggleWish } satisfies WishContextValue` | "이 객체가 `WishContextValue` 약속을 지키는지 **검사만**" 해요. 함수 이름을 `toggle` 로 틀리거나 빠뜨리면 이 줄에서 바로 빨간 밑줄이 나요. `const value: WishContextValue = ...` 로 써도 비슷한 일을 해요. 실무 코드에서 `satisfies` 를 만나면 "검사만 하는 표기"라고 읽으면 돼요 |
| `<WishContext value={value}>` | Day 17과 같은 React 19 표기 (`.Provider` 를 붙이지 않아요) |

### ✍️ 따라 치기 — Step 9. 헤더에 찜 개수 보여 주기

⏱ 훈련생 실습 32분

**① layout 에 씌우기.** `app/layout.tsx` 를 열어 맨 위 import 들에 두 줄을 추가하고,
```tsx
import { getProducts } from '@/lib/products';
import WishProvider from '@/context/WishProvider';
```
`export default function RootLayout` 줄을 `async` 로 바꾸고, `return` **위**에 처음 찜 목록을 만들고, `{children}` 을 Provider 로 감쌉니다.
```tsx
export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const products = await getProducts();
  const initialWishIds = products.filter((product) => product.liked).map((product) => product.id);

  return (
    <html lang="ko">
      <body>
        <WishProvider initialWishIds={initialWishIds}>{children}</WishProvider>
      </body>
    </html>
  );
}
```
**② 찜 개수 컴포넌트.** `components/WishCount.tsx` 를 만들고 칩니다.
```tsx
'use client';

import { useWish } from '@/context/WishContext';

export default function WishCount() {
  const { wishIds } = useWish();

  return <span className="wish-count">♥ 찜 {wishIds.length}</span>;
}
```
**③ 하트 버튼이 Context 를 쓰게.** `components/LikeButton.tsx` 를 아래처럼 **바꿉니다.** (`useState` 는 이제 필요 없어요.)
```tsx
'use client';

import { useWish } from '@/context/WishContext';

type LikeButtonProps = {
  productId: number;
};

export default function LikeButton({ productId }: LikeButtonProps) {
  const { wishIds, toggleWish } = useWish();
  const liked = wishIds.includes(productId);

  return (
    <button
      className="like-btn"
      type="button"
      aria-label="좋아요"
      onClick={() => toggleWish(productId)}
    >
      {liked ? '♥' : '♡'}
    </button>
  );
}
```
`components/ProductCard.tsx` 에서는 `<LikeButton initialLiked={product.liked} />` 를 아래로 바꿉니다.
```tsx
      <LikeButton productId={product.id} />
```
**④ 헤더에 넣기.** `components/ProductBrowser.tsx` 맨 위에 `import WishCount from '@/components/WishCount';` 를 추가하고, 검색창 `<input ... />` **바로 아래**(`</header>` 위)에 한 줄을 추가합니다.
```tsx
        <WishCount />
```
**⑤ 모양.** `app/globals.css` **맨 아래**에 추가합니다.
```css
.wish-count {
  font-size: 14px;
  color: #ff3b30;
  white-space: nowrap;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

하트를 3개 누르면 헤더의 숫자는 몇이 될까요? 새로고침하면요? (찜 목록을 어디에 저장했는지 생각해 보세요.)

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 헤더 오른쪽에 `♥ 찜 0`. 하트를 누르면 `♥ 찜 1`, `♥ 찜 2` …로 **카드 밖의 헤더 숫자가 같이 바뀌어요.** 하트를 한 번 더 누르면 줄어요.
- **새로고침하면 `찜 0` 으로 돌아가요.** 찜 목록이 브라우저의 메모리(`useState`)에만 있으니까요. 이 앱은 DB가 없어서 저장하지 않아요. (오래 남기려면 `localStorage` 나 DB가 필요해요.)
- 카테고리 버튼을 눌러 목록이 바뀌어도 찜 개수는 그대로예요. Provider 가 목록 위(layout)에 있어서 목록이 바뀌어도 사라지지 않아요.

### 💥 일부러 틀려 보기 — Provider 를 빼면?

⏱ 훈련생 실습 4분

`app/layout.tsx` 에서 `<WishProvider initialWishIds={initialWishIds}>{children}</WishProvider>` 를 `{children}` 으로 바꾸고 `npm run build` 를 쳐 보세요. 타입 오류는 없어요. 대신 이렇게 멈춰요.
```
Error occurred prerendering page "/". Read more: https://nextjs.org/docs/messages/prerender-error
Error: useWish는 WishProvider 안에서만 쓸 수 있어요.
    at f (context\WishContext.ts:20:11)
    at <unknown> (components\ProductBrowser.tsx:24:23)
```
`useWish` 안에 직접 적어 둔 `throw new Error(...)` 문장이 그대로 나왔어요. "Provider 로 감싸는 걸 잊었어요"를 **바로** 알려 주려고 만든 장치예요. 이게 없으면 `null` 에서 `wishIds` 를 읽다가 알아보기 어려운 오류가 나요. 확인했으면 Provider 를 되돌려 두세요.

### 🤔 방금 친 줄 중 하나를 말해 보기

⏱ 훈련생 실습 2분

`if (!context) { throw ... }` 가 있어서 `useWish()` 를 쓰는 쪽이 얻는 이점을 한 문장으로 말해 보세요. (예: "`null` 인지 매번 확인하지 않아도 `wishIds` 를 바로 쓸 수 있어요.")

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

- layout 이 **서버 컴포넌트로 남아서** `await getProducts()` 로 데이터를 읽을 수 있었어요. Provider 만 클라이언트예요. 서버가 읽은 값(`initialWishIds`)을 클라이언트 Provider 에 props 로 넘기는 모양, 이게 Next.js에서 자주 보는 패턴이에요.

---

## 6. 정리 — 이 값은 어디에 둘까?

> ⏱ [둘째 날 2교시] 강사 설명 6분

Day 22(주소), 오늘(서버·`useState`·Context)까지 값을 두는 곳이 네 가지가 됐어요. 새 값을 만날 때마다 위에서부터 물어보세요.

| 이런 값이라면 | 예 | 어디에 둘까 |
|---|---|---|
| 서버에서 읽는 데이터 | 상품 목록, 프로젝트 목록 | **서버 컴포넌트**에서 `await` (오늘 Step 2~3) |
| 링크로 공유·북마크될 **화면 상태** | 검색어, 카테고리 필터, 정렬, 태그 | **주소(URL)** `searchParams` (Day 22 Step 13) |
| 한 화면 안에서만 쓰는 값 | 입력 중인 글자, 메뉴·모달 열림, 여러 단계 폼의 현재 단계 | **`useState`** |
| 여러 페이지·여러 컴포넌트가 같이 쓰는 **브라우저 값** | DB 없는 장바구니·찜, 테마(다크 모드), 전역 알림 | **Context** (오늘 Step 8~9) |
| 값이 크고 **자주 바뀌어서** Context가 불편해지면 | 큰 장바구니, 실시간 알림 | **Zustand** 같은 상태 라이브러리 (React 복습 ② Day 19a 에서 소개. 그 회차를 건너뛴 반은 "이런 도구가 있다"는 것만 알아 두면 돼요) |

> 💡 이 표는 "정답표"가 아니라 **출발점**이에요. 먼저 `useState` 로 시작해서, 다른 곳에서도 필요해질 때 한 칸씩 옮기는 게 보통이에요. "무조건 전역으로 두자"는 좋은 습관이 아니에요.
> 한 가지 더: 찜·장바구니를 **로그인한 사람의 것으로 남기려면** 결국 서버(DB)에 저장해야 해요. Context 는 "이 브라우저 탭이 켜져 있는 동안"의 값이에요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 82분

### 기본 과제 — 검색창 살리기

⏱ 훈련생 실습 52분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/components/ProductBrowser.tsx`를 **옆에 열어 두고**, TODO 주석 자리를 보고 내 `components/ProductBrowser.tsx`의 같은 자리에 코드를 **추가**하세요. (오늘 따라 치기를 마친 상태 기준이라 TODO 위아래 코드가 내 파일과 같아요. 내 파일을 바꾼 게 없다면 덮어써도 돼요.)

할 일 요약:
1. 검색어 state(`searchText`, 처음 값 `''`) 만들기 — Day 16과 같은 이름
2. 거르는 조건에 "이름에 검색어가 들어 있는지"(`product.name.includes(searchText.trim())`)를 `&&`로 더하기
3. 입력창에 `value`와 `onChange`를 달아 state와 연결하기 (Day 15 제어 컴포넌트)

확인: 검색창에 `캔버스` → `2개 상품`(캔버스 스니커즈, 캔버스 토트백). 그 상태에서 **가방** 버튼 → `1개 상품`(캔버스 토트백). `없는상품` → `조건에 맞는 상품이 없어요.`

### 도전 과제 — "♥ 좋아요만 보기" 버튼

⏱ 훈련생 실습 15분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md`를 읽고 직접 설계해 보세요. 찜 목록은 이제 Context(`useWish`)에 있어서, `ProductBrowser` 에서 꺼내 쓰면 돼요. (Context 가 없을 때는 상태를 `ProductBrowser` 로 **끌어올려야**(Day 15) 했을 문제예요.)

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev` 로 실행되는 프로젝트)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 서버/클라이언트 경계 리뷰

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 리뷰어 | 경계(`use client`)를 **근거로** 판단 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 오늘 만든 컴포넌트 목록을 보여 줘요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
각 컴포넌트가 서버/클라이언트 중 어디여야 하는지 표로, 근거(상태·이벤트·브라우저 API 사용 여부)와 함께. 바꾸지는 마.
```

3. **검증**: 표의 근거를 코드에서 **직접** 찾아 맞는지 확인하고, 필요한 곳만 내가 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| ``You're importing a module that depends on `useState` into a React Server Component module.`` | 서버 컴포넌트에서 `useState`(또는 `useEffect`)를 씀 | 그 부분을 떼어 `'use client'` 파일로 |
| `Event handlers cannot be passed to Client Component props.` / `{..., onClick: function onClick, ...}` | 서버 컴포넌트에서 `onClick` 같은 함수를 넘김 | `onClick`이 있는 부분을 `'use client'` 컴포넌트로 |
| `The "use client" directive must be placed before other expressions. Move it to the top of the file to resolve this issue.` | `'use client'`를 import 아래에 씀 | 파일 **맨 첫 줄**(모든 import 위)로 옮기기 |
| `'use client'`를 썼는데도 `useState` 오류 | 오타(`'use-client'`, `'useclient'`) | 정확히 `'use client';` |
| `Module not found: Can't resolve './page.module.css'` | `page.module.css`를 지웠는데 옛 `page.tsx`가 아직 불러옴 | Step 3에서 `app/page.tsx`를 새로 쓰면 해결 |
| `Module not found: Can't resolve '@/components/ProductBrowsr'` | import 이름 오타·대소문자 | 파일 이름과 똑같이 |
| `'use client'` 파일에서 `getProducts`를 불러오자 알 수 없는 빌드 오류(`node:fs/promises` 언급) | 서버 전용 코드(`readFile`)를 브라우저 쪽에서 부름 | 데이터 읽기는 `page.tsx`(서버)에서 하고 props로 넘기기 |
| 하트를 눌러도 콘솔이 조용함 | 터미널을 보고 있음 | 클릭 로그는 **브라우저 콘솔**(F12)에 나와요 (Step 5 의 `console.log` 는 Step 9 에서 `LikeButton` 을 바꾸면서 없어졌어요) |
| `Error: useWish는 WishProvider 안에서만 쓸 수 있어요.` | `layout.tsx` 에서 `{children}` 을 `WishProvider` 로 안 감쌌음 | Step 9 ①처럼 감싸기 |
| `error TS2322: Type 'string' is not assignable to type 'boolean'.` (props) | `initialLiked="true"` 처럼 글자를 넘김 | `{product.liked}` 처럼 중괄호로 진짜 값을 |
| `상품 개수: 8`이 브라우저 콘솔에도 보임 | 정상. 개발 중에만 서버 로그를 `Server` 꼬리표와 함께 옮겨 보여 줘요 | — |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `app/` 안 컴포넌트는 기본이 서버 컴포넌트라는 것을 안다
- [ ] `useState`·`onClick`이 필요하면 `'use client'`를 파일 맨 첫 줄에 쓴다
- [ ] `'use client'`는 필요한 가장 작은 부분(하트 버튼, 필터)에만 붙인다
- [ ] 서버 컴포넌트에서 `await`로 데이터를 읽어 props로 넘길 수 있다
- [ ] 서버 `console.log`는 터미널, 클릭 처리 `console.log`는 브라우저 콘솔에 나온다
- [ ] 서버가 읽은 `Product[]` 를 `'use client'` 컴포넌트에 props 로 넘기고, 받는 쪽에 `type ...Props` 를 적을 수 있다
- [ ] Context Provider 는 `'use client'` 로 만들고 layout 에서는 `{children}` 만 감싼다
- [ ] 서버 데이터 / URL / `useState` / Context 중 값마다 둘 곳을 고를 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`next-shop`은 **새 프로젝트 = 새 저장소**예요. Day 21과 같은 순서로 연결합니다. `next-shop` 터미널에서:

**1) 저장소·브랜치 확인** — create-next-app이 만든 첫 커밋이 있는지 보고, 있으면 `git init`은 하지 않아요.
```bash
git log --oneline
git branch
```
`Initial commit from Create Next App` 이 보이면 OK. 브랜치가 `* master`면 `git branch -M main`. (`not a git repository`가 나오면 `git init`)

**2) GitHub에 새 저장소** — **+ → New repository** → 이름 `next-shop` → **Add a README file 끄기** → **Create repository**

**3) 커밋하고 처음 올리기**
```bash
git add .
git commit -m "feat: 상품 목록(서버 컴포넌트)과 좋아요·카테고리 필터(클라이언트 컴포넌트)"
git remote add origin https://github.com/내아이디/next-shop.git
git push -u origin main
```
과제까지 했다면:
```bash
git add .
git commit -m "feat: 상품 이름 검색 추가"
git push
```

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

드디어 Next.js 단원 마지막 날! 포트폴리오에 **브랜드 색·글꼴을 Tailwind 테마로 정리**하고, Day 20에 React Router로 만든 내 포트폴리오를 Next.js로 옮기는 방법(대응표)을 익힌 뒤, **GitHub → Vercel**로 인터넷에 공개하는 흐름까지 배워요.
