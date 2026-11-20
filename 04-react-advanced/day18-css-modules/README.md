# Day 18. CSS Modules — 이 스타일은 이 컴포넌트에서만

> 📅 과정 115~116일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 72분 · 훈련생 실습 총 328분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 컴포넌트 안의 레이어 이름이 `Title` 로 똑같아도 서로 섞이지 않죠? 컴포넌트마다 **자기 공간**이 있으니까요.
> 오늘은 CSS에도 그런 공간을 만들어 주는 **CSS Modules**(CSS 모듈)로 상품 앱의 스타일을 정리합니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 README의 Step과 같아요.

> 📘 처음 보는 TypeScript 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 전역 CSS에서 class 이름이 겹치면 어떤 문제가 생기는지 직접 보여 줄 수 있다.
- [ ] `이름.module.css` 를 만들고 `styles.이름` 으로 컴포넌트에 적용할 수 있다.
- [ ] 템플릿 리터럴과 삼항 연산자로 여러 class를 조합하고, 조건에 따라 class를 붙일 수 있다.
- [ ] `styles` 의 타입이 무엇이고 TS가 어디까지 잡아 주는지(오타는 못 잡음) 설명할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 전역 CSS (Global CSS) | 어느 파일에서 import 했든 **앱 전체 화면**에 적용되는 CSS. 지금까지 쓴 `index.css`, `App.css` |
| 이름 충돌 | 서로 다른 곳에서 **같은 class 이름**을 써서, 한쪽 스타일이 다른 쪽까지 바꿔 버리는 일 |
| CSS Modules (CSS 모듈) | 파일 이름이 `.module.css` 로 끝나는 CSS. 그 안의 class 이름을 **그 파일 전용 이름**으로 바꿔 줘요 |
| `styles` (스타일즈) | `.module.css` 를 import 할 때 붙이는 이름(관례). "내 class 이름 → 진짜 class 이름" 표가 들어 있는 **객체** |
| 해시 (hash) | 겹치지 않게 붙이는 알 수 없는 글자 조각. 예) `_card_1d7lw_4` 의 `1d7lw` |
| camelCase (카멜 표기법) | `likeBtn` 처럼 두 번째 단어 첫 글자를 대문자로. CSS Module의 class 이름에 써요 |
| 조건부 클래스 | 조건(예: 좋아요했나?)에 따라 class를 붙였다 뗐다 하는 것 |
| `CSSModuleClasses` | Vite가 `.module.css` 를 import 한 값에 붙여 주는 타입. `{ readonly [key: string]: string }` = "어떤 이름으로 꺼내도 글자" |
| `NavLinkRenderProps` | React Router가 `NavLink` 의 className 함수에 넣어 주는 값의 타입. 그 안에 `isActive: boolean` 이 있어요 |
| 선택자 점수 (명시도, Specificity) | 같은 요소에 규칙이 겹칠 때 누가 이기는지 정하는 점수. class 2개 > class 1개 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 7분 (합계 11분)

0. 강의 자료 폴더의 `04-react-advanced/day18-css-modules/` 를 열어 두세요. `examples/`(오늘 완성본), `exercises/`(실습), `solutions/`(정답)가 있어요.
1. 어제 만든 **`my-shop` 폴더에서 이어서** 합니다. 어제 따라 치기를 끝까지 마친 상태(= 강의 자료 `day17-router/examples/final/` 과 같은 상태)여야 해요.
   - 어제 것이 끝나지 않았거나 꼬였다면: `my-shop/src` 폴더를 지우고, 강의 자료 `day17-router/examples/final/src` 폴더를 복사해 그 자리에 넣으세요. (`package.json` 도 final 것으로 바꾸고 `npm install` 한 번 더) 상품 사진이 안 보이면 `my-shop/public/images/` 에 사진 8장이 있는지도 확인하고, 없으면 `day17-router/examples/final/public/images` 폴더를 `my-shop/public/` 에 복사하세요.
   - 과제(카테고리 페이지)는 다른 폴더(`my-shop-day17-exercise`)에서 했으니 `my-shop` 에는 없어요. 오늘 README의 설명은 이 상태를 기준으로 해요.
2. VS Code **File → Open Folder…** 로 `my-shop` 을 열고, 터미널에서:

```bash
npm install
npm run dev
```

3. `http://localhost:5173/` 에서 Day 17과 같은 상품 목록, 헤더 메뉴(`상품` `소개` `장바구니 0`)가 보이면 준비 끝!

