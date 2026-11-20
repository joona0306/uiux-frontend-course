# Day 25. Figma → 코드 ① 디자인 토큰과 Auto Layout

> 📅 과정 137~138일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 89분 · 훈련생 실습 총 311분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 정해 둔 색·간격·모서리 값을 **코드에서도 같은 이름**으로 쓰면, 디자이너와 개발자가 같은 말을 하게 돼요.
> 오늘은 F04·F05에서 `my-shop-design` 파일에 만들어 둔 **Variables(변수)** 와 `ProductCard` 를 Dev Mode에서 읽어, W17에서 만든 `tokens.css` 와 **같은 이름**의 CSS 변수와 Tailwind 테마로 옮기고, **Auto Layout** 을 CSS `flex`로 옮겨 봅니다.
> Figma에서 새로 만드는 것은 없어요. **확인하고 → 읽고 → 코드로 옮기는** 날이에요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

> 📘 Day 11부터 React는 **TypeScript**(`.tsx`)로 써요. 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] F05에서 만든 Figma 변수 15개와 텍스트 스타일 4개를 Dev Mode에서 읽고, 같은 이름의 CSS 변수 파일(`tokens.css`)로 옮길 수 있다.
- [ ] Auto Layout의 방향·Gap·Padding·정렬·Hug/Fill/Fixed를 CSS `flex` 속성으로 바꿔 쓸 수 있다.
- [ ] 같은 토큰을 Tailwind `@theme`에 넣어 `bg-primary`, `p-lg` 같은 클래스로 쓸 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 디자인 토큰 (Design token) | 디자인 결정(색, 간격, 모서리, 글자 크기)에 **이름을 붙여 둔 값**. `color/primary = #2563EB` 처럼 |
| Variables (베리어블, Figma 변수) | Figma에서 토큰을 저장하는 기능. Color(색)·Number(숫자)·String(글자)·Boolean(참/거짓) 종류가 있다 |
| Collection (컬렉션) | Figma 변수를 묶어 두는 큰 폴더 |
| Mode (모드) | 같은 변수의 **다른 값 세트**. 예: Light / Dark. 무료 플랜은 모드를 추가할 수 없다 |
| Text style (텍스트 스타일) | 글꼴·크기·줄 높이·굵기를 묶어 이름 붙인 Figma 스타일 |
| CSS 변수 (CSS custom property) | `--color-primary: #2563eb;` 처럼 `--`로 시작하는 이름에 값을 담아 두고 `var(--color-primary)`로 꺼내 쓰는 것 |
| `:root` (루트) | "문서 전체"를 뜻하는 CSS 선택자. 여기 만든 CSS 변수는 페이지 어디서나 쓸 수 있다 |
| `var()` (바) | CSS 변수를 꺼내 쓰는 함수. `color: var(--color-text);` |
| `@theme` (앳 테마) | Tailwind 4에서 토큰을 적는 블록. 여기 쓴 변수로 `bg-…`, `p-…` 같은 클래스가 만들어진다 |
| Dev Mode (데브 모드) | 개발자용 Figma 화면. 수치와 코드를 보여 준다. **유료/교육용 플랜 전용** |
| 코드 표기 (Code syntax) | F05에서 변수마다 붙여 둔 **코드용 이름**(`var(--color-primary)`). Dev Mode의 코드 보기에 이 이름이 나온다 |
| Hug / Fill / Fixed | Auto Layout의 크기 규칙. 내용만큼 / 부모를 꽉 채움 / 고정 숫자 |
| 주축 · 교차축 | flex에서 아이템이 늘어서는 방향(주축)과 그에 수직인 방향(교차축) |
| `flex-shrink` (플렉스 슈링크) | 공간이 모자랄 때 flex 자식이 줄어들지 정하는 속성. 기본 `1`(줄어듦), `0` 이면 크기를 지킴 → Fixed를 지키려면 `0` |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 14분 · 훈련생 실습 총 19분 (합계 33분)

### A. 오늘의 시안 — F04·F05의 `ProductCard`

⏱ 강사 설명 3분 · 훈련생 실습 6분

오늘 옮길 시안은 F04에서 만들고 F05에서 변수와 텍스트 스타일을 연결한 **메인 `ProductCard`**(`my-shop-design` 파일의 `Components` 페이지)예요. 데이터는 Day 08부터 써 온 상품 데이터의 첫 번째 상품(린넨 셔츠)이에요.

```
┌────────────────────────────────┐  ← ProductCard  (Vertical, W 320 Fixed, Padding 24, Gap 16)
│ ┌────────────────────────────┐ │
│ │        (상품 사진)          │ │  ← image   (W Fill, H 160 Fixed, radius/md)
│ └────────────────────────────┘ │
│ ( 상의 )                        │  ← tag     (Horizontal, Hug, Padding 4·8, radius/full)
│ 린넨 셔츠                        │  ← Title 스타일
│ 가볍고 시원한 여름용 셔츠예요.     │  ← description (Body 스타일, color/text-muted)
│ 39,000원                [ 담기 ] │  ← footer  (Horizontal, W Fill, Gap 8, 세로 가운데)
└────────────────────────────────┘     [ 담기 ] = Button 인스턴스 (primary · sm)
```

**토큰 표 — F05에서 만든 값** (CSS 이름은 W17 `tokens.css` 와 같아요)

| 종류 | Figma 이름 | 값 (Light) | 어디에 | CSS 변수 (W17·오늘) |
|---|---|---|---|---|
| Color | `color/primary` | `#2563EB` | 버튼 배경, 태그 글자 | `--color-primary` |
| Color | `color/primary-subtle` | `#EFF6FF` | 태그 배경 | `--color-primary-subtle` |
| Color | `color/on-primary` | `#FFFFFF` | 버튼 글자 | `--color-on-primary` |
| Color | `color/text` | `#111827` | 제목, 가격 | `--color-text` |
| Color | `color/text-muted` | `#6B7280` | 설명 | `--color-text-muted` |
| Color | `color/surface` | `#FFFFFF` | 카드 배경 | `--color-surface` |
| Color | `color/background` | `#F3F4F6` | 화면 배경, 사진 자리 | `--color-background` |
| Color | `color/border` | `#E5E7EB` | 카드 테두리 | `--color-border` |
| Number | `space/xs` · `sm` · `md` · `lg` | `4` · `8` · `16` · `24` | Gap, Padding | `--spacing-xs` … `--spacing-lg` |
| Number | `radius/md` · `lg` · `full` | `8` · `16` · `9999` | 모서리 | `--radius-md` · `--radius-lg` · `--radius-full` |

**텍스트 스타일 표** (글꼴: Noto Sans KR)

| 이름 | 크기 / 줄 높이 | 굵기 | 어디에 | CSS 변수 |
|---|---|---|---|---|
| Title | 20 / 28 | Bold | 상품 이름, 가격 | `--text-title` |
| Body | 14 / 20 | Regular | 설명 | `--text-body` |
| Label | 14 / 20 | Bold | 버튼 md 글자 | `--text-label` |
| Caption | 12 / 16 | Bold | 태그, 버튼 sm 글자 | `--text-caption` |

### B. 내 Figma 플랜 확인하기 (중요)

⏱ 강사 설명 5분

이 수업은 **Figma Education 플랜**(교육용)으로 진행해요(F01에서 안내). Education 플랜은 교육 인증을 받은 학생·교사에게 Figma **Professional 등급을 무료로** 주는 플랜이에요. 우리 과정의 교육 인증은 **기관이 훈련생 명단을 Figma에 제출해** 처리해요. 여러분이 따로 신청할 것은 없어요. 무료 플랜(Starter)과 무엇이 다른지 2026-11-14 기준 Figma 공식 도움말로 확인한 내용입니다.

| 기능 | Starter (무료) | **Education** (= Professional 등급) |
|---|---|---|
| Variables 만들기·적용하기 | ✅ 가능 | ✅ 가능 |
| 변수 Mode 여러 개 (Light/Dark) | ❌ 모드를 추가할 수 없음 | ✅ 여러 개 (Professional 기준 컬렉션당 10개까지) |
| Text style, Auto Layout, 컴포넌트, Variants | ✅ 가능 | ✅ 가능 |
| **Dev Mode** | ❌ 사용 불가 | ✅ **사용 가능** |

> 💡 Figma 플랜은 **팀마다 따로** 적용돼요. 그래서 F01부터 `my-shop-design` 파일을 **Education 플랜 팀 안에** 만들었어요. 오늘과 내일(Day 26)도 이 **파일 하나**를 그대로 씁니다.

