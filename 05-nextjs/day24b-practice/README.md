# Next.js 실습 — next-shop 기능 늘리기

> 📅 과정 135~136일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 75분 · 훈련생 실습 총 325분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 23에 만든 `next-shop` 은 아직 **한 페이지**짜리예요. 오늘은 진짜 쇼핑몰처럼 **상품 상세 페이지**(`/products/3`), **검색 결과 페이지**(`/search?q=셔츠`), **우리 가게 404**, **불러오는 중 화면**을 붙여요.
> Figma로 치면 목록 프레임 하나에 상세·검색·빈 화면·로딩 프레임을 더해 **프로토타입 흐름을 완성**하는 날이에요. 새로 배우는 건 주소 뒤 `?q=` 를 읽는 **`searchParams`** 와 **`loading.tsx`** 두 가지, 나머지는 Day 21~24에서 배운 것의 조합이에요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.

> 📘 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `[id]` 동적 라우트로 상품 상세 페이지를 만들고, 메타데이터·미리 만들기·404까지 붙일 수 있다.
- [ ] `<Form action="/search">` 와 `await props.searchParams` 로 주소에 검색어를 담는 검색 결과 페이지를 만들 수 있다. (Day 22 Step 13과 같은 방법)
- [ ] `loading.tsx` 로 불러오는 중 화면을 만들고, 빌드 표에서 미리 만든 페이지(`●`)와 요청마다 만드는 페이지(`ƒ`)를 구분할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| `[id]` 폴더 / `params` | 아무 값이나 받는 주소 자리 / 그 값 상자. Day 22의 `[slug]` 와 같아요. **Promise라 `await`** |
| 쿼리 스트링 (Query string) | 주소의 `?` 뒤 부분. `/search?q=셔츠&category=상의` → `q` 는 `셔츠`, `category` 는 `상의` |
| `searchParams` (서치 파람스) | 페이지가 받는 **쿼리 스트링 상자**. `params` 처럼 **Promise라 `await`** 로 꺼내요. 각 값의 타입은 `string` 또는 `string[]` 또는 `undefined` (Day 22) |
| `PageProps<'/products/[id]'>` / `PageProps<'/search'>` | 그 주소의 페이지가 받는 `params`·`searchParams` 의 **타입**. Next.js가 자동으로 만들어 줘요 (Day 22) |
| `next/form` 의 `Form` | 입력값을 주소 뒤 `?이름=값` 으로 붙여 그 주소로 이동하는 폼. 페이지 전체를 새로 받지 않아요 |
| `name` 속성 | 입력창의 이름. `name="q"` 면 주소에 `?q=입력값` 으로 붙어요 |
| `defaultValue` | 입력창의 **처음 값**만 정하기. state로 제어하지 않는 입력창(비제어)에 써요 (react.dev) |
| `loading.tsx` | 같은 폴더의 페이지가 준비되는 동안 먼저 보여 줄 화면 |
| 동적 렌더링 (Dynamic, `ƒ`) | 들어올 때마다 그때 만드는 페이지. `searchParams` 를 쓰면 이렇게 돼요 |
| `String()` | 숫자를 글자로. `String(3)` → `'3'` |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 11분 (합계 17분)

⏱ 바로 아래 본문 — 강사 설명 4분 · 훈련생 실습 8분

1. VS Code **File → Open Folder…** 로 `next-course/next-shop` 을 엽니다. (Day 23 프로젝트)
   - Day 23 따라 치기를 다 못 끝냈다면: `app`, `components`, `context`, `lib`, `data` 폴더와 맨 위 `types.ts` 를 지우고, 강의 자료 `05-nextjs/day23-server-client/examples/` 의 같은 폴더들과 `types.ts` 를 복사해 넣으세요. `public/images/`(상품 사진 8장)도 없으면 같이 복사해요. 그다음 `git add .` → `git commit -m "fix: Day 23 최종본으로 맞추기"`.
2. 터미널에서 `npm run dev` → `localhost:3000` 에 `MY SHOP` 과 카드 8장이 보이면 준비 끝!