```
my-shop/src/
├─ components/  Layout.tsx, ProductCard.tsx
├─ context/     CartContext.ts, CartProvider.tsx   (Day 17 장바구니 Context)
├─ pages/       ProductListPage.tsx, ProductDetailPage.tsx, AboutPage.tsx, NotFoundPage.tsx
├─ App.tsx      라우트
├─ App.css      Day 17에 추가한 스타일 (전역)
├─ index.css    Day 16 공통 앱 스타일 (전역)
├─ main.tsx
├─ types.ts     Category · Product
└─ utils.ts     formatPrice
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 전역 CSS의 이름 충돌

> ⏱ [첫날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 13분 (합계 19분)

### 개념 이해

⏱ 강사 설명 3분

`index.css` 와 `App.css` 는 **어느 파일에서 import 하든, 한 번 불러오면 앱의 모든 화면**에 적용돼요. CSS에는 "이 규칙은 이 컴포넌트에서만"이라는 경계가 없거든요.
그래서 화면이 많아질수록 이런 일이 생겨요.

```
ProductCard  →  class="product-name"  (카드의 상품 이름)
AboutPage    →  class="product-name"  (소개 글 속 추천 상품 강조)  ← 다른 사람이, 다른 뜻으로 같은 이름을 씀
                         │
                         ▼
          .product-name { color: crimson; }  이 두 곳에 모두 적용!
```

### ✍️ 따라 치기 — Step 1. 전역 CSS 이름 충돌 겪어 보기

⏱ 훈련생 실습 9분

"소개 페이지에서 추천 상품 이름을 빨갛게 강조하고 싶다"는 상황이에요.

**① `src/pages/AboutPage.css` 를 새로 만들고** 칩니다.

```css
.product-name {
  color: crimson;
  font-weight: 700;
}
```

**② `src/pages/AboutPage.tsx`**: 맨 위 `import { Link } from 'react-router';` **바로 아래에** 추가.

```tsx
import './AboutPage.css';
```

**③ 같은 파일**: `<p>매일 입기 좋은 ...</p>` **바로 아래에** 추가.

```tsx
      <p>
        이번 주 추천 상품: <span className="product-name">린넨 셔츠</span>
      </p>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

소개 페이지의 `린넨 셔츠` 는 빨갛게 되겠죠. 그럼 메뉴 `상품` 을 눌러 **목록 페이지**로 가면, 카드의 상품 이름들은 무슨 색일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

목록의 상품 이름 8개가 **모두 빨간색**이 됐어요! 소개 페이지에 가지 않고 처음부터 `/` 를 새로고침해도 마찬가지예요.
`AboutPage.css` 는 `AboutPage.tsx` 에서 import 했지만, 앱이 시작될 때 함께 불러와져 **모든 화면**에 적용되기 때문이에요.

### 💡 왜 이게 문제일까?

⏱ 강사 설명 3분

지금은 파일이 몇 개뿐이라 금방 찾았지만, 팀 프로젝트(R06 팀 리허설·프로젝트 1·2)에서 여러 사람이 수십 개 화면을 만들면 "누가 어디서 이 이름을 썼는지" 찾기가 정말 어려워져요.
피하는 방법은 두 가지예요. ① 이름을 아주 길고 겹치지 않게 짓기(`about-page__product-name`) ② **도구가 알아서 이름을 겹치지 않게 바꿔 주기** ← 오늘 배울 CSS Modules.

---

## 2. CSS Modules 기본

> ⏱ [첫날 1~2교시] 강사 설명 총 11분 · 훈련생 실습 총 22분 (합계 33분)

### 개념 이해

⏱ 강사 설명 6분

파일 이름을 `이름.module.css` 로 바꾸기만 하면, Vite가 그 안의 class 이름에 **겹치지 않는 글자(해시)** 를 붙여 줘요. 따로 설치할 것이 없어요. (Vite 공식 문서: `.module.css` 로 끝나는 CSS 파일은 CSS Modules 파일로 다룬다)

```
AboutPage.module.css 에 쓴 이름      브라우저에 실제로 붙는 이름
.productName                  →    _productName_x8k2p_6
                                    (파일마다 다른 글자가 붙어서 절대 안 겹쳐요)
```

그러면 JSX에서는 진짜 이름을 어떻게 알까요? import 하면 **"내가 쓴 이름 → 진짜 이름" 표(객체)** 를 줘요.

```js
import styles from './AboutPage.module.css';
// styles 안에는 대략 이런 객체가 들어 있어요 (읽기만 하세요)
// { page: '_page_x8k2p_2', productName: '_productName_x8k2p_6' }
```

| 전역 CSS | CSS Modules |
|---|---|
| `import './AboutPage.css';` | `import styles from './AboutPage.module.css';` |
| `className="product-name"` (글자 그대로) | `className={styles.productName}` (표에서 찾아 쓰기) |
| 앱 전체에 적용 | **이 파일을 import 한 컴포넌트에서 `styles.` 로 쓴 곳에만** |
| 이름: `product-name` (하이픈) | 이름: `productName` (camelCase) |

### ✍️ 따라 치기 — Step 2. 첫 CSS Module 만들기

⏱ 훈련생 실습 12분

**① 파일 이름 바꾸기**: VS Code 탐색기에서 `AboutPage.css` 를 오른쪽 클릭 → **Rename** → `AboutPage.module.css`.

> ⚠️ 이름을 바꾸고 나면 화면에 `Failed to resolve import "./AboutPage.css" from "src/pages/AboutPage.tsx". Does the file exist?` 오류 창이 떠요. `AboutPage.tsx` 는 아직 옛 이름을 찾고 있기 때문이에요. **③에서 import 줄을 고치면 사라지니** 그대로 ②, ③을 이어서 하세요.