### C. Figma 파일 열기 — `my-shop-design`

⏱ 강사 설명 1분 · 훈련생 실습 3분

오늘은 새 Figma 파일을 만들지 않아요. F01~F08에서 써 온 파일을 다시 엽니다.
1. Figma에 로그인한 뒤 홈 화면에서 **Education 플랜 팀**으로 들어가 `my-shop-design` 파일을 엽니다.
2. 왼쪽 **Pages** 에 `F01 연습` · `F03 와이어프레임` · `Components` · `Design System` · `Screens` · `Prototype` · `F08 AI 실험` 이 보이는지 확인합니다. 오늘은 **`Design System`** 페이지(토큰 견본)와 **`Components`** 페이지(메인 `ProductCard`)를 써요.
3. **Dev Mode 확인** — 이 파일에서 `Shift + D` 를 눌러 보세요.
   - 화면이 Dev Mode(개발자용 화면)로 바뀌면 준비 끝이에요. 다시 `Shift + D` 로 돌아오세요.
   - Dev Mode로 바뀌지 않거나 업그레이드(유료 결제) 안내가 나오면 **강사에게 알리세요.** 파일이 Education 팀이 아닌 곳에 있거나, 교육 인증이 아직 안 끝났거나 기간이 지난 경우예요.
   - 그동안에도 수업은 따라올 수 있어요. 값 읽기는 4절 **방법 ②**(오른쪽 사이드바)로 하면 돼요.

> 💡 F 단원을 빠져서 변수나 `ProductCard` 가 없다면, 2·3절의 **확인하기 표**가 그대로 완성 기준이에요. 표의 값대로 F05(변수·스타일)와 F04 🎨 Figma 8~9(ProductCard) 방법으로 먼저 채우세요. 시간이 모자라면 오늘은 표의 값만 보고 코드를 쳐도 돼요.

### D. 코드 프로젝트 만들기

⏱ 강사 설명 5분 · 훈련생 실습 10분

Day 11에서 한 것처럼 Vite로 React 프로젝트를 만듭니다. VS Code 터미널(**Terminal → New Terminal**)에서 수업 폴더로 이동한 뒤 한 줄씩 칩니다.

> ⚠️ 이 폴더가 **이미 Git 저장소 안**(예: Day 09에 `git init` 한 `js-practice` 안)이면 안 돼요. 오늘 만들 프로젝트가 자기만의 저장소를 갖도록, 바탕화면이나 `react-basic`처럼 Git 저장소가 아닌 폴더에서 시작하세요.

```bash
npm create vite@latest figma-day25 -- --template react-ts
cd figma-day25
npm install
```

- 중간에 질문이 나오면 화살표 키와 Enter로 답해요. ("지금 설치하고 실행할까요?" 같은 질문이 나오면 **No**를 골라도 돼요 — 바로 아래에서 `npm install`을 직접 하니까요.)
- 다 되면 VS Code **File → Open Folder…** 로 `figma-day25` 폴더를 엽니다.

**정리하기** — 기본으로 들어 있는 예제를 비웁니다.
1. `src/App.css` 파일을 지웁니다(마우스 오른쪽 → Delete).
2. `src/index.css` 의 내용을 **전부 지워 빈 파일**로 둡니다.
3. `src/App.tsx` 를 아래처럼 바꿉니다. (아직 `ProductCard`는 없으니 이 줄은 Step 3에서 넣어요.)

```tsx
function App() {
  return <main className="page">준비 완료</main>;
}

export default App;
```

4. `src/components/` 폴더를 새로 만듭니다(탐색기에서 `src` 위 마우스 오른쪽 → New Folder).
5. `index.html` 을 열어 `<html lang="en">` 의 `en` 을 `ko` 로 바꾸고, `<title>` 줄 **바로 위**에 Figma에서 쓸 글꼴(Noto Sans KR)을 불러오는 세 줄을 넣습니다. `<title>` 안의 글자도 `Day 25 디자인 토큰` 으로 바꿔요.

```html
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap" rel="stylesheet" />
```

   인터넷이 안 되면 이 글꼴 대신 컴퓨터의 기본 고딕체로 보여요. 실습에는 문제없어요.

6. 카드에 넣을 상품 사진을 준비합니다. 프로젝트 맨 위의 `public` 폴더 안에 `images` 폴더를 만들고(`public` 폴더가 없으면 `src`와 같은 높이에 먼저 만드세요), 강의 자료 `docs/shared/images/shirt.jpg` 를 `figma-day25/public/images/shirt.jpg` 로 **복사**합니다. `public` 안의 파일은 코드에서 `/images/shirt.jpg` 처럼 `/`로 시작하는 주소로 불러요.
7. `npm run dev` 를 치고, 터미널에 나온 `http://localhost:5173/` 을 Ctrl(Mac은 Cmd) + 클릭해서 엽니다. `준비 완료` 가 보이면 성공!

```
figma-day25/
├─ index.html
├─ package.json
├─ public/
│  └─ images/
│     └─ shirt.jpg
└─ src/
   ├─ components/     (지금은 비어 있음)
   ├─ App.tsx
   ├─ index.css       (지금은 빈 파일)
   └─ main.tsx
```

> 💡 `npm run dev` 는 켜 둔 채로 진행해요. 저장(`Ctrl + S`)할 때마다 브라우저가 알아서 바뀝니다. 끄려면 터미널에서 `Ctrl + C`.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 디자인 토큰이란?