```
next-shop/
├─ app/
│  ├─ layout.tsx  page.tsx  globals.css(상품 앱 CSS — 그대로 둬요)
│  ├─ shop.css            ← Step 1 (오늘 더하는 모양)
│  ├─ products/[id]/page.tsx  ← Step 1·3
│  ├─ not-found.tsx        ← Step 4
│  └─ search/page.tsx  loading.tsx  ← Step 5·6
├─ components/  ProductBrowser.tsx  ProductCard.tsx  LikeButton.tsx  WishCount.tsx  SearchForm.tsx(Step 5)
├─ context/  WishContext.ts  WishProvider.tsx   (Day 23 Step 8 — 찜 목록 Context)
├─ types.ts  (Product 타입)
├─ data/products.json   lib/products.ts(getProducts)  lib/utils.ts(formatPrice)
└─ public/images/       상품 사진 8장
```

### 시작 전 10분 점검 (React·Next 복습을 건너뛴 반이라면 꼭)

⏱ 강사 설명 2분 · 훈련생 실습 3분

읽기만 하고 답을 말해 보세요. 막히면 옆 자료를 보고 오세요.
1. `app/products/[id]/page.tsx` 는 어떤 주소들을 맡을까요? (→ `/products/1`, `/products/abc` … Day 22)
2. `useState` 를 쓰는 컴포넌트 파일 맨 위에 꼭 필요한 한 줄은? (→ `'use client';` Day 23)
3. `/products/3` 의 `id` 는 글자일까요, 숫자일까요? (→ 글자 `'3'`. Day 17·22)
4. 서버 컴포넌트에서 클라이언트 컴포넌트로 함수를 넘길 수 있을까요? (→ 없어요. Day 23)
> 더 많은 문제는 `05-nextjs/day24a-review/` "손으로 풀어 보는 문제"와 `04-react-advanced/checkpoint/exercises/questions.md` 에 있어요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 상품 상세 페이지

> ⏱ [첫날 1~3교시] 강사 설명 총 19분 · 훈련생 실습 총 91분 (합계 110분)

### 개념 이해

⏱ 강사 설명 7분

Day 22에서 프로젝트 상세를 `[slug]` 로 만들었죠. 상품은 `slug` 대신 숫자 `id` 가 있으니 폴더 이름을 **`[id]`** 로 지어요. 데이터는 Day 23의 `getProducts()` 로 **서버에서** 읽어요.

| | Day 22 프로젝트 상세 | 오늘 상품 상세 |
|---|---|---|
| 폴더 | `app/projects/[slug]/` | `app/products/[id]/` |
| 받는 값의 타입 | `PageProps<'/projects/[slug]'>` | `PageProps<'/products/[id]'>` |
| 꺼내기 | `const { slug } = await props.params;` | `const { id } = await props.params;` |
| 찾기 | `item.slug === slug` (글자끼리) | `item.id === Number(id)` (**숫자로 바꿔서**) |
| 데이터 | `import { projects }` | `await getProducts()` (돌려주는 타입 `Promise<Product[]>`) |

### ✍️ 따라 치기 — Step 1. 상품 상세 페이지 만들기

⏱ 훈련생 실습 43분

① `app` 폴더에 `shop.css` 를 만들고 칩니다. (공통 `globals.css` 는 바꾸지 않아요)

```css
.page { padding: 40px 24px; }

.detail {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  padding: 40px 24px;
}

.detail-image {
  width: 400px;
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  background: #e5e5ea;
}
```

이어서 아래에:

```css
.detail-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.detail-name { margin: 0; font-size: 28px; }

.detail-price { margin: 0; font-size: 22px; font-weight: 700; }

.back-link { color: #6e6e73; }
```

② `app/layout.tsx` 의 `import './globals.css';` **바로 아래에**:

```tsx
import './shop.css';
```

③ `app` 안에 `products` 폴더 → 그 안에 `[id]` 폴더 → `page.tsx`. 위쪽을 칩니다.

```tsx
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
```

**바로 아래에** 페이지 함수 앞부분:

```tsx
export default async function ProductDetailPage(props: PageProps<'/products/[id]'>) {
  const { id } = await props.params;
  const products = await getProducts();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }
```

**바로 아래에** 화면과 마무리:

```tsx
  return (
    <section className="detail">
      <Image className="detail-image" src={product.image} alt={product.name} width={400} height={300} />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1 className="detail-name">{product.name}</h1>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <Link className="back-link" href="/">← 목록으로</Link>
      </div>
    </section>
  );
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

주소창에 `localhost:3000/products/3` → 데님 사진, `하의`, `와이드 데님`, `59,000원`, `← 목록으로`. `/products/99` → `404 This page could not be found.`

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `await getProducts()` | Day 23의 서버 데이터 읽기. 페이지가 서버 컴포넌트라 바로 `await` |
| `props: PageProps<'/products/[id]'>` | 이 주소 페이지가 받는 값의 타입. 폴더 이름이 `[id]` 라서 `params` 는 `{ id: string }` 예요. **주소의 값은 늘 글자(`string`)** 라는 걸 타입이 알려 줘요 |
| `Number(id)` | 주소의 `'3'`(글자) → `3`(숫자). 데이터의 `id` 가 숫자라서요. `item.id === id` 로 쓰면 `number` 와 `string` 을 비교한다고 빨간 밑줄이 생겨요 (`TS2367`, Day 17) |
| `width={400} height={300}` | 상품 사진 원본 크기(400×300). 문자열 주소라 필수 (Day 22) |
| `height: auto` (CSS) | 너비를 줄여도 비율이 유지되게 |

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`Number(id)` 를 빼고 `item.id === id` 로 쓰면 `/products/3` 에서 무엇이 나올까요?

<details>
<summary>정답 보기</summary>

`404 This page could not be found.` (그리고 편집기에서는 `item.id === id` 에 `This comparison appears to be unintentional because the types 'number' and 'string' have no overlap.` 빨간 밑줄이 먼저 알려 줘요.) 글자 `'3'` 과 숫자 `3` 은 `===` 로 같지 않아서 `find` 가 `undefined` → `notFound()`. Day 17에서 본 것과 같은 실수예요. 확인했으면 `Number(id)` 로 돌려 두세요.
</details>

### ✍️ 따라 치기 — Step 2. 카드에서 상세로 연결하기

⏱ 훈련생 실습 15분

① `app/shop.css` 맨 아래에:

```css
.card-link {
  display: block;
  color: inherit;
  text-decoration: none;
}
```

② `components/ProductCard.tsx` 맨 위 `import Image ...` **바로 아래에** `import Link from 'next/link';` 를 추가하고, `<Image ... />` 와 `<div className="product-info"> ... </div>` 를 **`<Link>` 로 감쌉니다.** (하트 `<LikeButton />` 은 감싸지 않아요)

```tsx
    <li className="product-card">
      <Link className="card-link" href={`/products/${product.id}`}>
        <Image ...(그대로)... />
        <div className="product-info">
          ...(안쪽 세 줄 그대로)...
        </div>
      </Link>
      <LikeButton productId={product.id} />
    </li>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

목록에서 카드 사진이나 이름을 누르면 상세 페이지로, `← 목록으로` 로 돌아와요. 하트는 눌러도 이동하지 않아요. (링크 안에 버튼을 넣지 않는 이유 — Day 17)

### ✍️ 따라 치기 — Step 3. 상세 메타데이터와 미리 만들기

⏱ 훈련생 실습 22분

① `app/layout.tsx` 의 `title: 'MY SHOP',` 한 줄을 아래로 바꿉니다. (Day 22 Step 10)

```tsx
  title: {
    default: 'MY SHOP',
    template: '%s | MY SHOP',
  },
```

② `app/products/[id]/page.tsx` 맨 위 import 들에 `import type { Metadata } from 'next';` 를 추가하고, import 들 **아래**, `export default async function` **위에** 칩니다.

```tsx
export async function generateStaticParams(): Promise<{ id: string }[]> {
  const products = await getProducts();
  return products.map((product) => ({
    id: String(product.id),
  }));
}
```

**바로 아래에**:

```tsx
export async function generateMetadata(
  props: PageProps<'/products/[id]'>
): Promise<Metadata> {
  const { id } = await props.params;
  const products = await getProducts();
  const product = products.find((item) => item.id === Number(id));
  if (!product) {
    notFound();
  }
  return {
    title: product.name,
    description: `${product.category} · ${formatPrice(product.price)}`,
  };
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/products/3` 의 탭 제목이 `와이드 데님 | MY SHOP`, 목록(`/`)은 `MY SHOP`.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `String(product.id)` | 주소 자리(`params`)의 값은 **늘 글자**라서, 미리 만들 목록도 글자 `'1'` `'2'` … 로 줘요. 그래서 돌려주는 타입도 `{ id: string }[]` 예요(Day 22는 `{ slug: string }[]`). `id: product.id` 로 숫자를 그대로 주면 `Type 'number' is not assignable to type 'string'` 빨간 밑줄이 나요 |
| `generateStaticParams` 가 `async` | 데이터를 `await getProducts()` 로 읽으니까요. Day 22는 import 한 배열이라 `async` 가 없었어요 |