**② `AboutPage.module.css` 를 아래처럼 고칩니다.** class 이름을 `productName` 으로 바꾸고, Day 17 `App.css` 에 있던 `.page` 규칙도 이 파일에 하나 만들어요.

```css
.page {
  padding: 40px 24px;
}

.productName {
  color: crimson;
  font-weight: 700;
}
```

**③ `AboutPage.tsx`**: `import './AboutPage.css';` 줄을 아래로 **바꿉니다.**

```tsx
import styles from './AboutPage.module.css';
```

**④ 같은 파일**: `className` 두 곳을 바꿉니다. **따옴표 대신 중괄호**예요.

```tsx
    <section className={styles.page}>
```

```tsx
        이번 주 추천 상품: <span className={styles.productName}>린넨 셔츠</span>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 목록 페이지의 상품 이름이 다시 **검은색**으로 돌아왔어요.
- 소개 페이지의 `린넨 셔츠` 는 여전히 빨간색이에요.
- F12 → **Elements** 탭에서 `린넨 셔츠` 를 찾아보면 `class="_productName_..."` 처럼 **앞뒤에 글자가 붙은 이름**이 보여요. (가운데 글자는 사람마다 달라요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `import styles from './AboutPage.module.css';` | 이름 표를 `styles` 라는 이름으로 받기. `styles` 대신 다른 이름도 되지만 보통 이렇게 써요 |
| `className={styles.productName}` | 표에서 `productName` 의 **진짜 이름**을 꺼내 class로 쓰기 |
| `{ }` | JSX 안에서 "여기는 JavaScript 값이에요" 표시 (Day 11) |
| `styles` 의 타입 | VS Code에서 `styles` 위에 마우스를 올리면 `CSSModuleClasses` 가 보여요. 따로 타입을 적지 않아도 되는 이유는 프로젝트 설정(`tsconfig.app.json` 의 `"types": ["vite/client"]`)이 Vite의 타입 설명서를 불러오기 때문이에요 |

### 💥 일부러 틀려 보기 — 오타 (TS도 못 잡아요)

⏱ 훈련생 실습 4분

이번엔 JSX만 `styles.productNmae` 로 오타를 내 보세요. 이번에는 **오류가 안 나요!** VS Code에도 빨간 밑줄이 없고, `npm run build` 도 통과해요. 그냥 빨간색만 사라집니다.
`styles` 의 타입이 `{ readonly [key: string]: string }`, 즉 "**어떤 이름**으로 꺼내도 글자"라서 TS는 CSS 파일 안에 그 이름이 진짜 있는지 몰라요. 실제로는 표에 없는 이름을 꺼내면 `undefined` 가 나와서, class가 **아무것도 안 붙어요.** 스타일이 갑자기 사라지면 Elements 탭에서 class가 붙어 있는지부터 확인하세요. 확인했으면 오타를 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `AboutPage.module.css` 의 `.productName` 에 `text-decoration: underline;` 을 추가해 보세요. 소개 페이지에만 밑줄이 생겨요.
- `AboutPage.tsx` 에 `console.log(styles);` 를 `function AboutPage() {` **바로 아래 줄**에 넣고 Console을 보세요. `{page: '_page_...', productName: '_productName_...'}` 같은 객체가 보여요. 확인했으면 지워 주세요.

---

## 3. 상품 카드에 CSS Modules 적용하기

> ⏱ [첫날 2~3교시] 강사 설명 총 7분 · 훈련생 실습 총 53분 (합계 60분)

### 개념 이해

⏱ 강사 설명 7분

이제 진짜 정리를 시작해요. `index.css` 에 있는 카드 규칙들을 **카드 컴포넌트 옆**으로 옮깁니다.

```
components/
├─ ProductCard.tsx
└─ ProductCard.module.css   ← 카드 모양은 카드 옆에!
```
Figma에서 컴포넌트를 만들면 그 안에 레이어와 스타일이 함께 들어 있죠. 코드도 **컴포넌트 파일과 그 스타일 파일을 나란히** 두면, 카드를 고칠 때 이 두 파일만 보면 돼요.

이름은 **짧게** 바꿔요. 이 파일 안에서만 쓰이니 `product-` 같은 앞말이 필요 없어요.

| index.css (전역) | ProductCard.module.css |
|---|---|
| `.product-card` | `.card` |
| `.product-card a` (Day 17 App.css) | `.link` |
| `.product-image` | `.image` |
| `.product-info` | `.info` |
| `.product-category` | `.category` |
| `.product-name` | `.name` |
| `.product-price` | `.price` |
| `.like-btn` | `.likeBtn` |

### ✍️ 따라 치기 — Step 3. 상품 카드에 CSS Modules 적용하기

⏱ 훈련생 실습 43분

**① `src/components/ProductCard.module.css` 를 새로 만들고** 칩니다. 값은 `index.css` 에 있던 것과 **똑같아요.** (`index.css` 를 옆에 열어 두고 보면서 치세요.)

```css
.card {
  position: relative;
  width: 220px;
  overflow: hidden;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 8%);
}