> ⏱ [첫날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 3분 (합계 8분)

### 개념 이해

⏱ 강사 설명 5분

Day 01에서 "변수는 Figma 색상 스타일처럼 **값에 이름을 붙이는 것**"이라고 배웠죠? 디자인 토큰은 그 생각을 **디자인 팀 전체 규칙**으로 키운 거예요.

| 그냥 값 | 토큰 |
|---|---|
| `#2563EB` | `color/primary` |
| `24` | `space/lg` |
| `16` | `radius/lg` |

> 💡 Day 24에서 `--color-brand` 로 불렀던 브랜드 색(`#2563eb`)을 이 과정부터는 `primary` 라고 불러요. 디자인 시스템에서 흔히 쓰는 이름이에요.

토큰을 쓰면 좋은 점 세 가지:
1. **한 곳만 고치면 전부 바뀐다** — 브랜드 색이 바뀌어도 `color/primary` 값 하나만 고치면 돼요.
2. **디자이너와 개발자가 같은 말을 한다** — "파란색 좀 진하게" 대신 "`color/primary`" 라고 말해요.
3. **값이 제멋대로 늘어나지 않는다** — 간격이 13, 15, 17… 로 흩어지지 않고 4·8·16·24 안에서 고르게 돼요.

W17에서 CSS 변수 파일(`tokens.css`)을 쳐 봤고, F05에서는 같은 이름의 Figma 변수를 만들었어요. 오늘은 이 둘을 잇고 Tailwind까지 더해서, 토큰이 **세 곳에 같은 이름으로** 살게 합니다.

```
 Figma Variables          tokens.css (CSS 변수)            Tailwind 클래스
 color/primary     →     --color-primary: #2563eb;   →    bg-primary, text-primary
 space/lg          →     --spacing-lg: 24px;         →    p-lg, gap-lg
 radius/lg         →     --radius-lg: 16px;          →    rounded-lg
```

이름을 바꾸는 규칙은 하나예요: **Figma의 `/` 를 `-` 로 바꾸고 앞에 `--` 를 붙인다.** 단, Tailwind가 알아보는 이름 규칙(Step 7에서 설명)에 맞추려고 `space/` 는 `--spacing-`, 텍스트 스타일은 `--text-` 로 시작하게 정했어요. F05에서 변수마다 붙인 **코드 표기**(`var(--spacing-md)` 등)가 바로 이 규칙으로 만든 이름이에요.

### 🔧 바꿔보기 (머리로만)

⏱ 훈련생 실습 3분

`color/text-muted` 와 `radius/md` 는 CSS 변수로 어떤 이름이 될까요? → `--color-text-muted`, `--radius-md`

---

## 2. Figma에서 토큰 확인하기

> ⏱ [첫날 1~2교시] 훈련생 실습 10분

이 절은 **Figma에서** 합니다. 코드는 치지 않아요. 새로 만들지 않고, F05에서 만든 변수와 텍스트 스타일이 오늘 칠 코드와 **이름·값이 같은지** 점검해요. 이름이 한 글자만 달라도 코드에서는 오류 없이 조용히 어긋나니까요(F05 🔧 바꿔보기에서 봤죠?).

### 🎨 Figma 1. 변수 15개 확인하기

⏱ 훈련생 실습 4분

1. 캔버스 빈 곳을 클릭하거나 `Esc` 를 눌러 **아무것도 선택하지 않은** 상태로 만듭니다.
2. 왼쪽 탐색 막대에서 **Variables** 를 눌러 변수 창을 엽니다. (왼쪽에 이 버튼이 없으면 오른쪽 사이드바 **Local variables** 영역의 **Open variables** 를 눌러 보세요. 화면 버전에 따라 다를 수 있어요.)
3. 아래를 하나씩 확인합니다.
   - [ ] 그룹 `color` 8개, `space` 4개, `radius` 3개 — 모두 **15개**
   - [ ] 이름이 준비하기 A 표와 **글자까지** 같다 (특히 `primary-subtle`, `on-primary`, `text-muted`)
   - [ ] `Light` 열의 값이 준비하기 A 표와 같다 (`Dark` 열은 도전 과제에서 써요)
   - [ ] 변수 줄에 마우스를 올려 **Edit variable** 을 누르면 **Code syntax** 에 Web 코드 표기(`var(--color-primary)` 등)가 있다
4. 다르거나 빠진 것이 있으면 그 자리에서 고칩니다(F05 🎨 Figma 2·3·10과 같은 방법). 다 봤으면 변수 창을 닫아요.

> 💡 Figma 숫자에는 단위가 없어요. 화면에서는 px로 쓰이니까 코드로 옮길 때 **`px`를 붙여야** 합니다.

### 🎨 Figma 2. 텍스트 스타일 4개 확인하기

⏱ 훈련생 실습 4분

1. 아무것도 선택하지 않은 상태에서 오른쪽 사이드바의 **Text styles** 영역을 봅니다.
2. 스타일마다 값을 확인합니다. (스타일 이름 옆 편집 아이콘을 누르면 글꼴·크기·줄 높이가 보여요. 아이콘 위치는 화면 버전에 따라 다를 수 있어요.)
   - [ ] `Title` 20 / 28 Bold · `Body` 14 / 20 Regular · `Label` 14 / 20 Bold · `Caption` 12 / 16 Bold
   - [ ] 글꼴이 4개 모두 **Noto Sans KR**
3. `Design System` 페이지의 `ds-typography`(F06)에도 같은 견본이 있는지 봐 두세요. 코드를 치다 헷갈리면 이 페이지를 펼쳐 놓고 비교하면 돼요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

변수 15개와 스타일 4개가 표와 **모두 같으면** 성공! 이제 이 표가 Figma와 코드 사이의 **약속**이에요.

---

## 3. Figma에서 ProductCard 구조 점검하기

> ⏱ [첫날 2교시] 강사 설명 총 9분 · 훈련생 실습 총 10분 (합계 19분)

### 개념 이해 — Auto Layout은 CSS flex의 디자이너 버전

⏱ 강사 설명 9분

Auto Layout 패널의 설정은 거의 1:1로 CSS `flex` 속성이 돼요. 오늘의 핵심 표입니다.

| Figma Auto Layout | CSS (flex) | Tailwind |
|---|---|---|
| Auto layout 추가 (`Shift + A`) | `display: flex;` | `flex` |
| 방향 **Horizontal** (→) | `flex-direction: row;` (기본값) | `flex-row` |
| 방향 **Vertical** (↓) | `flex-direction: column;` | `flex-col` |
| **Wrap** (줄 바꿈) | `flex-wrap: wrap;` | `flex-wrap` |
| **Gap** 16 | `gap: 16px;` | `gap-4` 또는 토큰 `gap-md` |
| Gap **Auto** (Between) | `justify-content: space-between;` | `justify-between` |
| **Padding** 24 / 위아래 4·좌우 8 | `padding: 24px;` / `padding: 4px 8px;` | `p-lg` / `px-sm py-xs` |
| 정렬 상자 (alignment box) | 주축: `justify-content` · 교차축: `align-items` | `justify-…` · `items-…` |
| 자식 **Fixed** 320 | `width: 320px;` (가로 방향 부모 안이면 `flex-shrink: 0;` 도) | `w-80` (+ `shrink-0`) |
| 자식 **Hug contents** | 크기를 안 쓴다 (내용만큼). 단, 아래 ⚠️ 참고 | (안 씀) / `self-start` |
| 자식 **Fill container** — 부모와 **같은** 방향 | `flex: 1;` | `flex-1` |
| 자식 **Fill container** — 부모와 **수직** 방향 | `align-self: stretch;` (부모가 `align-items` 를 따로 안 정했으면 기본값이라 생략 가능) | `self-stretch` |
| Padding이 크기 안에 포함 | `box-sizing: border-box;` | Tailwind는 기본 적용 |

> ⚠️ **CSS 세로 flex의 함정**: CSS에서 `flex-direction: column` 부모 안의 자식은 **기본으로 가로를 꽉 채워요**(`align-items: stretch`). 그래서 Figma에서 Hug인 태그(`상의`)는 CSS에서 `align-self: flex-start;` 를 따로 써야 Hug처럼 보여요.

### 🎨 Figma 3. ProductCard 구조 점검하기

⏱ 훈련생 실습 6분

`Components` 페이지에서 **메인** `ProductCard`(Layers 아이콘 ◆)를 선택하고, Layers 패널과 오른쪽 사이드바에서 아래 표와 같은지 확인합니다. 인스턴스(◇)가 아니라 **메인**을 봐야 해요. 화면(`Screens`)의 카드는 F06에서 W를 Fill container로 바꾼 인스턴스라 값이 달라요.

| 레이어 | 확인할 값 (F04·F05에서 만든 값) |
|---|---|
| `ProductCard` | Vertical · W **Fixed** 320 · H **Hug** · Padding `space/lg` · Gap `space/md` · Fill `color/surface` · Stroke 1 `color/border` · 모서리 `radius/lg` |
| └ `image` | W **Fill container** · H **Fixed** 160 · 모서리 `radius/md` · 사진 `shirt.jpg` |
| └ `tag` | Horizontal · W·H **Hug** · Padding 위아래 `space/xs`·좌우 `space/sm` · Fill `color/primary-subtle` · 모서리 `radius/full` · 글자 `Caption` + `color/primary` |
| └ 이름 `린넨 셔츠` | `Title` + `color/text` |
| └ `description` | `Body` + `color/text-muted` · W **Fill container** |
| └ `footer` | Horizontal · W **Fill container** · Gap `space/sm` · 세로 가운데 |
| &nbsp;&nbsp;└ 가격 `39,000원` | `Title` + `color/text` · W **Fill container** |
| &nbsp;&nbsp;└ `Button` 인스턴스 | primary · **sm** · `label` `담기` → Padding 위아래 `space/xs`·좌우 `space/sm` · 모서리 `radius/md` · Fill `color/primary` · 글자 `Caption` + `color/on-primary` · 투명 Stroke 1 (불투명도 0%) |

- Layers 패널의 순서가 `image → tag → 이름 → description → footer` 인지 봅니다. (Auto layout은 레이어 순서대로 쌓여요.)
- 사이드바에 변수 이름 대신 **숫자**만 보이는 칸이 있으면, F05 방법(Apply variable)으로 메인에 연결하세요.

> 💡 F06에서 카드 안 버튼에 **min height 44**(모바일 터치 크기)를 걸었다면, 버튼 높이가 26이 아니라 44로 보여요. 오늘 따라 치기는 F05까지의 카드 모양을 옮기고, 이 값은 Step 5의 🔧 바꿔보기에서 코드로 넣어 봐요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Assets 탭에서 `ProductCard` 를 빈 곳에 끌어다 놓고(인스턴스), 오른쪽 사이드바의 `description` 속성 칸에 글자를 길게 써 보세요. 카드 높이가 **저절로** 늘어나면 Hug가 잘 된 거예요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

방금 놓은 인스턴스에서 `footer` 안의 `39,000원` 을 선택해 W를 **Hug contents** 로 바꾸면 버튼은 어디로 갈까요? 먼저 예상하고 바꿔 보세요.
<details>
<summary>정답 보기</summary>

가격 바로 오른쪽(Gap 8 만큼 떨어져서)으로 붙어요. Fill이던 가격이 남는 공간을 다 차지해서 버튼을 밀어냈던 거예요. 확인했으면 연습한 인스턴스는 지우세요(`Delete`). 메인은 건드리지 않았으니 그대로예요.
</details>

---

## 4. 수치 읽기 — Dev Mode와 오른쪽 사이드바

> ⏱ [첫날 2교시] 강사 설명 총 8분 · 훈련생 실습 총 6분 (합계 14분)

⏱ 바로 아래 본문 — 강사 설명 2분

코드로 옮기려면 Figma에서 **정확한 값과 토큰 이름**을 읽어야 해요. 방법이 둘인데, 우리 수업은 Education 플랜이라 **방법 ① Dev Mode**를 씁니다. 방법 ②도 알아 두세요. 디자인을 고치다가 모드를 바꾸지 않고 바로 값을 볼 때, 또는 나중에 무료 플랜 계정으로 일할 때 써요.

### 방법 ① Dev Mode (Education·Professional 이상) — 우리 수업 기본

⏱ 강사 설명 1분 · 훈련생 실습 3분

1. 위쪽 도구 막대의 **Dev Mode 토글**을 누르거나 `Shift + D` 를 누릅니다. (다시 `Shift + D` 를 누르면 디자인 모드로 돌아와요.)
2. `Components` 페이지에서 메인 `ProductCard` 를 클릭합니다.
3. 오른쪽 **Inspect** 패널에서 확인할 것:
   - 레이어 속성(크기, Auto layout, 채우기)이 보여요. 처음에는 **Code**(코드) 보기로 나와요.
   - 적용된 **스타일과 변수 이름**(`color/surface`, `space/lg` …)이 보여요.
   - **Code** 영역에서 CSS 코드를 볼 수 있어요. F05에서 코드 표기를 붙여 뒀으니 `background: var(--color-surface);` 처럼 **오늘 칠 이름 그대로** 보일 거예요. (버튼 위치와 이름은 Figma 화면 버전에 따라 조금 다를 수 있어요.)
4. 자식 레이어(`tag`, `footer` 안의 `Button` 인스턴스 등)도 하나씩 클릭해 값을 읽습니다. 안쪽 레이어는 캔버스에서 잘 안 잡히니 Layers 패널에서 고르거나, `Ctrl`(Mac은 `⌘`) + 클릭으로 바로 고르세요.

> ⚠️ Dev Mode의 CSS를 **그대로 붙여 넣지 마세요.** 프레임마다 `width`, `position` 같은 값이 잔뜩 들어 있고, 토큰 대신 숫자가 들어가 있을 때도 있어요. **값과 토큰 이름을 읽는 용도**로 쓰고, 코드는 오늘 배운 표대로 직접 씁니다.

### 방법 ② 오른쪽 사이드바에서 읽기 (무료 플랜에서도 가능)

⏱ 강사 설명 5분

Dev Mode를 켜지 않아도 **디자인 모드의 오른쪽 사이드바**에 필요한 값이 다 있어요.

| 읽을 것 | 어디서 |
|---|---|
| 방향·Gap·Padding·정렬 | 레이어 선택 → Auto layout 영역 |
| Hug / Fill / Fixed, 너비·높이 | Width·Height 칸과 그 드롭다운 |
| 색과 토큰 이름 | Fill·Stroke 영역 (변수를 연결했으면 숫자 대신 **변수 이름**이 보여요) |
| 모서리 | Corner radius 칸 |
| 글자 | 글자 영역의 텍스트 스타일 이름 (스타일을 풀어 보면 글꼴·크기·줄 높이) |

> 💡 **토큰을 연결해 두는 것 자체가 최고의 인수인계**예요. 사이드바에 `16` 대신 `space/md` 가 보이면 코드에도 `var(--spacing-md)` 라고 쓰면 되니까요. 숫자만 보이는 곳은 "토큰을 안 쓴 값" → 디자이너에게 확인할 곳이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`footer` 를 선택하고 사이드바에서 Gap 값을 읽어 보세요. 숫자 `8` 이 보이나요, 아니면 `space/sm` 이 보이나요? 숫자가 보이면 3절 표를 보고 F05 방법으로 메인에 변수를 연결하세요. 그다음 `Shift + D` 로 Dev Mode를 켜고 `footer` 를 다시 클릭해 보세요. Inspect 패널에도 **같은 이름**이 보이죠? 두 방법은 같은 정보를 다른 화면에서 보여 주는 거예요.

---

## 5. 토큰 → CSS 변수

> ⏱ [첫날 2~3교시] 강사 설명 총 6분 · 훈련생 실습 총 45분 (합계 51분)

이제부터 **VS Code에서** 코드를 칩니다.

### 개념 이해

⏱ 강사 설명 2분

W17에서 배운 그대로예요. CSS 변수는 `--이름: 값;` 으로 만들고 `var(--이름)` 으로 꺼내 써요. `:root` 안에 만들면 페이지 어디서나 쓸 수 있습니다.

```css
/* 읽기만 하세요 — 모양 보기 */
:root {
  --color-primary: #2563eb;   /* 만들기 */
}
.button {
  background: var(--color-primary);   /* 꺼내 쓰기 */
}
```

### ✍️ 따라 치기 — Step 1. 토큰 파일 만들기

⏱ 훈련생 실습 20분

`src` 폴더에 `tokens.css` 파일을 새로 만들고, 아래 네 조각을 차례로 칩니다. **W17에서 만든 `tokens.css` 와 이름이 똑같아요.** 다른 점은 글자 크기 하나예요. W17은 rem(`1.25rem`)으로, 오늘은 Figma 숫자 그대로 px(`20px`)로 써요(값의 크기는 같아요). 먼저 **색** 부분이에요.

```css
:root {
  /* 색 — Figma: color/... */
  --color-primary: #2563eb;
  --color-primary-subtle: #eff6ff;
  --color-on-primary: #ffffff;
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-surface: #ffffff;
  --color-background: #f3f4f6;
  --color-border: #e5e7eb;
```

이어서 **같은 `:root {` 안에**(닫는 `}` 를 아직 치지 말고) 간격과 모서리를 칩니다.

```css

  /* 간격 — Figma: space/... (단위 px) */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  /* 모서리 — Figma: radius/... */
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;
```

이어서 글꼴과 텍스트 스타일 앞부분을 칩니다.

```css

  /* 글꼴 — Figma: Text styles (크기 / 줄 높이) */
  --font-sans: 'Noto Sans KR', 'Malgun Gothic', sans-serif;
  --text-title: 20px;
  --text-title--line-height: 28px;
  --text-body: 14px;
  --text-body--line-height: 20px;
```

마지막으로 나머지 텍스트 스타일과 닫는 `}` 를 칩니다.

```css
  --text-label: 14px;
  --text-label--line-height: 20px;
  --text-caption: 12px;
  --text-caption--line-height: 16px;
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `:root { … }` | 문서 전체에 변수를 만든다 |
| `--color-primary: #2563eb;` | Figma `color/primary` → `/` 를 `-` 로, 앞에 `--` |
| `--spacing-lg: 24px;` | Figma 숫자 `24` 에 **`px`** 를 붙였다 |
| `--text-title--line-height` | `--text-title` 의 짝인 줄 높이. 하이픈이 **두 개**(`--`)인 건 Tailwind 이름 규칙이라서예요(Step 7) |
| `--font-sans` | 글꼴 목록. 앞의 글꼴이 없으면 다음 글꼴을 써요 |

### ✍️ 따라 치기 — Step 2. 토큰 파일 연결하기

⏱ 훈련생 실습 17분

비워 둔 `src/index.css` 에 칩니다. `@import` 는 **파일 맨 위**에 있어야 해요.

```css
@import './tokens.css';

* {
  box-sizing: border-box; /* Figma처럼 padding을 크기 안쪽에 포함 */
}
```

이어서 `index.css` 맨 아래에 칩니다.

```css

body {
  margin: 0;
  font-family: var(--font-sans);
  background: var(--color-background);
  color: var(--color-text);
}
```

이어서 `index.css` 맨 아래에 화면 틀을 칩니다.

```css

/* 화면 전체 — 카드 두 장을 가로로 늘어놓고, 좁으면 다음 줄로 */
.page {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
}
```

이어서 맨 아래에 페이지 제목 스타일을 칩니다.

```css

.page-title {
  margin: 0 0 var(--spacing-sm);
  font-size: var(--text-body);
  color: var(--color-text-muted);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

브라우저 배경이 연한 회색(`#f3f4f6`)으로 바뀌고 `준비 완료` 글자 모양이 바뀌면 성공! (`main.tsx` 가 이미 `index.css` 를 불러오고 있어서 따로 연결할 필요가 없어요.)

**F12 → Elements** 탭에서 `<html>` 을 클릭하고 오른쪽 **Styles** 에서 `:root` 를 찾아보세요. 만든 변수가 쭉 보여요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

`body` 의 `var(--color-background)` 를 `var(--color-backgrund)` 로 틀리게 바꾸고 저장해 보세요.
- 배경이 **흰색으로 돌아가고**, 콘솔에는 **아무 오류도 안 나와요.** CSS는 틀린 줄을 조용히 무시하거든요.
- 그래서 CSS가 안 먹을 땐 **F12 → Elements → Styles** 에서 그 줄을 직접 찾아봐야 해요. 이름 철자부터 확인하세요.

다시 `background` 로 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`tokens.css` 의 `--color-background: #f3f4f6;` 줄에서 값을 `#fef3c7`(연노랑)으로 고치고 저장해 보세요. 화면 배경이 바뀌죠? Figma 변수 값을 바꾸면 화면 전체가 바뀌던 것과 같아요. 확인했으면 `#f3f4f6` 으로 돌려 두세요.

---

## 6. Auto Layout → CSS flex로 카드 옮기기

> ⏱ [첫날 3교시~둘째 날 1교시] 강사 설명 총 12분 · 훈련생 실습 총 77분 (합계 89분)

### ✍️ 따라 치기 — Step 3. 카드 바깥 틀 — Auto Layout을 flex로

⏱ 훈련생 실습 29분

`src/components/` 에 `ProductCard.tsx` 와 `ProductCard.module.css` 두 파일을 만듭니다. (CSS Modules는 Day 18에서 배웠죠. 파일 이름이 `.module.css` 로 끝나야 해요.)

`ProductCard.tsx` 에 칩니다.

```tsx
import styles from './ProductCard.module.css';

// Figma 메인 컴포넌트 "ProductCard"(my-shop-design · Components 페이지)를 그대로 옮긴 컴포넌트
function ProductCard() {
  return (
    <article className={styles.card}>
    </article>
  );
}
```

이어서 파일 **맨 아래**에 한 줄 칩니다.

```tsx

export default ProductCard;
```

이제 `<article …>` 과 `</article>` **사이**에 사진을 칩니다.

```tsx
      <img
        className={styles.image}
        src="/images/shirt.jpg"
        alt="린넨 셔츠 사진"
      />
```

`ProductCard.module.css` 에 칩니다. 3절 표(🎨 Figma 3)에서 확인한 값을 **주석과 1:1로** 맞춰 보세요.

```css
.card {
  display: flex;                         /* Auto layout 켜기 (Shift + A) */
  flex-direction: column;                /* 방향: Vertical */
  gap: var(--spacing-md);                /* Gap: space/md (16) */
  padding: var(--spacing-lg);            /* Padding: space/lg (24) */
  width: 320px;                          /* Width: Fixed 320 */
  background: var(--color-surface);      /* Fill: color/surface */
  border: 1px solid var(--color-border); /* Stroke: color/border, 1 */
  border-radius: var(--radius-lg);       /* Corner radius: radius/lg */
}
```

이어서 `ProductCard.module.css` 맨 아래에 사진 자리를 칩니다.

```css

.image {
  display: block;
  width: 100%;                           /* Width: Fill container */
  height: 160px;                         /* Height: Fixed 160 */
  object-fit: cover;                     /* 사진 비율을 지키며 꽉 채우기 */
  border-radius: var(--radius-md);
  background: var(--color-background);   /* 사진이 안 뜰 때 보이는 회색 */
}
```

마지막으로 `src/App.tsx` 를 아래처럼 바꿉니다.

```tsx
import ProductCard from './components/ProductCard.tsx';

function App() {
  return (
    <main className="page">
      <section>
        <h1 className="page-title">CSS Modules + CSS 변수</h1>
        <ProductCard />
      </section>
    </main>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

흰 카드 안에 셔츠 사진이 보이면 성공! 사진 대신 `alt` 글자 `린넨 셔츠 사진` 만 보이면 `public/images/shirt.jpg` 위치와 파일 이름을 확인하세요(준비하기 D의 6번).

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | Figma에서는 |
|---|---|
| `display: flex;` + `flex-direction: column;` | Auto layout, 방향 Vertical |
| `gap: var(--spacing-md);` | Gap에 `space/md` 변수 연결 |
| `width: 320px;` | Width Fixed 320 |
| `width: 100%;` (`.image`) | Width Fill container (부모가 세로 방향이라 가로 Fill은 100%로도 돼요) |
| `object-fit: cover;` | 이미지 Fill의 **Fill** 모드 (비율 유지, 넘치는 부분 자르기) |
| `border: 1px solid …` | Stroke. 단, Figma의 Stroke는 보통 자리를 차지하지 않지만 CSS `border` 는 자리를 차지해서, 안쪽이 좌우 1px씩 좁아져요(272 → 270). 눈으로는 거의 차이가 없어요 |

### ✍️ 따라 치기 — Step 4. 카드 안쪽 글자 — 텍스트 스타일 옮기기

⏱ 훈련생 실습 18분

`ProductCard.tsx` 의 `<img … />` **바로 아래**(`</article>` 위)에 칩니다.

```tsx
      <span className={styles.tag}>상의</span>
      <h2 className={styles.title}>린넨 셔츠</h2>
      <p className={styles.description}>가볍고 시원한 여름용 셔츠예요.</p>
```

`ProductCard.module.css` 맨 아래에 칩니다.

```css

.tag {
  align-self: flex-start;                /* Hug — 세로 방향 부모 안에서 옆으로 늘어나지 않게 */
  padding: var(--spacing-xs) var(--spacing-sm); /* 위아래 4, 좌우 8 */
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  font-size: var(--text-caption);        /* Text style: Caption */
  line-height: var(--text-caption--line-height);
  font-weight: 700;
}
```

이어서 맨 아래에 제목과 설명을 칩니다.

```css

.title {
  margin: 0;                             /* 브라우저 기본 여백 없애기 — Figma엔 없던 값 */
  font-size: var(--text-title);          /* Text style: Title */
  line-height: var(--text-title--line-height);
  font-weight: 700;
}
```

이어서 맨 아래에 설명을 칩니다.

```css

.description {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--text-body);           /* Text style: Body */
  line-height: var(--text-body--line-height);
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`.tag` 의 `align-self: flex-start;` 줄을 지우면 태그는 어떻게 보일까요? 먼저 예상하고, 줄 앞에 `/*`, 뒤에 `*/` 를 붙여 주석으로 만든 뒤 저장해 보세요.
<details>
<summary>정답 보기</summary>

연한 파란 배경이 **카드 너비 전체로** 늘어나요. 세로 flex 부모의 자식은 기본으로 가로를 꽉 채우기(`stretch`) 때문이에요. Figma로 치면 Hug가 Fill container로 바뀐 것과 같아요. 확인했으면 주석을 풀어 되돌려 두세요.
</details>

### 💡 왜 `margin: 0` 을 쓸까?

⏱ 강사 설명 2분

Figma 텍스트에는 바깥 여백이 없지만, 브라우저는 `<h2>`, `<p>` 에 **기본 여백**을 붙여요. 이걸 없애야 Gap 16만큼만 떨어져서 Figma와 똑같아져요.

### ✍️ 따라 치기 — Step 5. 가격 줄 — Fill과 Hug 옮기기

⏱ 훈련생 실습 20분

`ProductCard.tsx` 의 `<p …>…</p>` **바로 아래**에 칩니다.

```tsx
      <div className={styles.footer}>
        <strong className={styles.price}>39,000원</strong>
        <button type="button" className={styles.button}>
          담기
        </button>
      </div>
```

`ProductCard.module.css` 맨 아래에 칩니다.

```css

.footer {
  display: flex;                         /* 방향: Horizontal (flex-direction 기본값 row) */
  align-items: center;                   /* 정렬: 세로 가운데 */
  gap: var(--spacing-sm);                /* Gap: space/sm (8) */
  /* Width: Fill container — 세로 방향 부모(.card) 안의 자식은 기본으로 가로를 꽉 채워요 */
}
```

이어서 맨 아래에 가격을 칩니다.

```css

.price {
  flex: 1;                               /* Width: Fill container — 남는 가로 공간을 모두 차지 */
  font-size: var(--text-title);
  line-height: var(--text-title--line-height);
}
```

이어서 맨 아래에 버튼을 칩니다.

```css

.button {
  /* Width/Height: Hug contents — 아무것도 안 쓰면 글자 크기만큼 */
  padding: var(--spacing-xs) var(--spacing-sm); /* Button sm: 위아래 4, 좌우 8 */
  border: 1px solid transparent;         /* 투명 Stroke 1 (F04) — 크기 맞추기용 */
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--color-on-primary);
```

이어서 **같은 `.button { }` 안에**(닫는 `}` 는 아직 치지 말고) 글자와 커서를 칩니다.

```css
  font-family: inherit;                  /* 버튼은 글꼴을 물려받지 않아서 직접 지정 */
  font-size: var(--text-caption);        /* Text style: Caption (Button sm) */
  line-height: var(--text-caption--line-height);
  font-weight: 700;
  cursor: pointer;
}
```

> 💡 Figma에서 이 `담기` 는 `Button` 세트의 **인스턴스**(primary · sm)예요. 오늘은 카드 안에 그냥 `<button>` 으로 그리면서 sm 값만 옮기고, 인스턴스를 React 컴포넌트로 옮기는 건 Day 26에서 해요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Figma 카드와 나란히 놓고 비교해 보세요. 가격은 왼쪽, `담기` 버튼은 오른쪽 끝에 붙으면 성공!

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | Figma에서는 |
|---|---|
| `.footer { display: flex; }` | 방향 Horizontal (CSS 기본 방향이 가로라서 `flex-direction` 생략) |
| `align-items: center;` | 정렬 상자의 세로 가운데 |
| `flex: 1;` (`.price`) | Width **Fill container** — 부모와 **같은 방향**의 Fill은 `flex: 1` |
| (크기 안 씀) `.button` | **Hug contents** |
| `border: 1px solid transparent;` | 불투명도 0% Stroke 1. CSS `border` 도 크기에 들어가서, 테두리 있는 버튼(secondary)과 크기를 맞춰요 (F04와 같은 생각) |
| `font-family: inherit;` | 버튼·입력창은 부모 글꼴을 자동으로 물려받지 않아요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `.footer` 에 `justify-content: space-between;` 을 추가하고, `.price` 의 `flex: 1;` 을 지워 보세요. 모양이 같죠? Figma Gap **Auto** 로 만든 것과 같은 결과예요. 확인했으면 되돌려 두세요.
- `.card` 의 `width: 320px;` 을 `width: 400px;` 으로 고쳐 보세요. 사진·설명·가격 줄이 모두 함께 넓어져요(Fill이니까). 버튼 크기는 그대로예요(Hug니까). 확인했으면 `320px` 로 되돌려 두세요.
- `.button { }` 안 맨 끝(`cursor: pointer;` 아래)에 `min-height: 44px;` 를 추가해 보세요. F06에서 카드 버튼에 건 **min height 44**(모바일 터치 크기)를 옮긴 거예요. 버튼이 위아래로 커지고, 글자는 버튼 안 세로 가운데에 그대로 있어요(`<button>` 은 원래 내용을 세로 가운데에 놓아요). 확인했으면 이 줄은 지워 두세요. 오늘 완성본(`examples/`)은 F05까지의 카드 모양이에요.

---

## 7. 같은 토큰을 Tailwind 테마로

> ⏱ [둘째 날 1~2교시] 강사 설명 총 16분 · 훈련생 실습 총 52분 (합계 68분)

Day 19에서 Tailwind를 썼죠? Tailwind 4는 토큰을 `@theme` 블록에 적으면 **그 이름으로 클래스를 만들어 줘요.**

### 개념 이해 — 이름 규칙(namespace)

⏱ 강사 설명 6분

Tailwind 공식 문서의 규칙입니다. 변수 이름 앞부분이 **어떤 클래스가 생길지**를 정해요.

| 변수 이름 앞부분 | 생기는 클래스 | 오늘 토큰 예 |
|---|---|---|
| `--color-*` | `bg-*`, `text-*`, `border-*` … | `--color-primary` → `bg-primary`, `text-primary` |
| `--spacing-*` | `p-*`, `px-*`, `gap-*`, `w-*` … | `--spacing-lg` → `p-lg`, `gap-lg` |
| `--radius-*` | `rounded-*` | `--radius-lg` → `rounded-lg` |
| `--text-*` (+ `--text-*--line-height`) | `text-*` (글자 크기 + 줄 높이) | `--text-title` → `text-title` |
| `--font-*` | `font-*` (글꼴) | `--font-sans` → 기본 글꼴 |

그래서 Step 1에서 일부러 `--spacing-`, `--text-` 같은 이름을 골랐던 거예요. **CSS 변수 이름 = Tailwind 이름**이 되도록요.

> 💡 `--color-text` 는 `text-text` 라는 클래스가 돼요. 앞의 `text-` 는 "글자색", 뒤의 `text` 는 토큰 이름이에요. `--radius-md`, `--radius-lg` 는 Tailwind 기본값과 이름이 같아서 **우리 값으로 덮어써요**(`rounded-lg` 가 16px이 돼요).

### ✍️ 따라 치기 — Step 6. Tailwind 설치하기

⏱ 훈련생 실습 9분

`npm run dev` 가 켜진 터미널에서 `Ctrl + C` 로 끄고, Tailwind 공식 문서(Vite 설치 안내)대로 칩니다.

```bash
npm install tailwindcss @tailwindcss/vite
```

`vite.config.ts` 를 열어 두 곳을 고칩니다. `import` 줄 하나를 **추가**하고, `plugins` 배열에 `tailwindcss()` 를 **추가**해요.

```ts
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // ← 새로 추가
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()], // ← tailwindcss() 추가
});
```

> 만들어진 파일에 세미콜론(`;`)이 없거나 `import` 순서가 달라도 괜찮아요. **두 곳만** 고치면 돼요.

`src/index.css` **맨 첫 줄**(`@import './tokens.css';` 위)에 한 줄 추가합니다.

```css
@import 'tailwindcss';       /* ← 새로 추가 */
@import './tokens.css';
```

`npm run dev` 로 다시 켭니다.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

카드는 그대로예요. 대신 위쪽 회색 제목 `CSS Modules + CSS 변수` 가 **굵지 않은 보통 글씨**로 바뀌어요. Tailwind가 브라우저 기본 스타일을 정리(Preflight)하면서 `<h1>` 의 굵기와 여백을 초기화했기 때문이에요. 카드 안 글자는 Step 4에서 `margin: 0`, `font-weight: 700` 을 직접 써 두어서 영향을 받지 않아요.

### ✍️ 따라 치기 — Step 7. :root를 @theme로 바꾸기

⏱ 훈련생 실습 5분

`tokens.css` 의 **첫 줄 하나만** 고칩니다.

```css
@theme static {      /* ← 원래 :root { 였던 줄 */
  /* 색 — Figma: color/... */
  --color-primary: #2563eb;
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `@theme { … }` | "이 변수들로 Tailwind 클래스를 만들어 줘". 결과 CSS에는 `:root` 변수로도 나와요 |
| `static` | 기본(`@theme`)은 **쓰인 변수만** 결과 CSS에 출력해요. `static` 을 붙이면 **안 쓰인 것까지 전부** 출력해요. 토큰 파일을 "전체 목록"으로 남겨 두고, 어디서 `var(--…)` 로 꺼내 써도 안심하려고 붙여요 |

> ⚠️ `@theme` 는 다른 규칙 안에 넣으면 안 되고 **파일 맨 바깥**에 써야 해요. 그리고 Tailwind가 읽는 CSS(`@import 'tailwindcss'` 가 있는 파일과 그 파일이 `@import` 한 파일) 안에 있어야 해요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면은 그대로여야 해요. CSS Modules 카드가 그대로 보이면 성공! (`:root` 변수가 그대로 만들어지고 있다는 뜻이에요.)

### ✍️ 따라 치기 — Step 8. 같은 카드를 Tailwind로

⏱ 훈련생 실습 22분

`src/components/TailwindCard.tsx` 를 새로 만들어 칩니다. 먼저 바깥 틀이에요.

```tsx
function TailwindCard() {
  return (
    <article className="flex w-80 flex-col gap-md rounded-lg border border-border bg-surface p-lg">
    </article>
  );
}

export default TailwindCard;
```

`<article …>` 과 `</article>` **사이**에 사진을 칩니다.

```tsx
      <img
        className="block h-40 w-full rounded-md bg-background object-cover"
        src="/images/shirt.jpg"
        alt="린넨 셔츠 사진"
      />
```

`<img … />` **바로 아래**(`</article>` 위)에 글자를 칩니다.

```tsx
      <span className="self-start rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
        상의
      </span>
      <h2 className="text-title font-bold">린넨 셔츠</h2>
      <p className="text-body text-text-muted">가볍고 시원한 여름용 셔츠예요.</p>
```

방금 친 `<p …>…</p>` **바로 아래**에 가격 줄을 칩니다.

```tsx
      <div className="flex items-center gap-sm">
        <strong className="flex-1 text-title">39,000원</strong>
        <button
          type="button"
          className="cursor-pointer rounded-md border border-transparent bg-primary px-sm py-xs text-caption font-bold text-on-primary"
        >
          담기
        </button>
      </div>
```

`src/App.tsx` 에서 두 곳을 추가합니다. 맨 위 `import` 아래에 한 줄, 그리고 첫 번째 `</section>` 아래에 두 번째 `<section>` 을 넣어요.

```tsx
import ProductCard from './components/ProductCard.tsx';
import TailwindCard from './components/TailwindCard.tsx'; // ← 새로 추가
```

```tsx
        <ProductCard />
      </section>
      <section>                                            {/* ← 여기부터 새로 추가 */}
        <h1 className="page-title">Tailwind + @theme</h1>
        <TailwindCard />
      </section>                                           {/* ← 여기까지 */}
    </main>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

카드 **두 장이 똑같이** 보이면 성공! 같은 토큰에서 나왔으니까요. 창을 좁히면 두 번째 카드가 아래 줄로 내려가요(`.page` 의 `flex-wrap`).

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| Tailwind 클래스 | 만든 곳 | CSS Modules 버전 |
|---|---|---|
| `w-80` | Tailwind 기본 (80 × 4px = 320px) | `width: 320px;` |
| `h-40` | Tailwind 기본 (40 × 4px = 160px) | `height: 160px;` |
| `gap-md`, `p-lg`, `px-sm` | 우리 `--spacing-*` | `var(--spacing-md)` … |
| `bg-surface`, `border-border`, `text-text-muted` | 우리 `--color-*` | `var(--color-surface)` … |
| `rounded-lg` | 우리 `--radius-lg` (기본값 덮어씀) | `var(--radius-lg)` |
| `text-title` | 우리 `--text-title` (+ 줄 높이) | `font-size` + `line-height` 두 줄 |
| `self-start` / `flex-1` | Tailwind 기본 | `align-self: flex-start;` / `flex: 1;` |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`tokens.css` 의 `--radius-lg: 16px;` 줄에서 `16px` 을 `0px` 로 고쳐 보세요. **두 카드가 동시에** 각진 모서리가 돼요. 토큰 한 곳 → CSS Modules와 Tailwind 모두 바뀌어요. 확인했으면 `16px` 로 되돌려 두세요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

`TailwindCard.tsx` 의 `<button>` 의 `className` 안에 있는 `bg-primary` 를 `bg-primery` 로 틀리게 바꾸고 저장해 보세요. (`bg-primary-subtle` 이 아니라 버튼 쪽이에요.)
- 버튼 배경이 사라지고, 흰 글자(`text-on-primary`)가 흰 카드 위에 놓여서 **`담기` 글자도 거의 안 보여요.** 그런데 **오류는 하나도 안 나요.** Tailwind는 모르는 클래스 이름을 그냥 무시해요.
- VS Code 확장 **Tailwind CSS IntelliSense** 를 설치해 두면, 클래스에 마우스를 올렸을 때 실제 CSS가 보여서 이런 오타를 찾기 쉬워요. 맞는 이름에만 CSS가 보여요.

다시 `bg-primary` 로 고쳐 두세요.

### 💥 일부러 틀려 보기 — 타입 오류

⏱ 훈련생 실습 4분

`src/App.tsx` 의 `<TailwindCard />` 를 `<TailwindCard price={39000} />` 로 바꿔 보세요. `price` 아래에 **빨간 물결 밑줄**이 생겨요. 마우스를 올리거나, 새 터미널에서 `npx tsc -b` 를 치면 이렇게 나와요.

```
src/App.tsx:12:22 - error TS2322: Type '{ price: number; }' is not assignable to type 'IntrinsicAttributes'.
  Property 'price' does not exist on type 'IntrinsicAttributes'.
```
(`파일:줄:칸 - error TS번호: 설명` 모양이에요. 줄·칸 숫자는 내 파일에 따라 달라요. `IntrinsicAttributes` 는 `key` 처럼 어느 컴포넌트에나 붙일 수 있는 기본 속성을 말해요.) 두 번째 줄이 핵심이에요: "**`price` 라는 속성은 이 컴포넌트에 없어요**". 오늘의 카드는 값을 받지 않는 컴포넌트라서, 받지 않는 값을 넘기면 TypeScript가 알려 줘요. 다음 시간(Day 26)에는 카드와 버튼이 값(props)을 받도록 **타입으로 적어 두는** 방법을 배워요. 확인했으면 `<TailwindCard />` 로 되돌려 두세요.

> 💡 `npm run dev` 는 타입 오류가 있어도 화면을 띄워 줘요. 타입 검사는 VS Code와 `npm run build` 가 해요. 오늘 회차 끝에는 `npm run build` 로 오류가 없는지 확인해 보세요.

---

## 실습 과제

> ⏱ [둘째 날 3~4교시] 훈련생 실습 79분

### 기본 과제 — 프로필 카드를 토큰으로 옮기기

⏱ 훈련생 실습 50분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

**① Figma에서 먼저 만들기 (복습)** — `my-shop-design` 파일의 `Components` 페이지 빈 곳에, 아래 시안을 Auto Layout과 F05 변수·텍스트 스타일로 만들고 **Create component** 로 컴포넌트 `ProfileCard` 를 만듭니다. F01·F04·F05에서 한 방법 그대로예요.

```
┌──────────────────────────────────────────┐ ← ProfileCard (Horizontal, W 360 Fixed, Padding space/md, Gap space/md, 세로 가운데)
│ ( 민 )   김민지                 [ 팔로우 ] │
│          UI 디자이너                       │
└──────────────────────────────────────────┘
  avatar     info (Vertical, Gap space/xs,     button (Hug)
  56×56      W Fill container)
```

| 레이어 | 값 |
|---|---|
| ProfileCard | Horizontal, W Fixed 360, H Hug, Padding `space/md`, Gap `space/md`, 정렬 세로 가운데, Fill `color/surface`, Stroke 1 `color/border`, 모서리 `radius/lg` |
| avatar | W·H Fixed 56, 안쪽 글자 `민` 가로·세로 가운데, Fill `color/primary-subtle`, 글자 Title·`color/primary`, 모서리 `radius/full` |
| info | Vertical, Gap `space/xs`, W **Fill container** — 안에 `김민지`(Title), `UI 디자이너`(Body, `color/text-muted`) |
| button | Hug, Padding 위아래 `space/sm`·좌우 `space/md`, Fill `color/surface`, Stroke 1 `color/primary`, 모서리 `radius/md`, 글자 Label·`color/primary` — F04 `Button` 세트의 **secondary · md** 와 같은 모양이라, Assets에서 `Button` 인스턴스를 놓고 `variant` secondary · `label` `팔로우` 로 바꿔도 돼요 |

**② 코드로 옮기기** — 강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**), 터미널에서 `npm install` → `npm run dev`. 파일의 **TODO** 를 순서대로 채우세요. `// TODO` 나 `/* TODO */` 줄은 지우지 말고 그 아래에 칩니다.