---

## 2. 우리 가게 404

> ⏱ [첫날 3~4교시] 강사 설명 총 3분 · 훈련생 실습 총 19분 (합계 22분)

### ✍️ 따라 치기 — Step 4. 우리 가게 404 페이지

⏱ 훈련생 실습 16분

`app/not-found.tsx` 를 만들고 칩니다. (상품 앱 CSS의 `header` class 를 그대로 써요)

```tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>
```

**바로 아래에**:

```tsx
      <section className="page">
        <h2>찾으시는 페이지가 없어요</h2>
        <p>주소를 다시 확인하거나 상품 목록에서 골라 보세요.</p>
        <Link className="back-link" href="/">← 상품 목록으로</Link>
      </section>
    </>
  );
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`/products/99`(없는 상품 → `notFound()`)와 `/hello`(없는 주소) **둘 다** 이 화면이 나와요. nextjs.org `not-found.tsx` 문서: 루트 `app/not-found.tsx` 는 `notFound()` 를 부른 곳과 **맞는 주소가 없는 모든 URL** 을 함께 맡아요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`next-shop` 의 `layout.tsx` 에는 머리글이 없고 각 화면(`ProductBrowser`)이 머리글을 그려요. 그래서 404 화면에도 머리글을 직접 넣었어요. `next-portfolio` 처럼 머리글이 `layout.tsx` 에 있으면 404에는 본문만 쓰면 돼요. **화면 틀이 어디에 있는지**에 따라 달라져요.

---

## 3. 검색 결과 페이지 — searchParams

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 17분 · 훈련생 실습 총 58분 (합계 75분)

### 개념 이해

⏱ 강사 설명 8분

Day 23 목록의 검색창은 모양만 있거나, 기본 과제를 했다면 **브라우저 안에서만** 걸러요. 그래서 새로고침하거나 친구에게 주소를 보내면 **검색어가 사라져요.** 검색어를 **주소에** 담으면 공유도, 뒤로 가기도, 새로고침도 그대로예요.

```
검색창에 "캔버스" → [검색] → 주소 /search?q=캔버스
                                     │
              app/search/page.tsx 가 받아요: await searchParams → { q: '캔버스' }
                                     │
                         서버에서 거른 결과를 완성해 보내요
```

| | `params` (Day 22) | `searchParams` (오늘) |
|---|---|---|
| 어디 | 주소의 **폴더 자리** `/products/3` | 주소의 **`?` 뒤** `/search?q=셔츠` |
| 받는 법 | `props.params` → `await props.params` | `props.searchParams` → `await props.searchParams` |
| 타입 | `{ id: string }` (늘 글자 하나) | 값마다 `string` 또는 `string[]` 또는 `undefined` (없을 수도, 여러 번일 수도) |
| 없을 때 | 그 페이지로 오지 않아요 | `?q=` 가 없으면 `q` 가 `undefined` → **기본값**을 줘요 |

> 💡 Day 22 Step 13에서 태그 필터(`?tag=`)를 주소에 담았죠? **검색어도 같은 방법**이에요. 검색어·필터·정렬처럼 링크로 공유될 화면 상태는 `useState` 보다 주소에 둬요. 값이 `string | string[] | undefined` 라서 `typeof 값 === 'string'` 으로 글자일 때만 쓰도록 좁히는 것도 같아요.

nextjs.org `page.tsx` 문서: `searchParams` 는 Promise라 `async/await` (또는 React `use`)로 꺼내고, 쓰면 그 페이지는 요청이 올 때마다 만들어져요(**dynamic rendering**).

### ✍️ 따라 치기 — Step 5. 검색 결과 페이지 — searchParams

⏱ 훈련생 실습 48분

① `components/SearchForm.tsx` 를 만들고 칩니다.

```tsx
import Form from 'next/form';

type SearchFormProps = {
  defaultValue: string;
};