.link {
  display: block;
  color: inherit;
  text-decoration: none;
}
```

이어서 아래에:

```css
.image {
  display: block;
  width: 100%;
  height: 160px;
  object-fit: cover;
  background: #e5e5ea;
}

.info {
  padding: 12px 14px 16px;
}

.category {
  font-size: 12px;
  color: #6e6e73;
}
```

이어서 아래에:

```css
.name {
  margin: 4px 0 8px;
  font-size: 16px;
}

.price {
  margin: 0;
  font-weight: 700;
}
```

이어서 아래에:

```css
.likeBtn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgb(255 255 255 / 90%);
  font-size: 18px;
  color: #ff3b30;
  cursor: pointer;
}
```

**② `ProductCard.tsx`**: 맨 위 `import { Link } from 'react-router';` **바로 아래에** 추가.

```tsx
import styles from './ProductCard.module.css';
```

**③ 같은 파일**: `className="..."` 을 모두 `className={styles....}` 로 바꿉니다. `<Link>` 에도 `className={styles.link}` 를 **새로** 붙여요.

```tsx
    <li className={styles.card}>
      <Link className={styles.link} to={`/products/${product.id}`}>
        <img className={styles.image} src={product.image} alt={product.name} />
        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h2 className={styles.name}>{product.name}</h2>
          <p className={styles.price}>{formatPrice(product.price)}</p>
        </div>
      </Link>
      <button
        className={styles.likeBtn}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면이 **Step 2와 똑같아** 보이면 성공이에요. (아직 `index.css` 의 옛 규칙도 남아 있지만, 이제 카드에는 그 이름이 안 붙으니 아무 영향이 없어요. Step 8에서 지웁니다.)
Elements 탭에서 카드 `li` 를 보면 `class="_card_..."` 로 바뀌어 있어요.

### 💥 일부러 틀려 보기 — 하이픈 이름

⏱ 훈련생 실습 5분

CSS에서는 `like-btn` 처럼 하이픈(-) 이름을 많이 썼죠. CSS Module에서도 그렇게 써 볼까요?
`ProductCard.module.css` 의 `.likeBtn` 을 `.like-btn` 으로, `ProductCard.tsx` 의 `className={styles.likeBtn}` 을 `className={styles.like-btn}` 으로 바꾸고 저장하세요. 화면이 하얗게 되고 Console에:

```
Uncaught ReferenceError: btn is not defined
```
사실 저장하기 전에 VS Code가 먼저 빨간 밑줄로 알려 줘요. `npx tsc -b` 로 보면 이런 줄이 있어요(줄·칸 숫자는 달라요).

```
src/components/ProductCard.tsx:33:32 - error TS2304: Cannot find name 'btn'.
```
JavaScript는 `styles.like-btn` 을 **`styles.like` 빼기(-) `btn`** 으로 읽어요. 그런데 `btn` 이라는 변수는 없죠. 그래서 CSS Module의 class 이름은 **camelCase**로 지어요. 원래대로 `likeBtn` 으로 돌려 두세요.

> 💡 하이픈 뒤 단어가 `name` 이면 더 헷갈려요. `styles.product-name` 은 오류 없이 화면이 나오는데, class가 `NaN` 이 되고 Console에 `Received NaN for the className attribute` 비슷한 경고만 나와요. 브라우저에 원래 `name` 이라는 값이 있어서 "빼기"가 그냥 계산돼 버리거든요. 어느 쪽이든 하이픈 이름은 쓰지 않는 게 답이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `ProductCard.module.css` 의 `.card` 에서 `border-radius: 12px;` 를 `24px` 로 바꿔 보세요. 카드 모서리만 더 둥글어져요. 확인했으면 12px로 돌려 두세요.

---

## 4. 여러 class 조합과 조건부 class

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 27분 (합계 39분)

### 개념 이해

⏱ 강사 설명 3분

HTML에서 class를 여러 개 붙일 때는 `class="filter-btn is-active"` 처럼 **띄어쓰기로** 이었죠. CSS Modules에서도 똑같아요. 다만 진짜 이름이 `styles` 안에 있으니, **템플릿 리터럴**(Day 03)로 문자열을 만들어요.

```tsx
// 읽기만 하세요
className={`${styles.likeBtn} ${styles.liked}`}
// → 실제로는 class="_likeBtn_1d7lw_46 _liked_1d7lw_62"
```

Figma로 치면 **기본 버튼 스타일 + "좋아요 눌림" 상태 스타일**을 겹쳐 쓰는 거예요. 바탕 모양(`likeBtn`)은 그대로 두고, 바뀌는 부분(`liked`)만 따로 만들어 덧붙여요.

### ✍️ 따라 치기 — Step 4. 여러 클래스 조합하기

⏱ 훈련생 실습 7분

**① `ProductCard.module.css` 맨 아래에** 추가.

```css
.liked {
  background: #ffe5e3;
}
```

**② `ProductCard.tsx`**: 하트 버튼의 `className={styles.likeBtn}` 을 아래로 바꿉니다.