할 일 요약:
1. `src/tokens.css` — 빠진 색 토큰 2개(`--color-primary-subtle`, `--color-border`) 추가
2. `src/tokens.css` — `--radius-full` 추가
3. `src/components/ProfileCard.module.css` — `.card` 를 Horizontal Auto Layout으로
4. `.avatar` — Fixed 56×56, 글자 가운데, 줄어들지 않게
5. `.info` — Vertical + Fill container
6. `.button` — Hug + 보조 버튼 모양
7. `src/components/TailwindProfileCard.tsx` — 두 곳의 `className` 채우기

> 💡 다 채우면 브라우저에 **똑같은 프로필 카드 두 장**이 보여야 해요. Tailwind 숫자 한 칸은 4px이에요(`w-90` = 360px, `size-14` = 56px).

### 도전 과제 — 다크 모드 토큰

⏱ 훈련생 실습 14분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

힌트만 있어요. 자세한 안내는 `exercises/challenge.md` 를 보세요.
- Figma: F05에서 만든 `Dark` 모드의 색 값을 변수 창(또는 `Design System` 페이지의 Dark 색 견본)에서 읽어 오세요. `ProfileCard` 인스턴스를 하나 놓고 **Apply variable mode → Dark** 를 주면 어두운 시안도 볼 수 있어요.
- 코드: `tokens.css` 의 `@theme` **바깥 아래**에 `[data-theme='dark'] { … }` 블록을 만들어 **같은 이름의 색 변수 값만** 바꿔 쓰세요.
- `App.tsx` 에서 `useState`(Day 13)로 `'light'` / `'dark'` 를 기억하고, 버튼으로 바꾸고, `<main>` 을 감싼 바깥 `<div>` 에 `data-theme={theme}` 를 붙이세요.

