# Day 17. React Router — 한 앱 안에 여러 페이지 만들기

> 📅 과정 57일차 · [109일 목차](../../README.md)

> Figma 프로토타입에서 버튼에 "Navigate to → 상세 화면"을 연결하듯, 오늘은 **주소(URL)마다 다른 화면**을 연결합니다.
> 상품 카드 목록 앱에 **상세 페이지(`/products/3`)**, **소개 페이지**, **404 페이지**를 붙여요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/final/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 README의 Step과 같아요.

## 오늘의 목표
- [ ] React Router를 설치하고, 주소마다 다른 페이지 컴포넌트를 보여 줄 수 있다.
- [ ] `Link`/`NavLink`로 새로고침 없이 페이지를 이동하고, 지금 메뉴를 표시할 수 있다.
- [ ] `/products/:id` 같은 동적 경로를 만들고 `useParams`로 주소의 값을 꺼내 상세 페이지를 그릴 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| URL / 주소 / 경로(path) | 주소창의 글자. `http://localhost:5173/products/3` 에서 `/products/3` 부분을 **경로**라고 불러요 |
| 라우팅 (Routing, 라우팅) | "이 주소면 이 화면" 하고 **길을 정해 주는 일**. Figma 프로토타입의 화면 연결선과 같아요 |
| 라우터 (Router) | 라우팅을 해 주는 도구. 오늘은 **React Router**(리액트 라우터)라는 라이브러리를 써요 |
| 라이브러리 (Library) | 남이 만들어 둔 코드 묶음. `npm`으로 내려받아 `import`해서 써요 |
| SPA (Single Page Application, 싱글 페이지 애플리케이션) | HTML 파일은 **하나**(`index.html`)뿐이고, 주소가 바뀌면 JavaScript가 **화면 내용만 바꿔 끼우는** 웹앱 |
| 라우트 (Route) | "경로 하나 + 그때 보여 줄 컴포넌트 하나" 짝. 예) `/about` → `<AboutPage />` |
| 페이지 컴포넌트 | 화면 하나 전체를 맡는 컴포넌트. 보통 `src/pages/` 폴더에 모아 둬요 |
| `Link` (링크) | React Router의 `<a>` 태그. **새로고침 없이** 주소와 화면을 바꿔요 |
| `NavLink` (내브링크) | 지금 주소와 같으면 스스로 `active` class를 붙이는 `Link`. 메뉴에 써요 |
| 레이아웃 (Layout) | 모든 페이지에 똑같이 들어가는 틀(헤더 등) |
| `Outlet` (아울렛) | 레이아웃 안에서 "여기에 지금 페이지를 끼워 넣어 줘" 하는 빈자리 |
| 동적 경로 (Dynamic segment) | `/products/:id` 처럼 `:` 로 시작해 **아무 값이나 들어올 수 있는** 경로 자리 |
| `useParams` (유즈 파람스) | 동적 경로 자리에 들어온 값을 꺼내 주는 훅(Hook). 결과는 항상 **문자열** |
| 404 | "그런 페이지는 없어요"를 뜻하는 약속된 번호 |
| `*` (별표) | 라우트 경로에서 "그 밖의 모든 주소" |

---

## 준비하기