```tsx
      <button
        className={`${styles.likeBtn} ${styles.liked}`}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

**모든** 하트 버튼 배경이 연분홍이 됐어요. Elements 탭에서 하트 버튼을 보면 class가 **두 개** 붙어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `` `...` `` | 템플릿 리터럴. 안에 `${}` 로 값을 끼워 문자열을 만들어요 |
| `${styles.likeBtn} ${styles.liked}` | 진짜 이름 두 개를 **띄어쓰기 한 칸**을 두고 이어 붙이기 |
| `.liked` 를 `.likeBtn` **아래에** 쓴 이유 | 둘 다 class 1개라 점수가 같아요. 점수가 같으면 **나중에 쓴 규칙**이 이겨서 `background` 를 덮어써요 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

템플릿 리터럴 가운데 **띄어쓰기를 지워** 보세요: `` `${styles.likeBtn}${styles.liked}` ``
하트 버튼이 모양을 다 잃고 기본 버튼처럼 변해요. Elements를 보면 `_likeBtn_..._46_liked_..._62` 처럼 **한 덩어리 이름**이 됐어요. 그런 class는 CSS에 없죠. 띄어쓰기를 다시 넣어 두세요.

### ✍️ 따라 치기 — Step 5. 조건부 클래스 만들기

⏱ 훈련생 실습 8분

좋아요한 상품만 연분홍이어야겠죠. `product.liked` 가 `true` 일 때만 `liked` 를 붙여요.

**① `ProductCard.tsx`**: `function ProductCard({ product, onToggleLike }: ProductCardProps) {` **바로 아래에** 추가.

```tsx
  const likeClassName = product.liked
    ? `${styles.likeBtn} ${styles.liked}`
    : styles.likeBtn;
```

**② 하트 버튼의 className을** 이 변수로 바꿉니다.

```tsx
      <button
        className={likeClassName}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

첫 번째 카드의 하트를 누르면 어떤 class가 붙을까요? 한 번 더 누르면요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

처음엔 모든 하트 배경이 흰색이에요. 하트를 누른 카드만 ♥ 와 함께 연분홍 배경이 되고, 다시 누르면 흰색으로 돌아와요. Elements에서 class가 1개 ↔ 2개로 바뀌는 것도 보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `조건 ? A : B` | 삼항 연산자(Day 02). 조건이 참이면 A, 거짓이면 B |
| `const likeClassName = ...` | JSX 안에 길게 쓰면 읽기 어려우니, `return` 위에서 **미리 계산해 변수에** 담아요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `.liked` 에 `transform: scale(1.1);` 을 추가해 보세요. 좋아요한 하트만 살짝 커져요.

---

## 5. 목록 페이지와 메뉴에 적용하기

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 9분 · 훈련생 실습 총 84분 (합계 93분)

### ✍️ 따라 치기 — Step 6. 목록 페이지에 CSS Modules 적용하기

⏱ 훈련생 실습 41분

목록 페이지의 필터 버튼은 Day 16부터 이미 **조건부 class**를 쓰고 있었어요: `'filter-btn is-active'` 또는 `'filter-btn'`. 같은 일을 CSS Modules로 합니다.

**① `src/pages/ProductListPage.module.css` 를 새로 만들고** 칩니다. (값은 `index.css`·`App.css` 에 있던 것과 같아요.)

```css
.toolbar {
  padding: 16px 24px 0;
}

.search {
  width: 240px;
  padding: 10px 14px;
  border: 1px solid #d2d2d7;
  border-radius: 8px;
  font-size: 15px;
}
```

이어서 아래에:

```css
.filters {
  display: flex;
  gap: 8px;
  padding: 16px 24px 0;
}

.filterBtn {
  padding: 8px 16px;
  border: 1px solid #d2d2d7;
  border-radius: 999px;
  background: #ffffff;
  font-size: 14px;
  cursor: pointer;
}

.isActive {
  background: #1d1d1f;
  border-color: #1d1d1f;
  color: #ffffff;
}
```

이어서 아래에:

```css
.resultCount {
  margin: 12px 24px 0;
  font-size: 14px;
  color: #6e6e73;
}

.list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 0;
  padding: 16px 24px 40px;
  list-style: none;
}

.empty {
  padding: 40px 24px;
  text-align: center;
  color: #6e6e73;
}
```

**② `ProductListPage.tsx`**: `import ProductCard ...` 줄 **바로 아래에** 추가.

```tsx
import styles from './ProductListPage.module.css';
```

**③ 같은 파일**: 아래 표대로 `className` 을 바꿉니다.

| 지금 | 바꿀 것 |
|---|---|
| `className="toolbar"` | `className={styles.toolbar}` |
| `className="search"` | `className={styles.search}` |
| `className="filters"` | `className={styles.filters}` |
| `className="result-count"` | `className={styles.resultCount}` |
| `className="product-list"` | `className={styles.list}` |
| `className="empty"` | `className={styles.empty}` |

**④ 필터 버튼**의 className을 바꿉니다.

```tsx
          <button
            key={category}
            className={
              category === selectedCategory
                ? `${styles.filterBtn} ${styles.isActive}`
                : styles.filterBtn
            }
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

목록 화면이 그대로 보이고, 카테고리 버튼을 누르면 누른 버튼만 검은색이 돼요. 검색해서 결과가 0개면 `조건에 맞는 상품이 없어요.` 가 가운데 회색으로 나와요.

### ✍️ 따라 치기 — Step 7. NavLink에 CSS Modules 적용하기

⏱ 훈련생 실습 32분

Day 17의 `NavLink` 는 지금 페이지일 때 `active` 라는 **전역 이름**을 붙여 줬어요. CSS Modules의 진짜 이름은 `_active_...` 라서, 그냥 두면 스타일이 안 맞아요. 다행히 `NavLink` 의 `className` 에는 **함수**를 줄 수 있어요.

```tsx
// 읽기만 하세요 — React Router 공식 문서의 모양
<NavLink className={({ isActive }) => (isActive ? '켜진 class' : '꺼진 class')} />
```
React Router가 이 함수를 부르면서 `{ isActive: true }` 또는 `{ isActive: false }` 를 넣어 줘요. 우리는 알맞은 class 문자열을 돌려주기만 하면 돼요.

**① `src/components/Layout.module.css` 를 새로 만들고** 칩니다.

```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: #ffffff;
  border-bottom: 1px solid #e5e5ea;
}