정답은 `solutions/` 폴더에 있어요(기본 + 도전이 함께 들어 있어요). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — Figma MCP 연결 — 토큰 읽기

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **5단계 · 디자인 ↔ 코드 연결(MCP)** 이에요.

> 💡 **MCP란?** AI가 외부 도구·데이터(Figma, Notion 등)에 접속하는 **표준 연결 방법**이에요. Figma MCP를 연결하면 Claude Code가 Figma 파일의 변수·컴포넌트를 **직접 읽어요**(붙여 넣기·캡처가 필요 없어요). Figma Education은 Full·Dev 좌석 기준 **하루 200회·분당 10회**까지예요. View 좌석은 훨씬 적으니 강사에게 좌석을 확인해요.
>
> 자세한 설명: [Figma](../../docs/AI-실무-설계.md#figma)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) + Figma MCP (원격 서버) | 디자인 연결자 | **MCP** 로 Figma 데이터를 직접 읽기 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) Figma MCP 원격 서버를 Claude Code에 연결해요: `claude mcp add --transport http figma https://mcp.figma.com/mcp` → 세션 안에서 `/mcp` 로 Figma 로그인. (Figma 공식 플러그인을 설치하면 MCP 연결과 Figma 스킬이 함께 들어와요 — [AI 실무 설계](../../docs/AI-실무-설계.md#figma) 참고)
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
Figma 파일 [링크]의 Variables 를 읽어 우리 tokens.css 와 이름·값이 다른 것만 표로 보여 줘. 파일은 바꾸지 마.
```

3. **검증**: 표의 차이를 Figma Variables 패널에서 **직접** 확인해요. (Education 플랜 Full·Dev 좌석 하루 200회 한도 — 한 번에 묶어서 요청해요.)
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

> 🧩 **안 될 때**: `/mcp` 로그인이 안 되거나 한도 오류가 나면 좌석(Full·Dev인지)을 강사에게 확인해요. 그동안은 강사 시연 결과(차이 표)를 받아 Figma Variables 패널과 **직접** 비교해요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 색·간격이 안 먹는데 **오류가 없음** | `var(--…)` 이름 오타, 또는 `px` 빠짐(`--spacing-lg: 24;`) | F12 → Elements → Styles 에서 그 줄 확인. 철자와 `px` 확인 |
| Tailwind 클래스가 안 먹는데 **오류가 없음** | 클래스 이름 오타(`bg-primery`), 또는 토큰 이름과 다름 | `tokens.css` 의 `--color-…` 이름과 비교. IntelliSense 확장 사용 |
| `npm run dev` 가 안 켜지고 터미널에 `error when starting dev server:` … `Cannot find package '@tailwindcss/vite'` | `vite.config.ts` 는 고쳤는데 설치를 안 함 | `npm install tailwindcss @tailwindcss/vite` |
| Step 7 뒤에 카드의 색·간격이 **전부** 사라짐 (`npm run build` 하면 `Unknown at rule: @theme` 경고) | `index.css` 에 `@import 'tailwindcss';` 가 없어서 `@theme` 를 아무도 못 읽음 | Step 6의 `index.css` 첫 줄과 `vite.config.ts` 두 곳 다시 확인 |
| 태그가 카드 너비만큼 길게 늘어남 | 세로 flex 자식은 기본으로 stretch | `align-self: flex-start;` (Tailwind `self-start`) |
| 가격 줄에서 버튼이 가격 옆에 붙음 | 가격에 Fill(`flex: 1`)을 안 줌 | `.price { flex: 1; }` |
| 제목 위아래가 Figma보다 넓음 | 브라우저 기본 `margin` | `margin: 0;` |
| Figma: Dev Mode 코드에 `var(--color-surface)` 대신 `#FFFFFF` 같은 숫자나 `--space-md` 처럼 다른 이름이 보임 | 그 레이어에 변수를 연결하지 않았거나(숫자), 변수에 코드 표기가 없음(다른 이름) | 3절 표대로 메인 `ProductCard` 에 변수 연결 / 변수 창 **Edit variable** → **Code syntax** 에 `var(--spacing-md)` (F05 🎨 Figma 10) |
| Figma: `my-shop-design` 에 변수나 `ProductCard` 가 없음 | F04·F05를 못 했거나 다른 파일을 엶 | 파일 이름·팀 확인. 없으면 준비하기 C의 💡대로 표를 보고 채우기 |
| Figma: `Shift + D` 를 눌러도 Dev Mode로 안 바뀌거나 업그레이드 안내가 나옴 | 파일이 Starter 팀에 있거나, 교육 인증이 안 끝났거나 기간이 지남 | 강사에게 알리고, 그동안 4절 **방법 ②** (오른쪽 사이드바)로 읽기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `my-shop-design` 의 변수 15개·텍스트 스타일 4개가 오늘 `tokens.css` 와 이름·값이 같은지 확인했다
- [ ] Figma 이름 `space/lg` 를 CSS 이름 `--spacing-lg` 로 바꾸는 규칙을 말할 수 있다
- [ ] Hug / Fill / Fixed 를 각각 CSS로 어떻게 쓰는지 말할 수 있다 (특히 세로 flex의 stretch 함정)
- [ ] `:root` 와 `@theme static` 의 차이를 한 문장으로 설명할 수 있다
- [ ] Dev Mode의 Inspect 패널에서 값과 토큰 이름을 읽을 수 있다 (Dev Mode 없이 오른쪽 사이드바에서도)
- [ ] TypeScript 오류 메시지(`파일:줄:칸 - error TS번호: 설명`)에서 어느 파일·어느 줄이 문제인지 찾을 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

오늘은 새 프로젝트(`figma-day25`)를 만들었으니 **새 저장소**로 올립니다. (프로젝트 폴더 하나 = 저장소 하나)

1. `figma-day25` 폴더의 터미널에서 저장소를 만들고 첫 커밋을 합니다. (Vite가 만든 `.gitignore` 에 `node_modules` 가 이미 들어 있어서 함께 올라가지 않아요.)

```bash
git init
git add .
git commit -m "feat: 디자인 토큰 파일과 Auto Layout 카드 구현"
```

2. GitHub에서 **New repository** 로 `figma-day25` 저장소를 만듭니다. 이때 **Add a README file 은 끄고** 만드세요(빈 저장소여야 충돌 없이 올라가요).
3. 만든 저장소 주소를 복사해 연결하고 올립니다. `<내아이디>` 는 내 GitHub 아이디로 바꿔요.

```bash
git branch -M main
git remote add origin https://github.com/<내아이디>/figma-day25.git
git push -u origin main
```

- `git branch -M main` 은 기본 가지 이름을 `main` 으로 맞추는 줄이에요. 이미 `main` 이면 쳐도 아무 일도 안 일어나요.
- 이후 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "feat: …"` → `git push` 만 하면 돼요. 메시지 앞에는 `feat:`(기능), `fix:`(버그 수정), `style:`(모양), `docs:`(문서) 중 하나를 붙여요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘은 카드 **한 장**을 옮겼어요. 그런데 버튼이 화면마다 primary/secondary, 큰 것/작은 것, 누를 수 없는 것으로 달라진다면요?
다음 시간에는 F04에서 만든 `Button` 세트와 `ProductCard` 의 **Variants·Component properties** 를 React의 **컴포넌트·props** 로 옮기고, F06의 `list-mobile`·`list-desktop` **두 프레임**을 반응형 코드 **하나**로 만듭니다. 오늘 만든 `tokens.css` 와 `my-shop-design` 파일을 그대로 씁니다.