export default function SearchForm({ defaultValue }: SearchFormProps) {
  return (
    <Form action="/search" className="search-form">
      <input className="search" name="q" type="text" placeholder="상품 이름 검색" defaultValue={defaultValue} />
      <button className="filter-btn" type="submit">
        검색
      </button>
    </Form>
  );
}
```

② `app/search/page.tsx` 를 만들고 위쪽을 칩니다.

```tsx
import Link from 'next/link';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import SearchForm from '@/components/SearchForm';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '검색',
};
```

**바로 아래에** 데이터 거르기:

```tsx
export default async function SearchPage(props: PageProps<'/search'>) {
  const { q: rawQ } = await props.searchParams;
  const q = typeof rawQ === 'string' ? rawQ : '';
  const keyword = q.trim();

  const products = await getProducts();
  const results = products.filter((product) => product.name.includes(keyword));
```

**바로 아래에** 머리글:

```tsx
  return (
    <>
      <header className="header">
        <h1>
          <Link className="card-link" href="/">MY SHOP</Link>
        </h1>
        <SearchForm defaultValue={q} />
      </header>
```

**바로 아래에** 결과와 마무리:

```tsx
      <p className="result-count">
        {keyword === '' ? `전체 ${results.length}개 상품` : `"${keyword}" 검색 결과 ${results.length}개`}
      </p>

      <ul className="product-list">
        {results.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      {results.length === 0 && <p className="empty">검색 결과가 없어요. 다른 이름으로 찾아보세요.</p>}
    </>
  );
}
```

③ `app/shop.css` 맨 아래에:

```css
.search-form { display: flex; gap: 8px; }

.header-link { color: #0071e3; font-size: 14px; }
```

④ 목록에서 검색 페이지로 가는 길: `components/ProductBrowser.tsx` 의 `import { useState } ...` **바로 아래에** `import Link from 'next/link';`, 머리글의 `<input className="search" ... />` **바로 아래에**:

```tsx
        <Link className="header-link" href="/search">
          🔍 검색 페이지
        </Link>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

검색 페이지에서 `캔버스` 를 치고 `검색` 을 누르면 ① 주소창 ② 결과 문구는? 그 주소를 복사해 **새 탭**에 붙여 넣으면?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 목록 머리글의 `🔍 검색 페이지` → `/search` 에 `전체 8개 상품`
- `캔버스` 검색 → 주소 `/search?q=캔버스`(주소창에 `%EC%BA%94...` 처럼 보일 수도 있어요. 한글이 주소용 글자로 바뀐 것) → `"캔버스" 검색 결과 2개` (캔버스 스니커즈, 캔버스 토트백)
- 새 탭에 붙여 넣어도 **똑같은 결과** — 검색어를 주소가 기억하니까요. 뒤로 가기도 돼요.
- `없는상품` → `검색 결과가 없어요. 다른 이름으로 찾아보세요.`
- 탭 제목 `검색 | MY SHOP`

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `<Form action="/search">` | nextjs.org `Form` 문서: `action` 이 글자 주소면 입력값을 **주소의 쿼리 스트링**으로 붙여 그 주소로 **페이지 전체를 새로 받지 않고** 이동해요 |
| `name="q"` | 이 입력창의 값이 `?q=...` 로 붙어요. `name` 이 없으면 주소에 안 붙어요 |
| `defaultValue={defaultValue}` | 처음 보일 글자만 정해요(지금 검색어). 값은 주소가 기억하니 `useState` 가 필요 없어요 → SearchForm 은 서버 컴포넌트 그대로 |
| `props: PageProps<'/search'>` | 검색 페이지가 받는 값의 타입. `searchParams` 가 들어 있어요 |
| `const { q: rawQ } = await props.searchParams;` | `q` 를 꺼내 `rawQ` 라는 이름으로 받기(구조 분해에서 이름 바꾸기 `원래이름: 새이름`). 타입은 `string` 또는 `string[]` 또는 `undefined` |
| `typeof rawQ === 'string' ? rawQ : ''` | 글자일 때만 쓰고, 없거나(`undefined`) 여러 개(`string[]`)면 `''`. 이 줄 덕분에 `q` 는 늘 `string` 이라 `q.trim()` 을 안전하게 써요 (Day 22 Step 13의 좁히기) |
| `SearchForm` 의 `defaultValue: string` | 서버(검색 페이지) → 입력창으로 넘기는 처음 값. 글자는 넘길 수 있어요 |
| `ProductCard` 를 서버 페이지에서 | 같은 카드를 클라이언트(ProductBrowser)와 서버(검색 페이지) 양쪽에서 써요. 하트(LikeButton)만 클라이언트 |

### 💥 일부러 틀려 보기 — searchParams 를 await 없이

⏱ 훈련생 실습 5분

`const { q: rawQ } = await props.searchParams;` 에서 `await ` 를 지우고 저장하세요.

**① 먼저 타입 검사가 알려 줘요.** `q` 에 빨간 밑줄이 생기고 `npm run build` 는 이렇게 멈춰요.
```
app/search/page.tsx(15,11): error TS2339: Property 'q' does not exist on type 'Promise<Record<string, string | string[] | undefined>>'.
Failed to type check.
```
Day 22의 `params` 때와 같은 뜻이에요. "Promise 안에 들어 있어요. `await` 로 꺼내세요."

**② `npm run dev` 로 `/search?q=셔츠` 를 열면** (dev 는 타입 오류가 있어도 화면을 띄워요) 결과 문구가 `전체 8개 상품` 으로 나오고(검색어를 못 꺼냈어요), 터미널에 이런 오류가 찍혀요.

```
Error: Route "/search" used `searchParams.q`. `searchParams` is a Promise and must be unwrapped with `await` or `React.use()` before accessing its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis
```
오류 아래에는 `> 14 |   const { q: rawQ } = props.searchParams;` 처럼 **문제의 줄**도 함께 보여 줘요. (줄 번호는 여러분 파일에 따라 달라요)
Day 22의 `params` 오류와 같은 모양이죠? "`searchParams` 는 Promise라서 `await` 로 풀어야 해요." 인터넷의 옛 예제(Next.js 14 이전)는 `await` 없이 쓰니 조심해요. `await` 를 다시 붙여 두세요.

---

## 4. 불러오는 중 화면

> ⏱ [둘째 날 1~2교시] 강사 설명 총 11분 · 훈련생 실습 총 25분 (합계 36분)

### 개념 이해

⏱ 강사 설명 3분

`loading.tsx` 를 페이지 옆에 두면 Next.js가 페이지를 **Suspense** 로 감싸서, 페이지가 준비되는 동안 그 화면을 **먼저** 보여 줘요. (nextjs.org `loading.tsx` 문서) Day 16에서 `isLoading` state로 직접 만들던 "불러오는 중..."을 **파일 하나**로 해결하는 거예요. Figma로 치면 화면 사이에 **로딩 프레임**을 끼워 두는 것과 같아요.

### ✍️ 따라 치기 — Step 6. 불러오는 중 화면 — loading.tsx

⏱ 훈련생 실습 13분

① `app/search/loading.tsx` 를 만들고 칩니다.

```tsx
export default function Loading() {
  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>
      <p className="result-count">검색하는 중...</p>
    </>
  );
}
```

② 파일 읽기는 너무 빨라서 로딩 화면이 거의 안 보여요. **잠깐만** 느리게 만들어 확인해요. `app/search/page.tsx` 의 `const products = await getProducts();` **바로 위에** 한 줄:

```tsx
  await new Promise((resolve) => setTimeout(resolve, 1500)); // 연습용 1.5초 기다리기 — 확인 후 꼭 지우기
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

목록에서 `🔍 검색 페이지` 로 **처음 들어갈 때** `검색하는 중...` 이 1.5초 보였다가 결과가 나와요. 같은 검색 페이지에서 검색어만 바꿀 때는 로딩 화면 대신 **이전 결과가 잠깐 남아 있을** 수 있어요. 어느 쪽이든 결과가 오면 바뀌어요.
**확인했으면 ②의 연습용 한 줄을 꼭 지우세요.** 실제 사이트를 일부러 느리게 할 이유는 없으니까요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `loading.tsx` 위치 | `app/search/` 안 → `/search` 페이지에만 적용. 루트에 두면 모든 페이지에 적용돼요 |
| props 없음 | nextjs.org: loading 컴포넌트는 어떤 값도 받지 않아요 |
| `new Promise((resolve) => setTimeout(resolve, 1500))` | "1.5초 뒤에 끝나는 약속"을 `await` 로 기다리기. `setTimeout(함수, 1500)` 은 1.5초 뒤에 함수를 불러 주는 기능으로, 이 강의에서는 여기서 처음 나와요([MDN setTimeout](https://developer.mozilla.org/ko/docs/Web/API/Window/setTimeout)). 연습용 |

### ✍️ 빌드로 확인하기

⏱ 강사 설명 3분

개발 서버를 `Ctrl + C` 로 끄고 `npm run build` → `npm run lint`.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

빌드 표에서 `/products/...` 줄과 `/search` 줄 앞에는 각각 어떤 기호가 붙을까요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
Route (app)
┌ ○ /
├ ○ /_not-found
├   /products/[id]
│ ├ ● /products/1
│ ├ ● /products/2
│ ├ ● /products/3
│ └ ● [+5 more paths]
└ ƒ /search

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```
(`[+5 more paths]` = 나머지 상품 5개도 미리 만들었다는 뜻이에요)
- 상품 상세 8개는 `generateStaticParams` 덕분에 **미리 만든 페이지**(`●`)
- `/search` 는 `searchParams` 를 쓰니 **들어올 때마다 만드는 페이지**(`ƒ`) — 검색어가 뭘지 미리 알 수 없으니까요
- `npm run lint` 가 경고 없이 끝나면 통과. `npm run dev` 로 다시 켜 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `app/search/loading.tsx` 를 `app/loading.tsx`(루트)로 옮겨 보세요. 이제 상세 페이지 등 다른 페이지로 갈 때도 쓰일 수 있어요. 확인했으면 `app/search/` 로 되돌려 두세요.
- SearchForm 의 `name="q"` 를 `name="keyword"` 로 바꾸면? (→ 주소가 `?keyword=...` 가 되고 페이지는 `q` 를 찾으니 늘 `전체 8개 상품`. **보내는 이름과 받는 이름**이 같아야 해요) 확인 후 되돌려 두세요.

🎉 `next-shop` 이 목록 → 상세 → 검색 → 404 → 로딩까지 갖춘 쇼핑몰이 됐어요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 111분

### 기본 과제 — 카테고리 검색과 같은 카테고리 상품

⏱ 훈련생 실습 70분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `next-course` 안에 `next-shop-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태예요)
2. 터미널에서 `npm install` → `npm run dev`.
3. `TODO` 를 **번호 순서대로** 채웁니다.

할 일 요약:
1. `components/SearchForm.tsx` — `defaultCategory` props(1-1, 타입 `SearchFormProps` 에도 더하기), 카테고리 `<select name="category">`(1-2)
2. `app/search/page.tsx` — `category` 꺼내기·기본값 `'전체'`(2-1, `pickOne` 도우미 함수 사용), 이름 + 카테고리 함께 거르기(2-2), SearchForm 에 넘기기(2-3)
3. `app/search/page.tsx` — 결과 문구 `countText` (`신발 · "캔버스" 검색 결과 1개`)
4. `app/products/[id]/page.tsx` — 같은 카테고리 다른 상품 계산(4-1)과 목록(4-2)

**확인 방법**: 검색어 `캔버스` + `신발` → 주소 `/search?q=캔버스&category=신발`, `신발 · "캔버스" 검색 결과 1개`(캔버스 스니커즈). 검색어 없이 `가방` → `가방 · 2개 상품`. `/products/3` 아래에 `같은 하의 상품` 과 코튼 치노 팬츠 카드.

### 도전 과제 — 정렬과 검색어 탭 제목

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- `sort` 쿼리로 가격 정렬, 주소만으로 같은 결과
- `generateMetadata(props: PageProps<'/search'>)` 로 `"셔츠" 검색 | MY SHOP`

정답은 `solutions/` 폴더(`npm install` → `npm run dev`)에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 작은 기능 하나를 맡기고 커밋까지

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **작은 단위**로 맡기고 diff 검토 → 커밋 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 오늘 실습 앱에서 작은 기능 하나(예: 상품 수 표시)를 골라요. 계획 모드로 시작해요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
[기능] 을 추가해 줘. 바꿀 파일은 2개 이하로, 계획부터 보여 줘. 끝나면 npm run build 를 돌리고, 커밋 메시지 초안을 "type: 무엇" 규칙으로 제안해 줘(커밋은 내가 해).
```

3. **검증**: diff 를 소스 제어에서 **한 줄씩** 읽고, build 를 확인한 뒤 **내가 직접** 커밋해요. 브랜치·PR로 맡기는 것은 Day 27에서 배운 뒤 프로젝트에서 해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 모든 상세 페이지가 404 | `item.id === id` (글자 vs 숫자) | `Number(id)` |
| 검색해도 늘 `전체 8개 상품` + 터미널에 `searchParams` is a Promise … 오류 (타입 오류 `Property 'q' does not exist on type 'Promise<...>'`) | `await props.searchParams` 를 안 함 | `const { q: rawQ } = await props.searchParams;` |
| `error TS2339: Property 'trim' does not exist on type 'string \| string[]'.` 같은 빨간 줄 (`searchParams` 값에서) | 주소 값이 글자 하나인지 확인 없이 씀 | `typeof rawQ === 'string' ? rawQ : ''` 로 좁히기 |
| 검색해도 늘 `전체 8개 상품` (오류 없음) | 입력창에 `name` 이 없거나 `name` 과 꺼내는 이름이 다름 | `name="q"` ↔ `{ q: rawQ }` 의 `q` |
| `Image with src "/images/denim.jpg" is missing required "width" property.` | 상세 `Image` 에 크기 없음 | `width={400} height={300}` |
| 상세 탭 제목이 `와이드 데님` 만 (뒤가 없음) | `layout.tsx` 의 `title` 이 아직 글자 | Step 3 ①의 `{ default, template }` |
| `Module not found: Can't resolve '@/components/Searchform'` | import 이름 대소문자 | 파일 이름과 똑같이 `SearchForm` |
| 카드 글자에 파란 밑줄 | `<Link>` 기본 모양 | Step 2 ①의 `.card-link` |
| 검색할 때마다 1.5초씩 느림 | Step 6 연습용 줄을 안 지움 | 그 줄 삭제 |
| `/search` 를 고쳤는데 `npm run build` 표가 `○` | `searchParams` 를 안 씀(다른 페이지를 고침) | `app/search/page.tsx` 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `[id]` 폴더 + `PageProps` + `await props.params` + `Number(id)` + `notFound()` 로 상세 페이지를 만들 수 있다
- [ ] `generateStaticParams` 에서 `String()` 이 필요한 이유를 말할 수 있다
- [ ] 루트 `app/not-found.tsx` 가 맡는 두 경우를 말할 수 있다
- [ ] `<Form action="/search">` + `name` 으로 검색어를 주소에 담고, `await props.searchParams` 로 꺼내 `typeof` 로 글자만 쓰도록 좁힐 수 있다
- [ ] `params` 와 `searchParams` 의 차이(폴더 자리 / `?` 뒤, 타입은 `string` / `string \| string[] \| undefined`)를 설명할 수 있다
- [ ] 검색어·필터는 주소에, 한 화면 값은 `useState` 에, 여러 곳이 같이 쓰는 값은 Context 에 둔다는 걸 구분할 수 있다
- [ ] `loading.tsx` 가 언제 보이는지 말할 수 있다
- [ ] 빌드 표에서 `●`(미리 만든 상세)와 `ƒ`(검색)를 구분할 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`next-shop` 은 Day 23에 GitHub와 연결했으니 커밋하고 올리기만 해요. `next-shop` 터미널에서:

```bash
git add .
git commit -m "feat: 상품 상세·검색 결과(searchParams)·404·로딩 화면 추가"
git push
```

- 과제를 `next-shop-exercise` 에서 했다면 그 폴더는 올리지 않아요. 강사가 제출 방법을 안내하면 그대로 따르세요.
- `fatal: No configured push destination.` 이 나오면 Day 23 "오늘 작업 커밋하기"의 2·3번(GitHub 새 저장소 → `git remote add origin ...` → `git push -u origin main`)을 먼저 하세요.
- Vercel에 `next-shop` 도 연결해 두었다면 `git push` 하자마자 배포 주소에서 `/search?q=셔츠` 를 열어 보세요. 주소만으로 같은 검색 결과가 나와요. (연결은 선택, 방법은 Day 24 6장)

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

Next.js 단원 끝! 다음 단원은 **Figma → 코드**예요. Figma의 Variables(색·간격·글꼴)를 Tailwind `@theme` 토큰으로 옮기고, Dev Mode로 시안 수치를 정확히 읽어 오늘 같은 화면을 **시안 그대로** 만드는 법을 배워요.