.logo {
  margin: 0;
  font-size: 22px;
}

.logo a {
  color: inherit;
  text-decoration: none;
}
```

이어서 아래에:

```css
.nav {
  display: flex;
  gap: 20px;
}

.navLink {
  color: #6e6e73;
  font-size: 15px;
  text-decoration: none;
}

.active {
  color: #1d1d1f;
  font-weight: 700;
}
```

이어서 아래에 (Day 17의 `.cart-count` 를 옮겨 와요):

```css
.cartCount {
  color: #1d1d1f;
  font-size: 15px;
}
```

**② `Layout.tsx`**: 첫 import 줄 아래에 두 줄 추가.

```tsx
import type { NavLinkRenderProps } from 'react-router';
import styles from './Layout.module.css';
```

**③ 같은 파일**: `function Layout() {` **위에**(import 줄과 사이) 함수를 하나 만듭니다.

```tsx
function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;
}
```

### 💥 일부러 틀려 보기 — 매개변수 타입 빠뜨리기

⏱ 훈련생 실습 7분

`({ isActive }: NavLinkRenderProps)` 에서 `: NavLinkRenderProps` 를 지워 보세요. `isActive` 아래에 빨간 밑줄이 생기고, `npx tsc -b` 로 보면:

```
src/components/Layout.tsx:10:28 - error TS7031: Binding element 'isActive' implicitly has an 'any' type.
```
"`isActive` 의 타입을 알 수 없어서 아무거나(`any`)로 볼 수밖에 없어요"라는 뜻이에요. 컴포넌트 안에 바로 쓰는 화살표 함수는 TS가 자리를 보고 알아내지만(추론), **밖으로 뺀 함수**는 누가 무엇을 넣어 줄지 모르니 직접 적어야 해요. Day 15에서 이벤트 함수를 밖으로 뺄 때 `ChangeEvent<...>` 를 적은 것과 같은 이유예요. 다시 `: NavLinkRenderProps` 를 붙여 두세요.

**④ JSX를 바꿉니다.**

```tsx
      <header className={styles.header}>
        <h1 className={styles.logo}>
          <Link to="/">MY SHOP</Link>
        </h1>

        <nav className={styles.nav}>
          <NavLink className={getNavClassName} to="/">
            상품
          </NavLink>
          <NavLink className={getNavClassName} to="/about">
            소개
          </NavLink>
          <span className={styles.cartCount}>장바구니 {cartIds.length}</span>
        </nav>
      </header>