0. 강의 자료 폴더의 `04-react-advanced/day17-router/` 를 열어 두세요. `examples/start/`(오늘 시작 파일), `examples/final/`(오늘 완성본), `exercises/`(실습), `solutions/`(정답)가 있어요.
1. **Node.js 버전부터 확인**해요. VS Code 메뉴 **Terminal → New Terminal** 을 열고 `node -v` 를 칩니다.
   - `v22.22.0` 이상(예: `v22.22.1`, `v24.x.x`)이면 OK.
   - 그보다 낮으면(예: `v22.14.0`) 오늘 설치할 React Router 8이 경고를 냅니다. [nodejs.org](https://nodejs.org) 에서 **LTS** 버전을 다시 내려받아 설치하고, VS Code를 껐다 켜세요.
2. **Day 16에서 만든 `my-shop` 폴더(Day 11에 만든 `react-basic` 폴더 안)를 그대로 이어서** 씁니다. Git 저장소도 Day 16에 만든 그 저장소예요. 이 폴더 하나를 **Day 17·18·19 사흘 동안** 계속 씁니다.
   - 오늘 README의 설명은 Day 16 따라 치기 최종본(= 강의 자료 `examples/start/`)을 기준으로 해요.
   - **Day 16을 다 못 끝냈거나 코드가 많이 다르다면**: `my-shop` 의 `src` 폴더를 지우고 강의 자료 `examples/start/src` 폴더를 복사해 넣으세요. `public/products.json` 이나 상품 사진 폴더 `public/images/`(8장)가 없다면 `examples/start/public/` 안의 `products.json` 과 `images` 폴더도 `my-shop/public/` 에 복사해요. 그다음 아래 4번까지 한 뒤 바로 커밋해 두세요: `git add .` → `git commit -m "fix: Day 16 최종본으로 맞추기"` → `git push`
   - `my-shop` 폴더 자체가 없다면(Day 16 결석 등): `examples/start/` 안의 파일과 폴더를 전부 새 `my-shop` 폴더에 복사하고, 저장소 만들기는 Day 16 README의 "오늘 작업 커밋하기" 순서대로 하세요.
3. VS Code **File → Open Folder…** 로 `my-shop` 폴더를 엽니다.
   - 지난 시간 **React 실습**(연습용 브랜치 `practice/shop-plus`)을 했다면, 터미널에서 먼저 `git branch` 를 쳐서 `* main` 에 별표가 있는지 확인하세요. `* practice/shop-plus` 라면 `git switch main` 으로 돌아와요. (정렬·장바구니 코드가 보이면 아직 연습용 브랜치에 있는 거예요)
4. 터미널에서 아래 두 줄을 차례로 칩니다. (`npm install` 은 이미 했다면 건너뛰어도 돼요)

```bash
npm install
npm run dev
```

5. 터미널에 나온 `http://localhost:5173/` 을 **Ctrl + 클릭**(Mac은 `Cmd + 클릭`)해 엽니다. Day 16과 같은 상품 카드 8개(`8개 상품`)가 보이면 준비 끝!

```
my-shop/
├─ public/
│  ├─ images/                상품 사진 8장 (shirt.png 등, Day 16에 복사)
│  └─ products.json          상품 데이터 8개
├─ src/
│  ├─ components/ProductCard.jsx
│  ├─ App.jsx                지금은 목록 화면 전체가 여기 있어요
│  ├─ index.css              공통 앱 스타일 (Day 16과 같음)
│  ├─ main.jsx
│  └─ utils.js               formatPrice (가격 모양 도구)
├─ index.html
└─ package.json
```

> 💡 개발 서버(`npm run dev`)는 수업 내내 켜 둡니다. 멈추려면 터미널을 클릭하고 `Ctrl + C`. 설치 명령을 칠 때는 터미널 오른쪽 위 **+** 를 눌러 **새 터미널**을 하나 더 열어서 치면 편해요.

---

## 1. 왜 페이지가 여러 개 필요할까?

### 개념 이해
Figma에서 쇼핑앱을 디자인하면 프레임이 여러 개 생기죠. **목록 화면**, **상세 화면**, **소개 화면**… 그리고 프로토타입 탭에서 카드에 "On click → Navigate to 상세 화면"을 연결해요.
웹에서는 이 "화면 하나하나"를 **주소(URL)** 로 구분합니다.

| Figma 프로토타입 | 웹 (React Router) |
|---|---|
| 프레임(화면) 하나 | 페이지 컴포넌트 하나 (`ProductDetailPage`) |
| 프레임 이름 | 경로 (`/products/3`) |
| On click → Navigate to | `<Link to="/products/3">` |
| 모든 프레임에 들어간 헤더 컴포넌트 | 레이아웃(`Layout`) + `Outlet` |
| 없는 프레임으로 연결 | 404 페이지 |

주소가 있으면 좋은 점:
- **공유**할 수 있어요. 친구에게 `.../products/3` 을 보내면 바로 그 상품이 열려요.
- 브라우저의 **뒤로 가기**가 동작해요.
- 새로고침해도 **같은 화면**에 머물러요.

### SPA는 어떻게 페이지를 바꿀까?
옛날 웹사이트는 `about.html`, `detail.html` 처럼 **파일이 여러 개**였고, 링크를 누를 때마다 새 HTML을 통째로 받아 왔어요(화면이 하얗게 깜빡).
우리 React 앱은 `index.html` **하나**예요. React Router가 주소창을 지켜보다가, 주소가 바뀌면 **필요한 컴포넌트만 바꿔 끼웁니다.** 그래서 빠르고, 하트를 눌러 둔 state도 그대로 남아요.

```
주소창: /products/3
   │
   ▼
React Router: "/products/:id 라우트와 맞네!"
   │
   ▼
<ProductDetailPage /> 를 화면에 그림   (index.html은 그대로)
```

### React Router는 어떤 방식으로 쓸까?
React Router 공식 문서는 쓰는 방식을 세 가지(**Declarative 선언형 / Data 데이터 / Framework 프레임워크**)로 나눠요. 공식 문서가 "React Router를 **가능한 한 단순하게** 쓰고 싶다면" 권하는 **Declarative(선언형) 모드**를 씁니다. 지금 Vite 프로젝트에 라이브러리 하나만 더 설치하고 컴포넌트(`<Routes>`, `<Route>`)로 주소를 적는 방식이라, 이미 배운 React만으로 이해할 수 있어요.

---

## 2. React Router 설치하고 연결하기

### ✍️ 따라 치기 — Step 1. React Router 설치하기
개발 서버가 켜진 터미널은 그대로 두고, **새 터미널**(터미널 오른쪽 위 **+**)에서 칩니다.

```bash
npm i react-router
```

### 🔍 결과 확인
`package.json` 을 열어 `"dependencies"` 안을 보세요. 아래 줄이 생겼으면 성공이에요. (뒤의 숫자는 조금 달라도 괜찮아요. **8로 시작**하면 됩니다.)

```json
"react-router": "^8.5.1"
```

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `npm i` | `npm install`의 줄임말. "이 라이브러리를 내려받아 프로젝트에 넣어 줘" |
| `react-router` | 설치할 라이브러리 이름 |

> ⚠️ 인터넷 검색을 하면 `react-router-dom` 을 설치하라는 글이 많이 나와요. **옛날 버전(v7까지)의 방법**입니다. 지금(v8)은 `react-router` 하나만 설치하고, `import`도 모두 `'react-router'` 에서 해요.

### ✍️ 따라 치기 — Step 2. BrowserRouter로 앱 감싸기
`src/main.jsx` 를 엽니다. 두 군데를 고쳐요.

① 맨 위 `import` 줄들 중 `import { createRoot } from 'react-dom/client'` **바로 아래에** 한 줄 추가:

```jsx
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'   // ← 새로 추가
import './index.css'
```

② 아래쪽 `<App />` 을 `<BrowserRouter>` 로 감쌉니다.

```jsx
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
```

> 💡 `main.jsx`는 Vite가 만들어 준 파일이라 줄 끝에 세미콜론(`;`)이 없어요. 이 파일은 그 모양 그대로 두고, 우리가 새로 만드는 파일에는 세미콜론을 붙입니다. (있어도 없어도 동작은 같아요.)

### 🔍 결과 확인
저장하면 화면은 **그대로**예요. 아직 라우트를 안 만들었으니 정상입니다. 화면이 하얗게 비었다면 F12 → Console의 빨간 글씨를 확인하세요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `import { BrowserRouter } from 'react-router'` | React Router에서 `BrowserRouter`(브라우저 라우터)를 가져와요 |
| `<BrowserRouter>` | 브라우저 주소창을 지켜보는 **관리자**. 이 안에 있는 컴포넌트만 Router 기능(`Link`, `Routes` 등)을 쓸 수 있어요 |

### 💡 왜 main.jsx에서 감쌀까?
가장 바깥에서 감싸야 앱의 **모든** 컴포넌트가 주소 정보를 쓸 수 있어요. Figma로 치면 가장 바깥 프레임에 "프로토타입 시작점"을 지정하는 것과 같아요.

---

## 3. 페이지 컴포넌트와 라우트

### 개념 이해
지금은 `App.jsx` 에 목록 화면이 통째로 들어 있어요. 페이지가 여러 개가 되면 App은 **"어느 주소에 어느 페이지"** 만 정하는 **안내 데스크**가 되고, 화면 내용은 페이지 컴포넌트들이 맡아요.

```
App (안내 데스크: 상품 데이터 보관 + 주소 → 페이지 연결)
 ├─ /            → ProductListPage   (목록)
 ├─ /about       → AboutPage         (소개)
 ├─ /products/3  → ProductDetailPage (상세)
 └─ 그 밖의 주소   → NotFoundPage      (404)
```

**상품 데이터와 불러오기 상태(`products`, `isLoading`, `error`)는 App에 남겨요.** 목록 페이지와 상세 페이지가 **둘 다** 쓰기 때문이에요. Day 15에서 배운 "state 끌어올리기"와 같은 이유입니다.
반대로 **검색어·카테고리(`searchText`, `selectedCategory`)와 탭 제목 effect** 는 목록 화면에서만 쓰니 목록 페이지로 옮겨요.

| App.jsx에 남는 것 | ProductListPage.jsx로 옮기는 것 |
|---|---|
| `products`, `isLoading`, `error` state | `categories` 배열 |
| 상품 불러오기 `useEffect` (fetch, `ignore` 정리) | `searchText`, `selectedCategory` state |
| `handleToggleLike` 함수 | 탭 제목(`document.title`) `useEffect` |
| | `visibleProducts`, `countText`, `showEmpty`, 그리고 `return ( ... );` 전체 |

### ✍️ 따라 치기 — Step 3. 목록 화면을 페이지 컴포넌트로 옮기기
> ⚠️ 이 Step은 코드를 **옮기는 중간**에는 화면에 빨간 오류가 나오는 게 정상이에요. **⑥까지 다 끝낸 다음** 저장하고 화면을 확인하세요. (중간에 저장해도 망가지지 않아요. 끝까지 하면 돌아와요.)

**① 새 폴더와 파일 만들기**: VS Code 탐색기에서 `src` 폴더를 오른쪽 클릭 → **New Folder** → `pages`. 그 안에 `ProductListPage.jsx` 파일을 만듭니다.

**② `ProductListPage.jsx`에 뼈대 치기** (빈 파일에 처음부터):

```jsx
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

function ProductListPage({ products, isLoading, error, onToggleLike }) {
```

**③ 옮겨 오기** — `App.jsx` 에서 아래 부분을 **잘라내기(Ctrl + X)** 해서 `ProductListPage.jsx` 로 옮겨요. (모두 Day 16에 직접 쳐 본 코드라 다시 치지 않고 옮기기만 해요.)
- `const categories = [...];` 줄 → `ProductListPage.jsx` 의 `function ProductListPage` 줄 **위**(import 줄 아래)에 붙여 넣기
- `const [searchText, ...]`, `const [selectedCategory, ...]` 두 줄 → `function ProductListPage(...) {` 줄 **아래**에 붙여 넣기
- 탭 제목 effect(`useEffect(() => { document.title = ... }, [searchText]);`) → 그 아래에 이어 붙여 넣기
- `const visibleProducts = ...` 부터 `return ( ... );` 끝까지 → 그 아래에 이어 붙여 넣기

**④ 붙여 넣은 코드에서 한 곳 고치기**: `<ProductCard ... onToggleLike={handleToggleLike} />` 의 `handleToggleLike` 를 `onToggleLike` 로 바꿉니다. 이 페이지는 함수를 **props로 받았으니까요.**

```jsx
          <ProductCard key={product.id} product={product} onToggleLike={onToggleLike} />
```

**⑤ `ProductListPage.jsx` 맨 끝 마무리**:

```jsx
}

export default ProductListPage;
```

**⑥ `App.jsx` 정리하기**:
- `import ProductCard ...` 줄을 지우고, 그 자리에 아래 줄을 넣습니다.

```jsx
import ProductListPage from './pages/ProductListPage.jsx';
```

- `handleToggleLike` 함수 **아래**(③에서 잘라 낸 자리)에 새 `return` 을 칩니다. 맨 아래 `}` 와 `export default App;` 은 **이미 있는 줄**이니 그대로 두고, 그 위에 `return ( ... );` 세 줄만 쳐요.

```jsx
  return (
    <ProductListPage
      products={products}
      isLoading={isLoading}
      error={error}
      onToggleLike={handleToggleLike}
    />
  );
```

### 🔍 결과 확인
이제 저장하세요. 화면이 **Step 2와 똑같이** 보이면 성공이에요. 처음에 잠깐 `불러오는 중...`, 그다음 `8개 상품`. 검색, 카테고리 버튼, 하트, 검색할 때 바뀌는 탭 제목도 모두 그대로 동작해야 해요. (겉모습은 같고 **집 안 정리만** 한 거예요.)
App.jsx 맨 위 `import { useEffect, useState } from 'react';` 는 그대로 둡니다. App에 state와 상품 불러오기 `useEffect` 가 남아 있으니까요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `'../components/ProductCard.jsx'` | `..` = "한 칸 위 폴더로". `pages` 폴더에서 한 칸 올라가 `components` 폴더로 |
| `function ProductListPage({ products, isLoading, error, onToggleLike })` | 부모(App)가 준 props 네 개를 구조 분해로 받기 |
| `<ProductListPage products={products} ... />` | App이 가진 데이터·상태·함수를 페이지에 내려 주기 |

### ✍️ 따라 치기 — Step 4. Routes와 Route로 주소 연결하기
**① 소개 페이지 만들기**: `src/pages/AboutPage.jsx` 를 새로 만들고 칩니다.

```jsx
function AboutPage() {
  return (
    <section className="page">
      <h2>MY SHOP 소개</h2>
      <p>매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
    </section>
  );
}

export default AboutPage;
```

**② `App.jsx` 맨 위 import 줄들 아래에** 두 줄 추가:

```jsx
import { Routes, Route } from 'react-router';
import AboutPage from './pages/AboutPage.jsx';
```

**③ `App.jsx` 의 `return ( ... );` 을 아래처럼 바꿉니다.** (Step 3에서 친 `<ProductListPage ... />` 를 `<Route>` 의 `element` 안으로 옮기는 거예요.)

```jsx
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProductListPage
            products={products}
            isLoading={isLoading}
            error={error}
            onToggleLike={handleToggleLike}
          />
        }
      />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
```

### 🤔 예상해 보기
주소창에 `localhost:5173/about` 을 직접 쳐서 들어가면 무엇이 보일까요? `localhost:5173/` 이면요? 먼저 적어 보세요.

### 🔍 결과 확인
- `localhost:5173/` → 상품 목록
- `localhost:5173/about` → `MY SHOP 소개` 제목과 문장 한 줄 (스타일은 아직 기본 모양)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<Routes>` (라우츠) | 라우트 묶음. 안에 있는 `<Route>` 중 **지금 주소와 맞는 하나**를 골라 그려요 |
| `<Route path="/about" element={<AboutPage />} />` | "주소가 `/about` 이면 `<AboutPage />` 를 그려라" |
| `path` (패스) | 경로. Figma의 프레임 이름 같은 것 |
| `element` (엘리먼트) | 그 주소일 때 그릴 **JSX**. 컴포넌트 이름만 쓰지 않고 `<AboutPage />` 처럼 태그로 써요 |

### 💥 일부러 틀려 보기
`element={<AboutPage />}` 를 `element={AboutPage}` 로 바꾸고 저장한 뒤 `/about` 에 가 보세요. 화면에 소개 글이 **안 나옵니다.** F12 → Console에 빨간 글씨가 보여요.

```
Functions are not valid as a React child. This may happen if you return AboutPage instead of <AboutPage /> from render. ...
```
"함수(컴포넌트 이름)는 화면에 그릴 수 없어요. `<AboutPage />` 를 쓰려던 것 아닌가요?" 라는 뜻이에요. (콘솔에 따라 `AboutPage` 자리가 `%s` 로 보이기도 해요.)
`element` 에는 "컴포넌트 이름"이 아니라 **그려 낸 화면(JSX)** 을 줘야 해요. 다시 `<AboutPage />` 로 고쳐 두세요.

### 🔧 바꿔보기
- `path="/about"` 을 `path="/intro"` 로 바꿔 보세요. 이제 `/about` 은 빈 화면, `/intro` 에 소개가 나와요. (빈 화면인 이유는 Step 11에서 해결해요.) 확인했으면 `/about` 으로 돌려 두세요.

---

## 4. 페이지 사이를 이동하기 — Link

### 개념 이해
HTML에서는 `<a href="/about">` 로 이동했죠. SPA에서 `<a>` 를 쓰면 브라우저가 **페이지를 통째로 새로 받아 와서** 지금까지의 state(하트 등)가 **모두 사라져요.** React Router의 `<Link>` 는 새로 받지 않고 화면만 바꿉니다.

| | `<a href="/about">` | `<Link to="/about">` |
|---|---|---|
| 화면 | 하얗게 깜빡이며 새로 불러옴 | 바로 바뀜 |
| state(하트 등) | 초기화됨 | 그대로 |
| 쓰는 곳 | **다른 사이트**로 갈 때 | **우리 앱 안**에서 이동할 때 |

### ✍️ 따라 치기 — Step 5. Link로 페이지 이동하기
`src/pages/AboutPage.jsx` 를 고칩니다.

① 파일 **맨 위**에 한 줄 추가:

```jsx
import { Link } from 'react-router';
```

② `<p>매일 입기 좋은 ...</p>` **바로 아래에** 한 줄 추가:

```jsx
      <p>매일 입기 좋은 옷과 신발, 가방을 고르는 작은 가게예요.</p>
      <Link to="/">상품 보러 가기 →</Link>   {/* ← 새로 추가 */}
    </section>
```

### 🔍 결과 확인
`localhost:5173/about` 에서 `상품 보러 가기 →` 를 누르면 목록으로 갑니다. 주소창도 `/` 로 바뀌어요. 브라우저의 **뒤로 가기**를 누르면 소개 페이지로 돌아와요.

### 🤔 예상해 보기
1. 목록에서 하트를 2~3개 눌러 ♥ 로 만드세요.
2. 주소창에 `localhost:5173/about` 을 직접 치고 Enter → `상품 보러 가기 →` 클릭. 하트는 어떻게 되어 있을까요? 먼저 예상해 보고 확인하세요.

<details>
<summary>정답 보기</summary>

**모두 ♡ 로 돌아가 있어요.** 주소창에 직접 쳐서 Enter 하는 것은 `<a>` 처럼 페이지를 **통째로 새로** 받아 오는 일이라, state가 처음 값으로 돌아가요. 앱 안에서 `Link` 로 이동할 때는 state가 남아요. Step 7에서 메뉴를 만든 뒤 `<a>` 와 `<Link>` 를 나란히 비교해 봐요.
</details>

---

## 5. 모든 페이지에 같은 헤더 — 레이아웃과 Outlet

### 개념 이해
목록에도, 소개에도, 상세에도 `MY SHOP` 헤더와 메뉴가 있어야 해요. 페이지마다 헤더를 복사해 넣으면, 메뉴 하나 바꿀 때 모든 파일을 고쳐야 하죠.
그래서 **헤더가 있는 틀(Layout)** 을 하나 만들고, 가운데 **빈자리(`Outlet`)** 에 페이지를 갈아 끼웁니다.

```
┌──────────── Layout ─────────────┐
│ MY SHOP            상품   소개    │  ← 항상 그대로
├─────────────────────────────────┤
│                                 │
│        <Outlet />               │  ← 주소에 맞는 페이지가 들어오는 자리
│                                 │
└─────────────────────────────────┘
```
Figma로 치면 **헤더가 들어간 화면 틀 컴포넌트**를 만들어 두고, 본문 영역만 화면마다 바꾸는 것과 같아요.

### ✍️ 따라 치기 — Step 6. 공통 레이아웃과 Outlet
**① `src/components/Layout.jsx` 를 새로 만들고** 칩니다.

```jsx
import { Link, Outlet } from 'react-router';

function Layout() {
  return (
    <>
      <header className="header">
        <h1>
          <Link to="/">MY SHOP</Link>
        </h1>
      </header>
```

이어서 아래에 칩니다.

```jsx
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
```

**② `src/App.css` 를 새로 만들고** 칩니다. (오늘 새로 생긴 화면의 스타일은 이 파일에 모아요. `index.css`는 Day 16 그대로 둡니다.) 다음 ③에서 이 파일을 import 하기 때문에 **먼저** 만들어 둬요. 파일이 없는데 import 하면 화면에 `Failed to resolve import "./App.css"` 오류 창이 떠요.

```css
.header h1 a {
  color: inherit;
  text-decoration: none;
}

.toolbar {
  padding: 16px 24px 0;
}

.page {
  padding: 40px 24px;
}
```

**③ `App.jsx`**: 맨 위 import 줄들 아래에 추가.

```jsx
import Layout from './components/Layout.jsx';
import './App.css';
```

**④ `App.jsx` 의 `<Routes>` 안을** 레이아웃 Route로 감쌉니다. (`<Route element={<Layout />}>` 줄과 닫는 `</Route>` 줄만 새로 치고, 그 사이의 두 Route는 그대로예요.)

```jsx
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={ ... }   // ← Step 4에서 친 그대로
        />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
```

**⑤ `ProductListPage.jsx`**: 원래 있던 `<header className="header"> ... </header>` 에서 `<h1>MY SHOP</h1>` 은 Layout으로 옮겼으니, 헤더를 **검색창만 남은 `div`** 로 바꿉니다. (`<header className="header">` → `<div className="toolbar">`, `<h1>MY SHOP</h1>` 줄 삭제, `</header>` → `</div>`)

```jsx
      <div className="toolbar">
        <input
          className="search"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>
```

### 🔍 결과 확인
- `/` 와 `/about` **둘 다** 위에 `MY SHOP` 헤더가 보여요.
- 소개 페이지에서 `MY SHOP` 을 누르면 목록으로 가요.
- 목록에서는 헤더 아래에 검색창이 보여요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<Route element={<Layout />}>` | **`path`가 없는** Route. 주소는 그대로 두고, 안쪽 Route들에 `Layout` 틀을 씌워요 |
| `<Route ...>` 안의 `<Route ...>` | 안쪽 Route = **자식 라우트**. 주소가 맞으면 부모의 `Outlet` 자리에 그려져요 |
| `<Outlet />` | "자식 페이지가 들어올 빈자리" |
| `<main>` | 페이지의 본문이라는 뜻의 HTML 태그 (화면 모양은 `div`와 같아요) |

### 💡 왜 Layout에 검색창은 안 넣었을까?
검색창은 **목록 화면에서만** 쓰니까요. "모든 화면에 공통인 것"만 Layout에, "그 화면에서만 쓰는 것"은 그 페이지에 둡니다. Figma에서 공통 컴포넌트에 넣을 것과 화면별로 둘 것을 나누는 것과 같아요.

### ✍️ 따라 치기 — Step 7. NavLink로 현재 메뉴 표시하기
**① `Layout.jsx`**: 첫 줄의 `{ Link, Outlet }` 을 `{ Link, NavLink, Outlet }` 으로 고칩니다.

```jsx
import { Link, NavLink, Outlet } from 'react-router';
```

**② `Layout.jsx`**: `</h1>` **바로 아래에** 메뉴를 추가합니다.

```jsx
        </h1>

        <nav className="site-nav">
          <NavLink to="/">상품</NavLink>
          <NavLink to="/about">소개</NavLink>
        </nav>
      </header>
```

**③ `App.css` 맨 아래에** 이어서 칩니다.

```css
.site-nav {
  display: flex;
  gap: 20px;
}

.site-nav a {
  color: #6e6e73;
  font-size: 15px;
  text-decoration: none;
}

.site-nav a.active {
  color: #1d1d1f;
  font-weight: 700;
}
```

### 🔍 결과 확인
헤더 오른쪽에 `상품` `소개` 메뉴가 생겨요. 지금 있는 페이지의 메뉴만 **진하고 굵게** 보여요.
F12 → **Elements** 탭에서 메뉴를 찾아보면, 지금 페이지의 링크에만 `class="active"` 가 붙어 있어요. (`aria-current="page"` 같은 다른 속성이 함께 보여도 괜찮아요. 화면 읽기 프로그램에 "지금 페이지"라고 알려 주는 표시예요.)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<NavLink to="/about">` | `Link`와 같지만, 주소가 `/about` 이면 스스로 `class="active"` 를 붙여요 |
| `.site-nav a.active` | "`site-nav` 안의 `a` 중 `active` class가 있는 것" (CSS에서 배운 선택자 그대로) |

> 💡 `NavLink to="/"` 는 특별해서, 주소가 **정확히 `/` 일 때만** active가 돼요. 다른 주소(예: `/products`)는 `/products/3` 처럼 뒤에 더 붙어도 active로 봐요. 정확히 같을 때만 active로 하고 싶으면 `<NavLink to="/products" end>` 처럼 `end` 를 붙여요.

### 💥 다시 해 보기 — `<a>` 와 `<Link>` 비교
1. 목록에서 하트를 2~3개 눌러 ♥ 로 만든 뒤, 메뉴 `소개` → `상품` 을 눌러 돌아오세요. 하트가 **그대로**예요.
2. 이번엔 `Layout.jsx` 에서 `<NavLink to="/about">소개</NavLink>` 를 `<a href="/about">소개</a>` 로 바꾸고 저장 → 하트를 누르고 → `소개` → `상품`. 하트가 **모두 사라졌어요.** 페이지가 통째로 새로 불려 왔기 때문이에요.
3. 확인했으면 다시 `<NavLink to="/about">소개</NavLink>` 로 돌려 두세요.

---

## 6. 상세 페이지 — 동적 경로와 useParams

### 개념 이해
상품이 8개면 상세 페이지도 8개 만들어야 할까요? `/products/1`, `/products/2` … 라우트를 8개 쓰는 대신, **"번호 자리"를 비워 둔 라우트 하나**를 만들어요.

```
<Route path="/products/:id" ... />

/products/1   →  id = '1'
/products/3   →  id = '3'
/products/abc →  id = 'abc'   (어떤 글자든 들어와요)
```

`:id` 처럼 `:` 로 시작하는 자리가 **동적 경로**예요. Figma의 컴포넌트 속성(Property)처럼 "모양은 같고 값만 다른" 화면을 하나로 처리합니다. 그 자리에 들어온 값은 `useParams()` 로 꺼내요.

### ✍️ 따라 치기 — Step 8. 동적 경로와 useParams
**① `src/pages/ProductDetailPage.jsx` 를 새로 만들고** 칩니다.

```jsx
import { useParams, Link } from 'react-router';

function ProductDetailPage({ products, isLoading, error, onToggleLike }) {
  const { id } = useParams();

  return <p className="page">상품 번호: {id}</p>;
}

export default ProductDetailPage;
```

**② `App.jsx`**: import 줄들 아래에 추가.

```jsx
import ProductDetailPage from './pages/ProductDetailPage.jsx';
```

**③ `App.jsx`**: `<Route path="/about" ... />` 줄 **바로 아래에** 추가.

```jsx
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/products/:id"
          element={<ProductDetailPage products={products} onToggleLike={handleToggleLike} />}
        />
```

### 🤔 예상해 보기
주소창에 `localhost:5173/products/3` 을 치면 무엇이 보일까요? `/products/hello` 는요?

### 🔍 결과 확인
- `/products/3` → `상품 번호: 3`
- `/products/hello` → `상품 번호: hello`

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `path="/products/:id"` | `/products/` 뒤에 무엇이 오든 이 Route가 맞아요. 그 값의 이름은 `id` |
| `useParams()` | 주소의 동적 자리 값들을 객체로 돌려줘요. 지금은 `{ id: '3' }` |
| `const { id } = useParams();` | 그 객체에서 `id` 만 구조 분해로 꺼내기 (Day 04) |
| `isLoading`, `error` | 지금은 안 쓰지만 Step 12에서 쓸 props 자리예요 |

### ✍️ 따라 치기 — Step 9. 상세 페이지 완성하기
먼저 `ProductDetailPage.jsx` 맨 위 import 줄 **아래에** 가격 모양 도구를 가져와요. (Day 16의 `ProductCard.jsx` 와 같은 줄이에요.)

```jsx
import { formatPrice } from '../utils.js';
```

그리고 `return <p className="page">상품 번호: {id}</p>;` 한 줄을 **지우고**, 그 자리에 차례로 칩니다.

**① 상품 찾기**

```jsx
  const product = products.find((item) => item.id === id);
```

### 💥 일부러 틀려 보기 — 문자열 '3' 과 숫자 3
위 줄 아래에 잠깐 이 줄을 쳐 보세요.

```jsx
  console.log(product, typeof id);
```
`/products/3` 에서 Console을 보면 `undefined` 와 `string` 이 한 줄에 나와요(여러 번 찍혀도 괜찮아요). **상품을 못 찾았어요!**
주소에서 꺼낸 `id` 는 **항상 문자열 `'3'`**, 데이터의 `id` 는 **숫자 `3`** 이에요. Day 01에서 배웠죠? `3 === '3'` 은 `false` 예요.
`console.log` 줄은 지우고, `find` 줄을 `Number(id)` 로 고칩니다.

```jsx
  const product = products.find((item) => item.id === Number(id));
```

**② 못 찾았을 때** — 위 줄 아래에 이어서:

```jsx
  if (!product) {
    return (
      <section className="page">
        <h2>상품을 찾을 수 없어요</h2>
        <p>{id}번 상품은 없어요.</p>
        <Link to="/">← 목록으로</Link>
      </section>
    );
  }
```

**③ 찾았을 때** — 이어서 아래에:

```jsx
  return (
    <section className="detail">
      <img className="detail-image" src={product.image} alt={product.name} />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h2 className="detail-name">{product.name}</h2>
        <p className="detail-price">{formatPrice(product.price)}</p>
```

이어서 아래에:

```jsx
        <button
          className="detail-like"
          type="button"
          onClick={() => onToggleLike(product.id)}
        >
          {product.liked ? '♥ 좋아요 취소' : '♡ 좋아요'}
        </button>
        <Link className="back-link" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
```

**④ `App.css` 맨 아래에** 상세 화면 스타일을 칩니다. (CSS는 이미 배운 내용이라 따라 치기만 해요.)

```css
.detail {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  padding: 40px 24px;
}

.detail-image {
  width: 400px;
  max-width: 100%;
  border-radius: 12px;
  background: #e5e5ea;
}
```

이어서:

```css
.detail-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.detail-name {
  margin: 0;
  font-size: 28px;
}

.detail-price {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}
```

이어서:

```css
.detail-like {
  padding: 10px 18px;
  border: 1px solid #ff3b30;
  border-radius: 999px;
  background: #ffffff;
  color: #ff3b30;
  font-size: 15px;
  cursor: pointer;
}

.back-link {
  color: #6e6e73;
}
```

### 🔍 결과 확인
- `/products/3` → 사진, `하의`, `와이드 데님`, `59,000원`, `♡ 좋아요` 버튼, `← 목록으로`
- `♡ 좋아요` 를 누르면 `♥ 좋아요 취소` 로 바뀌고, `← 목록으로` 로 돌아가면 **와이드 데님 카드에도 ♥** 가 보여요. 상품 데이터가 App 한 곳에 있으니까요.
- `/products/99` → `상품을 찾을 수 없어요` / `99번 상품은 없어요.`

> 💡 상세 주소 `/products/3` 에서도 사진이 잘 나오는 건, 데이터의 사진 주소가 `/images/denim.png` 처럼 **`/` 로 시작**하기 때문이에요. `/` 로 시작하는 주소는 지금 페이지 주소와 상관없이 항상 사이트 맨 위(`public` 폴더)에서 찾아요. 만약 `images/denim.png` 처럼 `/` 없이 썼다면 브라우저가 `/products/images/denim.png` 를 찾아서 상세 페이지에서만 사진이 깨져요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `Number(id)` | 문자열 `'3'` 을 숫자 `3` 으로 바꿔요. `'abc'` 는 `NaN`(숫자 아님)이 되어 어떤 상품과도 같지 않아요 |
| `if (!product) { return ... }` | 상품이 없으면(`undefined`) 안내 화면을 **먼저 돌려주고 끝** (Day 14 조건부 렌더링) |

### 🔧 바꿔보기
- 주소창에서 `/products/3` 의 3을 **1부터 8까지** 바꿔 보세요. 라우트는 하나인데 상품 8개가 모두 열려요.
- 안내 문구 `{id}번 상품은 없어요.` 를 `"{id}" 라는 상품은 없어요.` 로 바꾸고 `/products/hello` 에서 확인해 보세요.

### ✍️ 따라 치기 — Step 10. 카드에서 상세 페이지로 연결하기
`src/components/ProductCard.jsx` 를 고칩니다.

① 파일 **맨 위**에 추가:

```jsx
import { Link } from 'react-router';
```

② `<img ...>` 와 `<div className="product-info"> ... </div>` 를 **`<Link>` 로 감쌉니다.** (하트 `<button>` 은 감싸지 않아요.)

```jsx
    <li className="product-card">
      <Link to={`/products/${product.id}`}>
        <img className="product-image" src={product.image} alt={product.name} />
        <div className="product-info">
          ...  (안쪽 세 줄은 그대로)
        </div>
      </Link>
      <button
```

③ `App.css` 맨 아래에 추가:

```css
.product-card a {
  display: block;
  color: inherit;
  text-decoration: none;
}
```

### 🔍 결과 확인
목록에서 카드 사진이나 이름을 누르면 그 상품의 상세 페이지로 가요. 주소창이 `/products/1`, `/products/5` … 로 바뀝니다. 하트는 눌러도 페이지가 바뀌지 않고 ♥ 만 바뀌어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| ``to={`/products/${product.id}`}`` | 템플릿 리터럴(Day 03)로 주소를 만들어요. id가 5면 `/products/5` |
| `display: block` | `a` 태그는 원래 글자처럼 한 줄로 흘러요. 사진과 글 묶음 전체를 누를 수 있게 상자로 만들어요 |

### 💡 왜 하트 버튼은 Link 밖에 둘까?
링크 안에 버튼을 넣으면 "누르면 이동"과 "누르면 하트"가 겹쳐요. HTML 규칙에서도 `<a>` 안에 `<button>` 을 넣지 않게 되어 있어요. Figma에서도 카드 전체에 Navigate를 걸고 그 안 버튼에 또 다른 인터랙션을 걸면 헷갈리죠.

---

## 7. 404 페이지와 마무리

### ✍️ 따라 치기 — Step 11. 404 페이지 만들기
**① `src/pages/NotFoundPage.jsx` 를 새로 만들고** 칩니다.

```jsx
import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="page">
      <h2>404 — 페이지를 찾을 수 없어요</h2>
      <p>주소를 다시 확인해 주세요.</p>
      <Link to="/">홈으로 가기</Link>
    </section>
  );
}

export default NotFoundPage;
```

**② `App.jsx`**: import 추가.

```jsx
import NotFoundPage from './pages/NotFoundPage.jsx';
```

**③ `App.jsx`**: `/products/:id` Route **아래, `</Route>` 바로 위에** 추가.

```jsx
        <Route path="*" element={<NotFoundPage />} />
      </Route>
```

### 🔍 결과 확인
`/hello`, `/products/3/abc` 처럼 없는 주소에 가면 헤더 아래에 `404 — 페이지를 찾을 수 없어요` 가 보여요. (`/products/abc` 는 404가 아니라 Step 9의 `상품을 찾을 수 없어요` 가 나와요. `:id` 자리에 `abc` 가 들어간 것으로 보기 때문이에요.)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `path="*"` | "그 밖의 **모든** 주소". 다른 Route와 하나도 안 맞을 때만 쓰여요 |
| Layout 안에 둔 이유 | 404 화면에도 헤더와 메뉴가 있어야 사용자가 길을 잃지 않아요 |

### ✍️ 따라 치기 — Step 12. 상세 페이지에도 불러오는 중 표시하기
**문제 상황**: Day 16에서 목록 화면은 `불러오는 중...` 을 보여 주게 만들었죠(`isLoading`). 그런데 상세 페이지는 아직 그걸 몰라요.
상세 주소(`/products/3`)에서 **새로고침(F5)** 하면, 데이터를 받아 오기 전 아주 잠깐 `products` 가 빈 배열 `[]` 이라서 `상품을 찾을 수 없어요` 가 **깜빡** 보였다가 상품이 나와요. (너무 빨라서 안 보일 수도 있어요. F12 → **Network** 탭 위쪽의 속도 메뉴(처음엔 `No throttling`)에서 느린 속도를 고르고 새로고침하면 잘 보여요. 확인 후 다시 `No throttling` 으로!)

`isLoading` 과 `error` state는 **이미 App에 있어요**(Day 16). 상세 페이지에도 내려 주기만 하면 돼요.

**① `App.jsx`**: 상세 Route의 `element` 에 `isLoading={isLoading}` 과 `error={error}` 를 추가.

```jsx
          element={
            <ProductDetailPage
              products={products}
              isLoading={isLoading}
              error={error}
              onToggleLike={handleToggleLike}
            />
          }
```

**② `ProductDetailPage.jsx`**: `const { id } = useParams();` **바로 아래에** 추가.

```jsx
  if (isLoading) {
    return <p className="page">상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className="page">{error}</p>;
  }
```

### 🔍 결과 확인
느린 속도로 `/products/3` 을 새로고침하면 `상품 정보를 불러오는 중이에요...` → 상품 상세 순서로 보여요. `상품을 찾을 수 없어요` 는 더 이상 깜빡이지 않아요.

### 🔧 바꿔보기
- `App.jsx` 의 `fetch('/products.json')` 을 `fetch('/product.json')` (s 하나 빼기)으로 바꾸고 `/products/3` 을 새로고침해 보세요. Day 16에 만든 오류 문구 `상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.` 가 상세 페이지에도 나와요. 확인했으면 꼭 `products.json` 으로 돌려 두세요.

### 💡 왜 `useParams()` 보다 아래에 `if` 를 둘까?
`useParams`, `useState` 같은 **훅(use로 시작하는 함수)은 `return` 보다 위에서, 매번 같은 순서로** 불러야 한다는 React의 규칙이 있어요. 그래서 훅을 먼저 다 부르고, 그다음에 `if ... return` 을 둡니다.

### 💡 참고 — 개발 서버와 실제 배포
`npm run dev` 로 띄운 개발 서버는 `/products/3` 처럼 **어떤 주소로 들어와도 `index.html`을 돌려주기** 때문에 새로고침해도 잘 동작해요. 실제 인터넷에 올릴 때는 서버에도 "모든 주소에 index.html을 줘" 설정이 필요할 수 있어요. 배포는 Day 24에서 다시 다룹니다.

---

## 실습 과제

### 기본 과제 — 카테고리 페이지 `/category/:name`
상세 페이지의 `하의` 글자를 누르면 `/category/하의` 로 가서 **하의 상품만** 모아 보여 주는 페이지를 만들어요.

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 수업 폴더에 `my-shop-day17-exercise` 로 두고, VS Code로 엽니다. (`my-shop` 과는 **다른 폴더**예요. 과제는 여기서 하고, `my-shop` 은 따라 치기 완성 상태로 둬야 내일 그대로 이어 갈 수 있어요.)
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 주석을 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래 빈 줄에 코드를 쳐요.

할 일 요약:
1. `src/App.jsx` — `CategoryPage` 를 import 하고(1-가), `/category/:name` Route를 추가하기(1-나)
2. `src/pages/CategoryPage.jsx` — `useParams()` 로 `name` 꺼내기
3. 같은 파일 — `products` 중 `category` 가 `name` 과 같은 것만 `filter` 하기
4. 같은 파일 — 0개면 `그런 카테고리는 없어요` 화면을 `return` 하기
5. 같은 파일 — `신발 상품 2개` 처럼 제목 보여 주기
6. 같은 파일 — `ProductCard` 로 목록 그리기
7. `src/pages/ProductDetailPage.jsx` — 카테고리 `<span>` 을 `<Link>` 로 바꾸기

**확인 방법**: `/products/5` → `신발` 클릭 → 주소가 `/category/신발`(주소창에 `%EC%8B...` 처럼 보일 수도 있어요. 한글이 주소용 글자로 바뀐 것이고, `useParams` 는 `신발` 로 돌려줘요) → `신발 상품 2개` 와 카드 2장. `/category/모자` → `그런 카테고리는 없어요`.

### 도전 과제 — 이전 상품 / 다음 상품
`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 상세 페이지에 `← 오버핏 니트` / `코튼 치노 팬츠 →` 처럼 앞뒤 상품으로 가는 링크를 만들어요.
- 1번 상품에는 `이전`, 8번 상품에는 `다음` 링크가 **없어야** 해요.
- 힌트: `products.find`, `product.id - 1`, `&&`

정답은 `solutions/` 폴더에 있어요(기본·도전 모두). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `npm i react-router` 때 `npm warn EBADENGINE Unsupported engine` … `required: { node: '>=22.22.0' }` | Node.js 버전이 낮음 | nodejs.org에서 LTS 재설치 → VS Code 재시작 → `node -v` 확인 |
| 화면에 오류 창: `[plugin:vite:import-analysis] Failed to resolve import "react-router-dom" from "src/pages/AboutPage.jsx". Does the file exist?` | 옛날 글을 보고 `react-router-dom` 에서 import 함 | `from 'react-router'` 로 고치기 |
| 화면이 하얗고 Console에 `Uncaught Error: useRoutes() may be used only in the context of a <Router> component.` | `main.jsx` 에서 `<BrowserRouter>` 로 감싸지 않음 | Step 2 다시 확인 |
| 화면이 비고 Console에 `Functions are not valid as a React child.` | `element={AboutPage}` 처럼 태그 없이 씀 | `element={<AboutPage />}` |
| 주소를 바꿨는데 본문이 비어 있음 (빨간 오류 없음) | 맞는 Route가 없음 (`path` 철자, `/` 빠짐) | `path` 철자 확인. 404 Route(Step 11)를 만들어 두면 바로 알 수 있어요 |
| 상세 페이지가 항상 `상품을 찾을 수 없어요` | `item.id === id` — 숫자와 문자열 비교 | `Number(id)` 로 바꿔 비교 |
| 헤더는 보이는데 페이지 내용이 안 나옴 | `Layout` 에 `<Outlet />` 을 빠뜨림 | `<main>` 안에 `<Outlet />` |
| 메뉴를 누르면 하트가 다 사라짐 | `Link`/`NavLink` 대신 `<a href>` 사용 | 앱 안 이동은 `Link`/`NavLink` |
| 화면이 하얗고 Console에 `Uncaught ReferenceError: Link is not defined` | 그 파일 맨 위에 `import { Link } from 'react-router';` 를 안 씀 | `Link`를 쓰는 **파일마다** import |
| 상품 사진이 안 나오고 상품 이름(`alt` 글자)이나 깨진 그림 표시만 보임 | `my-shop/public/images/` 에 사진 8장이 없거나 파일 이름이 다름 | `examples/start/public/images/` 폴더를 `my-shop/public/` 에 복사. F12 → **Network** 탭에서 그 사진 요청의 응답(Response)이 사진이 아니라 `<!doctype html>` 글자면 파일을 못 찾은 거예요 |
| 카드 글자에 파란 밑줄 | `a` 태그 기본 스타일 | Step 10의 `.product-card a` CSS |

> 💡 문구가 위와 조금 다를 수 있어요. **파일 이름과 줄 번호**, 그리고 `not defined`, `Failed to resolve` 같은 핵심 단어를 먼저 찾아 읽으세요.

## 오늘의 체크리스트
- [ ] `npm i react-router` 로 설치하고 `main.jsx` 를 `<BrowserRouter>` 로 감쌀 수 있다
- [ ] `<Routes>` 안에 `<Route path="..." element={<... />} />` 로 페이지를 연결할 수 있다
- [ ] 앱 안에서는 `<a>` 대신 `<Link>`/`<NavLink>` 를 쓰는 이유를 설명할 수 있다
- [ ] Layout + `<Outlet />` 으로 모든 페이지에 같은 헤더를 넣을 수 있다
- [ ] `/products/:id` 와 `useParams()` 로 상세 페이지를 만들고, `Number(id)` 가 왜 필요한지 설명할 수 있다
- [ ] `path="*"` 로 404 페이지를 만들 수 있다

---

## 오늘 작업 커밋하기
`my-shop` 은 Day 16에 GitHub 저장소와 이미 연결했어요. 그래서 오늘은 **커밋하고 올리기만** 하면 돼요. VS Code 터미널에서 `my-shop` 폴더가 열린 상태로 칩니다. (개발 서버가 켜져 있으면 새 터미널에서)

```bash
git add .
git commit -m "feat: React Router로 목록·상세·소개·404 페이지 만들기"
git push
```

- `package.json` 에 `react-router` 가 추가된 것도 함께 올라가요. 다른 컴퓨터에서 `npm install` 하면 Router도 같이 설치돼요.
- `git push` 때 `fatal: No configured push destination.` 이 나오면 아직 GitHub와 연결하지 않은 폴더예요. Day 16 README "오늘 작업 커밋하기"의 2·3번(GitHub 새 저장소 → `git remote add origin ...` → `git push -u origin main`)을 먼저 하세요.
- 과제 폴더(`my-shop-day17-exercise`)는 저장소에 넣지 않아요. 강사가 과제 제출을 따로 안내하면 그 방법을 따르세요.

## 다음 시간 예고
오늘 `App.css` 에 `.page`, `.detail`, `.toolbar` … 클래스를 계속 추가했죠? 페이지가 많아지면 **클래스 이름이 겹쳐서** 엉뚱한 화면의 모양이 바뀌는 일이 생겨요.
다음 시간에는 **CSS Modules** 로 "이 CSS는 이 컴포넌트에서만" 쓰이게 만들어, 이름 충돌 걱정 없이 스타일을 정리합니다.