```
(`const { cartIds } = useCart();` 줄과 `useCart` import 는 Day 17 그대로 두면 돼요.)

### 🔍 결과 확인

⏱ 훈련생 실습 2분

메뉴 모양은 Day 17과 같아요. Elements에서 지금 페이지 메뉴에 `_navLink_... _active_...` 두 class가 붙어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `function getNavClassName({ isActive }: NavLinkRenderProps)` | React Router가 넣어 주는 객체에서 `isActive` 만 구조 분해로 꺼내요. 그 객체의 모양이 `NavLinkRenderProps` (React Router가 만들어 둔 타입) |
| `import type { NavLinkRenderProps }` | 라이브러리가 **내보내 둔 타입**을 가져와 쓰기. 실무에서는 직접 `{ isActive: boolean }` 을 적기보다 이렇게 라이브러리 타입을 가져다 써요 |
| `className={getNavClassName}` | 함수를 **부르지 않고**(괄호 없이) 그대로 넘겨요. 부르는 건 React Router가 해요. `onClick={handleClick}` 과 같은 원리 |
| `.logo a` | module 파일에서도 **태그 이름 선택자**는 그대로 써요. 해시는 class 이름에만 붙어요 |

### 💡 왜 함수를 밖에 따로 만들었을까?

⏱ 강사 설명 3분

공식 문서처럼 `className={({ isActive }) => ...}` 을 NavLink마다 직접 써도 돼요. 메뉴가 2개 이상이면 **같은 코드가 반복**되니, 함수 하나로 만들어 두고 이름으로 넘겼어요.

---

## 6. 전역 CSS 정리

> ⏱ [둘째 날 2교시] 강사 설명 총 4분 · 훈련생 실습 총 17분 (합계 21분)

### 개념 이해

⏱ 강사 설명 4분

그럼 전역 CSS는 이제 필요 없을까요? 아니에요. **앱 전체에 딱 한 번** 적용하고 싶은 것은 전역이 맞아요.

| 전역 CSS (`index.css`) 에 남길 것 | CSS Module로 보낼 것 |
|---|---|
| `* { box-sizing }`, `body` 의 글꼴·배경색 | 특정 컴포넌트의 모양 (카드, 버튼, 헤더…) |
| 태그 자체의 기본값 | class 이름이 붙는 것 |

### ✍️ 따라 치기 — Step 8. 전역 CSS 정리하기

⏱ 훈련생 실습 11분

**① `src/index.css`**: 아래 세 가지만 남기고 나머지 규칙은 모두 **지웁니다.** (카드·헤더·목록 규칙은 이미 module로 옮겼어요.)

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: 'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  background: #f5f5f7;
  color: #1d1d1f;
}

.product-category { font-size: 12px; color: #6e6e73; }
```
마지막 `.product-category` 는 **상세 페이지가 아직 쓰고 있어서** 남겨 둬요. (기본 과제에서 옮겨요.)

**② `src/App.css`**: 아래 **7개 규칙**을 지웁니다. (모두 module로 옮긴 것들이에요)
- `.header h1 a`
- `.toolbar`
- `.site-nav`
- `.site-nav a`
- `.site-nav a.active`
- `.product-card a`
- `.cart-count`

`.page`, 그리고 `.detail` 부터 `.back-link` 까지(상세·404 페이지용, `.detail-cart` 포함)는 **남겨요.**

### 🔍 결과 확인

⏱ 훈련생 실습 3분

모든 페이지를 한 번씩 눌러 보세요. 목록·소개·상세·404 모두 **Step 7과 똑같이** 보여야 해요.
마지막으로 새 터미널에서 `npm run build` 와 `npm run lint` 를 쳐서 오류 없이 끝나는지 확인하세요. (`npm run build` 는 타입 검사 `tsc -b` 를 먼저 해요.)
뭔가 모양이 깨졌다면, 그 화면의 class가 아직 전역 이름(`className="..."`)인데 규칙을 지운 거예요. `examples/src/` 의 같은 파일과 비교하세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `body` 의 `background` 를 `#ffffff` 로 바꿔 보세요. **모든 페이지**의 배경이 한꺼번에 바뀌어요. 이런 것이 전역에 두는 이유예요. 확인했으면 `#f5f5f7` 로 돌려 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 95분

### 기본 과제 — 상세·404 페이지를 CSS Modules로

⏱ 훈련생 실습 60분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

1. 강의 자료 `exercises/` 폴더를 통째로 복사해 `my-shop-day18-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기를 끝낸 상태예요. `my-shop` 과는 다른 폴더라, 내일 `my-shop` 을 그대로 이어 쓸 수 있어요.)
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래에 쳐요.

할 일 요약:
1. `src/pages/ProductDetailPage.module.css` — `App.css` 의 상세 규칙을 옮기고 camelCase 이름으로 바꾸기 + `.liked` 새로 만들기 (파일 안의 표 참고)
2. `ProductDetailPage.tsx` — `styles` 로 import 하기
3. 같은 파일 — `className="..."` 11곳을 `styles.이름` 으로 바꾸기 (`장바구니 담기` 버튼 포함)
4. 같은 파일 — 좋아요 버튼에 조건부 클래스 (`likeBtn` + `liked`)
5. `NotFoundPage.module.css` 를 만들고 `NotFoundPage.tsx` 에 적용하기
6. 정리 — `App.css` 파일과 그 import 줄 지우기, `index.css` 의 `.product-category` 지우기

**확인 방법**: `/products/1` 의 모양이 전과 같고, `♡ 좋아요` 를 누르면 버튼이 **빨간 바탕에 흰 글씨**(`♥ 좋아요 취소`)가 돼요. `/hello` 의 404 글자는 가운데 정렬. `App.css` 가 없어도 모든 페이지가 멀쩡하면 성공!

### 도전 과제 — 카드형 / 목록형 보기 전환

⏱ 훈련생 실습 15분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 버튼을 누르면 카드가 한 줄에 하나씩 쌓이는 "목록형"으로 바뀌고, 다시 누르면 카드형으로 돌아와요.
- 모양 차이는 **조건부 클래스**로만 만들어요.
- 힌트: `useState`, `` `${styles.list} ${styles.listView}` ``, `.listView li { ... }`

정답은 `solutions/` 폴더에 있어요(기본·도전 모두). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 스타일 리팩터를 범위 제한해서 맡기기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **범위·금지 사항**을 분명히 주기 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 바꿔도 되는 파일을 정해요(예: Card.tsx, Card.module.css 만).
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
Card 의 인라인 스타일을 Card.module.css 로 옮겨 줘. 다른 파일은 건드리지 마. 색은 tokens 변수만 써.
```

3. **검증**: `git diff --stat` 으로 **정한 파일만** 바뀌었는지 확인하고, 화면이 그대로인지 봐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면이 하얗고 Console에 `Uncaught ReferenceError: btn is not defined` | `styles.like-btn` 처럼 하이픈 이름을 점(.)으로 꺼냄 | CSS의 이름을 camelCase로(`likeBtn`) 바꾸고 `styles.likeBtn` |
| class가 `NaN` 이고 Console에 `Received NaN for the className attribute` 비슷한 경고 | `styles.product-name` (하이픈 + `name`) | 위와 같아요. camelCase로 |
| 오류는 없는데 스타일만 사라짐 (VS Code·`npm run build` 도 조용함) | `styles.이름` 오타 → `undefined` → class가 안 붙음. `styles` 타입이 "어떤 이름이든 글자"라 TS도 못 잡아요 | Elements에서 class가 붙었는지 확인, CSS 파일의 이름과 철자 비교 |
| `error TS2304: Cannot find name 'btn'.` | `styles.like-btn` (하이픈 이름) | camelCase로 |
| `error TS7031: Binding element 'isActive' implicitly has an 'any' type.` | 밖으로 뺀 함수의 매개변수 타입을 안 적음 | `({ isActive }: NavLinkRenderProps)` |
| 화면이 하얗고 Console에 `Uncaught SyntaxError: The requested module '/src/components/ProductCard.css' does not provide an export named 'default'` | 파일 이름에 `.module` 이 빠짐 (`ProductCard.css`) — 보통 CSS 파일은 이름 표를 내보내지 않아요 | 파일 이름과 import 줄을 `이름.module.css` 로 |
| 화면에 오류 창: `Failed to resolve import "./ProductCard.module.css"` | import 경로·파일 이름 철자가 다름 | 탐색기의 실제 파일 이름과 import 줄 비교 (대소문자도!) |
| class가 `_a_..._1_b_..._2` 처럼 한 덩어리 | 템플릿 리터럴 안에서 띄어쓰기를 빠뜨림 | `` `${styles.a} ${styles.b}` `` |
| 메뉴 `active` 스타일이 안 보임 | 전역 `a.active` 규칙을 지웠는데 NavLink는 그대로 | Step 7처럼 `className` 에 함수를 넘기기 |
| `.liked` 를 붙였는데 배경이 안 바뀜 | `.liked` 를 `.likeBtn` **위에** 씀 (같은 점수면 나중 규칙이 이김) | `.liked` 를 아래로 옮기기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 전역 CSS에서 이름이 겹치면 다른 화면까지 바뀐다는 것을 직접 보여 줄 수 있다
- [ ] `이름.module.css` 를 만들고 `import styles from ...` → `className={styles.이름}` 으로 쓸 수 있다
- [ ] CSS Module의 class 이름을 왜 camelCase로 짓는지 설명할 수 있다
- [ ] `` `${styles.a} ${styles.b}` `` 로 여러 class를 붙일 수 있다
- [ ] 삼항 연산자로 조건부 class를 만들 수 있다 (하트, 필터 버튼, NavLink)
- [ ] 전역 CSS에 남길 것과 module로 보낼 것을 구분할 수 있다
- [ ] `styles.이름` 오타는 TS가 못 잡는 이유(`CSSModuleClasses`)를 설명할 수 있다
- [ ] `NavLinkRenderProps` 처럼 라이브러리 타입을 `import type` 으로 가져와 쓸 수 있다
- [ ] `npm run build` 와 `npm run lint` 가 오류 없이 끝난다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`my-shop` 은 Day 16에 GitHub 저장소와 연결해 두었으니, 오늘은 **커밋하고 올리기만** 하면 돼요. VS Code 터미널에서 `my-shop` 폴더가 열린 상태로 칩니다.

```bash
git add .
git commit -m "style: CSS Modules로 카드·목록·레이아웃 스타일 분리"
git push
```

- 스타일만 바꾼 작업이라 접두어를 `style:` 로 썼어요. (새 기능은 `feat:`, 고침은 `fix:`, 문서는 `docs:`)
- 어제 강의 자료 `src` 를 복사해 와서 시작했어도, 폴더(`my-shop`)는 그대로니 저장소도 그대로예요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 CSS를 컴포넌트 옆으로 옮겼지만, 여전히 `.module.css` 파일을 만들고, 이름을 짓고, 왔다 갔다 하며 고쳐야 했죠.
다음 시간에는 **Tailwind CSS**(테일윈드)로 `p-4`, `rounded-xl`, `hover:shadow-md` 처럼 **class 이름 자체가 스타일**인 방식을 배워요. Figma 속성 패널의 값을 그대로 class로 옮기는 느낌이에요. 같은 카드 화면을 Tailwind로 다시 만들어 봅니다.
