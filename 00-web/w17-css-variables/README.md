# W17. CSS 변수와 코드 정리

> 📅 과정 33~34일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 114분 · 훈련생 실습 총 286분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma를 써 봤다면, 색을 **Variables** 로 등록해 두면 값 하나만 고쳐도 파일 전체가 바뀌는 걸 알 거예요(F 단원에서 다시 만나요). CSS에도 똑같은 기능, **CSS 변수**가 있어요.
> 오늘은 MY SHOP의 색·간격·모서리·글자 값에 **Figma와 같은 이름**을 붙이고, CSS 파일을 깔끔하게 나눠서 CSS 단원을 마무리해요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `:root` 에 CSS 변수를 만들고 `var()` 로 꺼내 쓰며, 대체값이 언제 쓰이는지 설명할 수 있다.
- [ ] Figma Variables와 **같은 이름**의 디자인 토큰 파일(`tokens.css`)을 만들고, MY SHOP의 값을 토큰으로 바꿀 수 있다.
- [ ] CSS를 토큰 → 기본 → 컴포넌트 → 유틸리티 파일로 나누고, DevTools로 글자 대비를 점검해 고칠 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| CSS 변수 (CSS custom property, 커스텀 프로퍼티) | `--color-primary: #2563eb;` 처럼 **`--` 로 시작하는 이름**에 값을 담아 두는 것 |
| `var()` (바) | CSS 변수를 꺼내 쓰는 함수. `color: var(--color-text);` |
| 대체값 (fallback, 폴백) | `var(--이름, 대체값)` 의 쉼표 뒤 값. 그 변수가 **없을 때** 대신 쓰여요 |
| `:root` (루트) | 문서 맨 위(`<html>`)를 뜻하는 선택자. 여기 만든 변수는 **페이지 어디서나** 쓸 수 있어요 |
| 디자인 토큰 (Design token) | 디자인 결정(색·간격·모서리·글자)에 **이름을 붙여 둔 값**. Figma Variables = CSS 변수 |
| 컴포넌트 (Component) | 화면의 재사용 조각. 머리글, 상품 카드, 버튼 등. Figma 컴포넌트와 같은 생각 |
| 유틸리티 클래스 (Utility class) | 한 가지 일만 하는 작은 class. 어디에나 붙여 써요. 예: `.visually-hidden` |
| 대비 (Contrast, 콘트라스트) | 글자 색과 배경 색의 밝기 차이. `4.5:1` 처럼 비율로 재요 |
| WCAG (더블유캐그) | 웹 접근성 국제 기준. 글자 대비 4.5:1 이상 같은 규칙이 있어요 |
| 화면 낭독기 (Screen reader) | 화면 글자를 소리로 읽어 주는 프로그램. 눈이 불편한 사람이 써요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 8분 (합계 11분)

⏱ 바로 아래 본문 — 강사 설명 3분 · 훈련생 실습 5분

0. 강의 자료 폴더에서 `00-web/w17-css-variables/` 를 찾아 두세요. `start/`(시작 파일), `examples/`(완성본), `exercises/`(실습)를 씁니다.
1. 바탕화면(또는 수업 폴더)에 `web-w17` 폴더를 새로 만듭니다.
2. 강의 자료 `w17-css-variables/start/` 폴더 **안의 것 전부**(`index.html`, `style.css`, `images` 폴더)를 복사해 `web-w17` 폴더에 붙여 넣습니다.
3. VS Code 메뉴 **File → Open Folder…** 로 `web-w17` 폴더를 엽니다.
4. `index.html` 위에서 마우스 오른쪽 버튼 → **Open with Live Server**.

```
web-w17/
├─ index.html
├─ style.css    ← W16까지의 CSS 를 한 파일에 모았어요. 오늘 고치고, 나중에 나눠요
└─ images/
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

W16에서 만든 MY SHOP이 그대로 보여요(hover·포커스·NEW 배지 움직임까지). 이번엔 `base.css` 없이 `style.css` **한 파일**에 모두 들어 있어요. `style.css` 를 열어 `#2563eb`, `#fff` 같은 값이 **몇 번이나** 나오는지 훑어보세요. 오늘 이 값들에 이름을 붙여요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. CSS 변수 — 값에 이름표 붙이기

> ⏱ [첫날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 23분 (합계 35분)

### 개념 이해

⏱ 강사 설명 6분

JS Day 01을 미리 맛보면, 변수는 **"값에 이름표를 붙인 상자"** 예요. CSS 변수도 같아요.

```css
:root {
  --color-primary: #2563eb;        /* 만들기:  --이름: 값;  */
}

.badge {
  background: var(--color-primary); /* 꺼내 쓰기: var(--이름) */
}
```

Figma로 치면 이래요.

| Figma | CSS |
|---|---|
| Variables 창에서 변수 만들기 `color/primary = #2563EB` | `:root { --color-primary: #2563eb; }` |
| 레이어 Fill에 변수 연결 | `background: var(--color-primary);` |
| 변수 값을 바꾸면 연결된 레이어가 전부 바뀜 | `--color-primary` 값만 바꾸면 쓰인 곳이 전부 바뀜 |

### ✍️ 따라 치기 — Step 1. 첫 CSS 변수 만들기

⏱ 훈련생 실습 11분

**① 새 파일 만들기** — VS Code 탐색기에서 **새 파일** 아이콘을 눌러 `tokens.css` 를 만들고, 아래를 칩니다.

```css
:root {
  --color-primary: #2563eb;
}
```

**② `index.html` 에 연결** — `<link rel="stylesheet" href="style.css">` 줄 **바로 위에** 한 줄을 넣어요. 토큰은 다른 CSS보다 **먼저** 불러와요.

```html
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="style.css">
```

**③ 꺼내 쓰기** — `style.css` 에서 `.badge { … }` 규칙을 찾아 `background: #2563eb;` 줄을 아래처럼 바꿔요.

```css
  background: var(--color-primary);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

겉보기엔 **그대로**예요. NEW 배지가 여전히 파란색이죠? 이번엔 값을 직접 쓰지 않고 **이름으로** 불러온 거예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `:root { … }` | 페이지 전체에서 쓸 변수를 두는 곳 |
| `--color-primary` | 변수 이름. **반드시 `--` 두 개로 시작**해요. 대소문자도 구분해요 |
| `: #2563eb;` | 담을 값 |
| `var(--color-primary)` | "`--color-primary` 상자의 값을 꺼내 줘" |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

`tokens.css` 의 `#2563eb` 를 `#7c3aed`(보라)로 바꾸고 저장해 보세요. NEW 배지가 보라색이 돼요. 확인했으면 `#2563eb` 로 돌려 두세요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

`style.css` 의 `.badge` 에서 `var(--color-primary)` 를 `var(--color-primry)` 로 **철자를 틀리게** 바꾸고 저장해 보세요.

- NEW 배지의 파란 배경이 **사라지고** 흰 글자만 남아 거의 안 보여요. 오류 메시지는 없어요.
- `F12` → **Elements** 에서 `<span class="badge">` 를 누르고 **Computed** 탭의 `background-color` 를 보세요. `rgba(0, 0, 0, 0)`(투명)이에요. 없는 변수를 부르면 그 속성은 **값을 안 쓴 것처럼**(투명·기본값) 돼요.
- 철자를 `primary` 로 고쳐 두세요.

---

## 2. 디자인 토큰 — Figma와 같은 이름 쓰기

> ⏱ [첫날 2교시] 강사 설명 총 16분 · 훈련생 실습 총 16분 (합계 32분)

### 개념 이해

⏱ 강사 설명 16분

오늘 정하는 토큰은 나중에 F05(Figma Variables) 시간에 Figma에서도 **같은 이름·같은 값**으로 만들어요. 그러면 디자이너가 "`color/text-muted` 쓰세요" 라고 하면 개발자는 바로 `var(--color-text-muted)` 라고 쓸 수 있어요. 이 이름 규칙은 나중에 137~138일차(Figma→코드 단원)에서 Tailwind로 옮길 때도 **그대로** 써요.

**이름 바꾸는 규칙**: Figma의 `/` 를 `-` 로 바꾸고 앞에 `--` 를 붙여요. 단, `space/` 는 `--spacing-`, 텍스트 스타일은 `--text-` 로 시작해요(Tailwind 이름 규칙에 맞춘 거예요).

**디자인 토큰 표**

| 종류 | Figma 이름 | CSS 변수 | 값 |
|---|---|---|---|
| 색 | `color/primary` | `--color-primary` | `#2563eb` |
| 색 | `color/primary-subtle` | `--color-primary-subtle` | `#eff6ff` |
| 색 | `color/on-primary` | `--color-on-primary` | `#fff` |
| 색 | `color/text` | `--color-text` | `#111827` |
| 색 | `color/text-muted` | `--color-text-muted` | `#6b7280` |
| 색 | `color/surface` | `--color-surface` | `#fff` |
| 색 | `color/background` | `--color-background` | `#f3f4f6` |
| 색 | `color/border` | `--color-border` | `#e5e7eb` |
| 간격 | `space/xs` · `sm` · `md` · `lg` | `--spacing-xs` · `-sm` · `-md` · `-lg` | `4px` · `8px` · `16px` · `24px` |
| 모서리 | `radius/md` · `lg` · `full` | `--radius-md` · `-lg` · `-full` | `8px` · `16px` · `9999px` |
| 글자 | Text style `Title` | `--text-title` / `--text-title--line-height` | `1.25rem`(20px) / `1.75rem`(28px) |
| 글자 | `Body` · `Label` | `--text-body` · `--text-label` (+ `--line-height`) | `0.875rem`(14px) / `1.25rem`(20px) |
| 글자 | `Caption` | `--text-caption` (+ `--line-height`) | `0.75rem`(12px) / `1rem`(16px) |
| 글꼴 | (글꼴 이름) | `--font-sans` | `'Noto Sans KR', 'Malgun Gothic', sans-serif` |

> 💡 `#fff` 는 `#ffffff` 를 줄여 쓴 것과 같은 흰색이에요(W07). `on-primary`(파란 배경 **위** 글자)와 `surface`(카드 **바탕**)는 지금은 둘 다 흰색이지만 **쓰임이 달라서** 이름을 따로 둬요. 다크 모드에서는 둘이 서로 달라져요(도전 과제).

### ✍️ 따라 치기 — Step 2. 색 토큰 채우기

⏱ 훈련생 실습 13분

`tokens.css` 의 `:root { … }` 안, `--color-primary` 줄 **아래에** 일곱 줄을 이어서 칩니다.

```css
:root {
  --color-primary: #2563eb;
  --color-primary-subtle: #eff6ff;
  --color-on-primary: #fff;
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-surface: #fff;
  --color-background: #f3f4f6;
  --color-border: #e5e7eb;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면은 그대로예요. 아직 만들기만 하고 쓰지 않았으니까요. `F12` → **Elements** 에서 `<html>` 을 누르면 **Styles** 에 `:root` 와 변수 8개가 보여요.

---

## 3. 값을 이름으로 바꾸기 — VS Code 바꾸기 기능

> ⏱ [첫날 2~3교시] 훈련생 실습 16분

### ✍️ 따라 치기 — Step 3. 값을 이름으로 바꾸기

⏱ 훈련생 실습 10분

`style.css` 에 흩어진 색 값을 하나씩 찾아 고치면 오래 걸려요. VS Code의 **바꾸기(Replace)** 를 써요.

1. `style.css` 를 열고 `Ctrl + H` (Mac은 `Cmd + Option + F`)를 누르면 오른쪽 위에 찾기·바꾸기 칸이 열려요.
2. 위 칸(찾기)에 아래 표의 **찾을 값**, 아래 칸(바꾸기)에 **바꿀 값**을 넣고, 오른쪽의 **Replace All**(모두 바꾸기) 버튼을 눌러요. 표의 **순서대로** 7번 해요.

| 순서 | 찾을 값 | 바꿀 값 | 바뀌는 곳 수 |
|---|---|---|---|
| 1 | `#2563eb` | `var(--color-primary)` | 2 (hover 테두리, 포커스 바깥선) |
| 2 | `#111827` | `var(--color-text)` | 3 |
| 3 | `#6b7280` | `var(--color-text-muted)` | 3 |
| 4 | `#f3f4f6` | `var(--color-background)` | 1 |
| 5 | `#e5e7eb` | `var(--color-border)` | 4 |
| 6 | `#d1d5db` | `var(--color-border)` | 2 |
| 7 | `#fff` | `var(--color-surface)` | 8 |

> ⚠️ 바꾸기는 **`style.css` 에서만** 하세요. `tokens.css` 에서 하면 `--color-primary: var(--color-primary);` 처럼 **자기가 자기를 부르는** 고장 난 변수가 돼요.
> 💡 6번 `#d1d5db` 는 토큰 표에 **없는 색**이에요. 이럴 땐 가장 가까운 토큰(`border`)으로 맞추고, 실무에서는 **디자이너에게 확인**해요. "토큰에 없는 값" = 시안과 코드가 어긋난 곳이니까요.

3. 마지막으로 **손으로 두 군데** 고쳐요. 바꾸기는 값만 보고 바꿔서, 쓰임에 맞는 이름을 못 고르거든요.

`.product-image { … }` 의 `background` 줄 — 사진 자리 색은 테두리가 아니라 **배경** 토큰이에요.

```css
  background: var(--color-background);
```

`.badge { … }` 의 `color` 줄 — 파란 배경 **위의** 글자니까 `on-primary` 예요.

```css
  color: var(--color-on-primary);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면이 **거의 그대로**예요. 바뀐 건 두 가지뿐이에요. 분류 버튼·검색창 테두리가 조금 더 연해졌고(`#d1d5db` → `#e5e7eb`), 상품 사진 뒤 회색이 조금 더 연해졌어요(사진에 가려 잘 안 보여요). 이제 `style.css` 에서 `Ctrl + F` 로 `#` 을 찾아보면 **하트 색 `#ef4444` 하나만** 남아요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

이제 `tokens.css` 의 `--color-text: #111827;` 을 `#7c3aed`(보라)로 바꾸면 화면에서 **어디어디가** 보라색이 될까요? 먼저 적어 본 뒤 바꿔 보세요.
→ 페이지 기본 글자(로고, 상품 이름·가격, 배너 제목 등), 그리고 **선택된 분류 버튼(`전체`)의 배경과 테두리**까지 바뀌어요. 같은 토큰을 쓰는 곳은 **모두** 바뀌어요. 확인했으면 `#111827` 로 돌려 두세요.

---

## 4. 간격·모서리·글자 토큰

> ⏱ [첫날 3교시] 강사 설명 총 11분 · 훈련생 실습 총 35분 (합계 46분)

### ✍️ 따라 치기 — Step 4. 간격·모서리 토큰

⏱ 훈련생 실습 14분

**① `tokens.css`** 의 `:root { … }` 안, 색 토큰 **아래에** 이어서 칩니다. (빈 줄과 주석은 읽기 좋으라고 넣었어요.)

```css
  /* 간격 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
```

이어서 같은 자리에 모서리 토큰도 칩니다.

```css
  /* 모서리 */
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;
```

**② `style.css`** 에서 아래 다섯 규칙의 값을 손으로 바꿔요. (바꾸기 기능을 쓰지 않는 이유: `16px` 는 간격에도, 모서리에도 쓰여서 **뜻이 달라요.**)

| 규칙 | 원래 줄 | 바꾼 줄 |
|---|---|---|
| `.search` | `border-radius: 8px;` | `border-radius: var(--radius-md);` |
| `.filter-btn` | `padding: 8px 16px;` | `padding: var(--spacing-sm) var(--spacing-md);` |
| `.filter-btn` | `border-radius: 9999px;` | `border-radius: var(--radius-full);` |
| `.product-list` | `gap: 24px 16px;` | `gap: var(--spacing-lg) var(--spacing-md);` |
| `.product-card` | `border-radius: 16px;` | `border-radius: var(--radius-lg);` |
| `.badge` | `border-radius: 9999px;` | `border-radius: var(--radius-full);` |

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면은 **그대로**예요. 값은 같고 이름만 붙였으니까요. 나머지 px 값(머리글 padding 등)은 실습 시간에 같은 방법으로 바꿔 보면 좋아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `var(--spacing-sm) var(--spacing-md)` | `padding` 값 두 개(위아래, 좌우)에 토큰을 **하나씩** 넣어요 |
| `--radius-full: 9999px` | "아주 큰 값" = 알약 모양으로 완전히 둥글게. Figma `radius/full` |

### ✍️ 따라 치기 — Step 5. 글자 토큰

⏱ 훈련생 실습 15분

**① `tokens.css`** 의 `:root { … }` 안, 모서리 토큰 **아래에** 이어서 칩니다. 먼저 글꼴과 Title·Body예요.

```css
  /* 글꼴과 글자 크기 / 줄 높이 */
  --font-sans: 'Noto Sans KR', 'Malgun Gothic', sans-serif;
  --text-title: 1.25rem;
  --text-title--line-height: 1.75rem;
  --text-body: 0.875rem;
  --text-body--line-height: 1.25rem;
```

이어서 Label·Caption을 칩니다.

```css
  --text-label: 0.875rem;
  --text-label--line-height: 1.25rem;
  --text-caption: 0.75rem;
  --text-caption--line-height: 1rem;
```

**② `style.css`** 에서 아래를 바꿔요.

| 규칙 | 원래 줄 | 바꾼 줄 |
|---|---|---|
| `body` | `font-family: 'Noto Sans KR', 'Malgun Gothic', sans-serif;` | `font-family: var(--font-sans);` |
| `.filter-btn` | `font-size: 14px;` | `font-size: var(--text-label);` |
| `.result-count` | `font-size: 14px;` | `font-size: var(--text-body);` |
| `.product-category` | `font-size: 12px;` | `font-size: var(--text-caption);` |
| `.product-name` | `font-size: 1rem;` | `font-size: var(--text-title);` 그리고 그 **아래 줄에** `line-height: var(--text-title--line-height);` 추가 |

### 🔍 결과 확인

⏱ 훈련생 실습 3분

상품 이름이 **조금 커져요**(16px → 20px). 디자인 시스템의 Title 스타일(20 / 28)에 맞춘 거예요. 나머지는 그대로예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `--text-title: 1.25rem;` | Figma Title 크기 20px를 rem으로(20 ÷ 16). W15에서 배운 대로 글자는 rem |
| `--text-title--line-height` | Title의 **짝**인 줄 높이. 가운데 하이픈이 **두 개**(`--`)인 건 Tailwind 이름 규칙이에요(137~138일차에서 다시 만나요) |

> 💡 나중에 137~138일차의 `tokens.css` 는 같은 이름에 `20px` 처럼 px 값을 적어요. 값의 **크기는 같아요**(1.25rem = 20px). 오늘은 W15에서 배운 대로 글자 크기를 rem으로 적었어요.

---

## 5. 대체값과 프로젝트 토큰 더하기

> ⏱ [첫날 3~4교시] 강사 설명 총 8분 · 훈련생 실습 총 14분 (합계 22분)

### 개념 이해

⏱ 강사 설명 8분

`var(--이름, 대체값)` 처럼 쉼표 뒤에 값을 쓰면, 그 변수가 **없을 때만** 대체값을 써요.

하트 색 `#ef4444`(빨강)은 위 2절의 기본 토큰 표에 **없어요.** 기본 토큰 15개(색 8 · 간격 4 · 모서리 3)와 글자 토큰은 모든 프로젝트가 같이 쓰는 **핵심 세트**라 그대로 두고, 이 프로젝트에만 필요한 값은 **같은 이름 규칙으로 더해요.** 이걸 "프로젝트 토큰"이라고 불러요.

| 프로젝트에 필요한 값 | Figma에 더할 이름 | CSS 변수 (같은 규칙) |
|---|---|---|
| 좋아요 하트 빨강 `#ef4444` | `color/like` | `--color-like: #ef4444;` |
| 큰 제목 24px | Text style `Heading` | `--text-heading: 1.5rem;` |
| 아주 넓은 간격 48px | `space/xl` | `--spacing-xl: 48px;` |

규칙은 Step 2와 똑같아요: **종류 이름(`color`, `spacing`, `radius`, `text`)으로 시작 → `-` → 역할 이름.** 모양(`--color-red`)이 아니라 **역할**(`--color-like`)로 지어요. 새 토큰을 만들 때는 Figma Variables에도 같은 이름으로 더해 달라고 디자이너와 맞춰요.

> 💡 다음 시간(W18–W20 퍼블리싱 실습)에는 `--color-primary-hover`, `--color-accent`, `--spacing-xl`, `--text-heading` 같은 프로젝트 토큰이 더 나와요. W18–W20 토큰도 모두 오늘과 같은 규칙이에요.

### ✍️ 따라 치기 — Step 6. 대체값 써 보기

⏱ 훈련생 실습 6분

`style.css` 의 `.like-btn { … }` 에서 `color: #ef4444;` 줄을 아래처럼 바꿔요.

```css
  color: var(--color-like, #ef4444);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

하트는 그대로 **빨간색**이에요. `--color-like` 가 아직 `tokens.css` 에 없으니 대체값 `#ef4444` 가 쓰였어요.

### 🔧 바꿔보기 — 프로젝트 토큰 더하기

⏱ 훈련생 실습 5분

1. `tokens.css` 의 `:root` 안 **맨 아래**(글자 토큰 아래)에 빈 줄 하나, 그리고 아래 두 줄을 넣어요.

```css
  /* 프로젝트 토큰 */
  --color-like: #db2777;
```

2. 저장하면 하트가 **분홍**이 돼요. 변수가 생기자 대체값 대신 변수 값을 쓴 거예요.
3. 값을 `#ef4444` 로 고쳐 두세요. 이제 하트 색도 토큰이 됐어요. 이 줄은 **지우지 말고** 남겨 둬요.

| 경우 | `var(--color-like, #ef4444)` 결과 |
|---|---|
| `--color-like` 가 **없음** | `#ef4444` (대체값) |
| `--color-like: #db2777;` 이 **있음** | `#db2777` (변수 값) |

> 💡 하트는 글자가 아니라 **아이콘**이라 대비 기준이 3:1이에요. `#ef4444` 는 흰 바탕과 약 3.8:1이라 통과해요.

---

## 6. 파일 나누기 — 토큰 → 기본 → 컴포넌트 → 유틸리티

> ⏱ [첫날 4교시] 강사 설명 총 8분 · 훈련생 실습 총 16분 (합계 24분)

### 개념 이해

⏱ 강사 설명 8분

CSS가 길어지면 한 파일에서 찾기 어려워요. Figma에서 **페이지**를 나누듯(Foundations / Components / Screens) CSS도 **역할별로** 나눠요. 그리고 **불러오는 순서**를 지켜요. 뒤에 불러온 것이 앞의 것을 덮어쓸 수 있으니까, **넓고 기본적인 것 → 좁고 구체적인 것** 순서예요.

| 순서 | 파일 | 들어가는 것 | Figma로 치면 |
|---|---|---|---|
| 1 | `tokens.css` | 디자인 토큰(`:root` 변수) | Variables |
| 2 | `base.css` | 리셋(`*`, `img`) + 기본(`body` 같은 태그 선택자) | 프레임 기본 설정 |
| 3 | `components.css` | 화면 조각별 class(`.header`, `.product-card` …), 상태, 반응형 | 컴포넌트 |
| 4 | `utilities.css` | 한 가지 일만 하는 작은 class | (자주 쓰는 작은 도구) |

> 💡 리셋(reset)은 "브라우저마다 다른 기본값을 정리하는 규칙"이에요. `* { box-sizing: border-box; }`, `img { max-width: 100%; … }` 같은 것이요.

### ✍️ 따라 치기 — Step 7. 파일 나누기

⏱ 훈련생 실습 10분

이번 Step은 코드를 새로 치지 않고 **잘라서 옮겨요.** `style.css` 에는 `/* ========== 리셋 … ========== */` 같은 큰 구역 주석이 있어요.

1. 새 파일 `base.css` 를 만들어요. `style.css` 에서 **`/* ========== 리셋` 주석부터 `body { … }` 규칙 끝까지** 선택해 잘라내고(`Ctrl + X`), `base.css` 에 붙여 넣어요(`Ctrl + V`).
2. 새 파일 `components.css` 를 만들어요. `style.css` 에 남은 **`/* ========== 컴포넌트` 주석부터 파일 끝까지** 잘라내 `components.css` 에 붙여 넣어요.
3. 새 파일 `utilities.css` 를 만들어요. 지금은 비워 두고, Step 8에서 채워요.
4. `style.css` 는 맨 위 안내 주석만 남았을 거예요. 파일을 지워요(탐색기에서 마우스 오른쪽 → **Delete**).
5. `index.html` 의 `<link>` 줄을 아래처럼 바꿔요. `style.css` 줄은 지우고, 네 줄을 이 **순서대로** 둬요.

```html
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="base.css">
  <link rel="stylesheet" href="components.css">
  <link rel="stylesheet" href="utilities.css">
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면이 Step 6 때와 **똑같아요.** 코드를 옮기기만 했으니까요. 화면이 깨졌다면 `index.html` 의 파일 이름 철자와 순서, 잘라낼 때 `}` 를 빠뜨리지 않았는지 확인하세요.

```
web-w17/
├─ index.html
├─ tokens.css       ← 1. 토큰
├─ base.css         ← 2. 리셋 + 기본
├─ components.css   ← 3. 컴포넌트
├─ utilities.css    ← 4. 유틸리티
└─ images/
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`index.html` 에서 `tokens.css` 줄을 **맨 아래**(utilities 다음)로 옮기면 화면이 깨질까요? 먼저 적어 본 뒤 해 보세요.
→ **안 깨져요.** CSS 변수는 파일 순서와 상관없이, 페이지에 **어딘가 정의되어 있으면** 쓰여요. 그래도 사람이 읽기 쉽게, 그리고 나중에 다크 모드처럼 토큰 값을 다시 정하는 파일과 헷갈리지 않게 **토큰은 맨 앞**에 두는 게 약속이에요. 맨 앞으로 되돌려 두세요.

---

## 7. 이름 짓기 규칙과 유틸리티

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 17분 · 훈련생 실습 총 17분 (합계 34분)

### 개념 이해 — class 이름 짓기

⏱ 강사 설명 6분

MY SHOP의 class 이름에는 규칙이 있었어요.

| 규칙 | 예 | 뜻 |
|---|---|---|
| 소문자 + 하이픈(케밥 표기) | `product-card`, `filter-btn` | 띄어쓰기 대신 `-` |
| 조각 이름 + 부분 이름 | `product-card` 안의 `product-image`, `product-name` | 어느 조각의 부분인지 이름으로 알 수 있게 |
| 상태는 `is-` | `is-active` | "지금 선택됨" 처럼 바뀌는 상태. JS가 붙였다 뗐다 해요(JS 단원) |
| 모양이 아니라 **역할**로 | `like-btn` (O) / `red-btn` (X) | 색이 바뀌어도 이름은 그대로 맞게 |

### 개념 이해 — 주석 규칙

⏱ 강사 설명 3분

- 파일 맨 위: 이 파일이 **무엇을 담는지** 한 줄.
- 큰 구역: `/* ========== 컴포넌트 ========== */` 처럼 눈에 띄게.
- 왜 그렇게 했는지 **이유**가 필요한 줄에만 짧게. "색을 파랗게" 같은 뻔한 주석은 안 써요.

### ✍️ 따라 치기 — Step 8. 숨김 라벨 유틸리티

⏱ 훈련생 실습 14분

W05(폼)에서 입력칸에는 `<label>` 을 붙인다고 배웠죠? 그런데 MY SHOP 검색창은 디자인상 라벨 글자가 **안 보여요**. 이럴 때 라벨을 **화면에서만 숨기고** 화면 낭독기는 읽게 하는 유틸리티를 써요.

**① `utilities.css`** 에 칩니다.

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

**② `index.html`** 에서 검색창 `<input …>` 줄을 아래 두 줄로 바꿔요. `aria-label` 은 지우고, `id="search"` 를 붙이고, 그 **위에** `<label>` 을 넣어요.

```html
    <label class="visually-hidden" for="search">상품 이름 검색</label>
    <input id="search" class="search" type="text" placeholder="상품 이름 검색">
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면은 **그대로**예요. 라벨이 숨어 있으니까요. `F12` → **Elements** 에서 `<label class="visually-hidden">` 을 찾아보면 있어요. 마우스를 올리면 화면에 아주 작은 1px 상자로 표시돼요. 이제 검색창에는 진짜 라벨이 연결되어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `position: absolute;` | 자리를 차지하지 않게 흐름에서 빼요 (W12) |
| `width: 1px; height: 1px; overflow: hidden;` | 1px 상자에 넣고 넘치는 글자는 숨겨요 |
| `clip-path: inset(50%);` | 그 1px도 안쪽으로 잘라 **안 보이게** 해요 |
| `white-space: nowrap;` | 글자가 줄 바꿈되며 세로로 쌓이지 않게 |
| `for="search"` + `id="search"` | 라벨과 입력칸을 **짝지어요**(W05). 라벨을 누르면 입력칸에 커서가 가요 |

> ⚠️ `display: none;` 으로 숨기면 화면 낭독기도 **못 읽어요.** "눈에는 안 보이지만 읽혀야 하는" 글자에는 `.visually-hidden` 을 써요. 이 코드는 웹 접근성 커뮤니티(The A11Y Project)에서 널리 쓰는 모양에서, 이제 쓰지 않는 옛 속성 `clip` 만 뺐어요.

---

## 8. 접근성 점검 — 대비와 포커스

> ⏱ [둘째 날 1교시] 강사 설명 총 8분 · 훈련생 실습 총 12분 (합계 20분)

### 개념 이해

⏱ 강사 설명 8분

CSS 단원을 끝내기 전에, 지금까지 만든 화면을 **모두가 쓸 수 있는지** 점검해요.

| 점검 | 기준 (WCAG 2.2) | 어떻게 재나 |
|---|---|---|
| 글자 대비 | 보통 글자 **4.5:1 이상**, 큰 글자(약 24px 이상, 굵으면 약 18.5px 이상) **3:1 이상** | DevTools 대비 표시 |
| 입력칸 테두리, 포커스 표시 | 주변과 **3:1 이상** | 색 두 개의 대비 (버튼처럼 글자로 알아볼 수 있는 것은 테두리가 연해도 괜찮아요) |
| 키보드 | Tab으로 모든 버튼·입력칸에 가고, **어디 있는지 보여야** 함 | Tab 눌러 보기 (W16) |
| 움직임 | 움직임 줄이기 설정 존중 | Rendering 탭 (W16) |

**DevTools로 대비 재는 법**
1. `F12` → 왼쪽 위 **Inspect**(화살표 아이콘)를 누르고, 재고 싶은 글자 위에 마우스를 올려요. 뜨는 작은 창에 **Contrast** 값이 보이고, 기준에 모자라면 **경고 표시**가 붙어요.
2. 더 자세히: **Elements** 에서 그 요소를 고르고, **Styles** 의 `color` 값 앞 **작은 색 네모**를 누르면 색 고르기 창(Color Picker)이 열려요. **Contrast ratio** 를 펼치면 AA·AAA 기준을 통과했는지 ✓ 로 보여 줘요.

### ✍️ 따라 치기 — Step 9. 대비 고치기

⏱ 훈련생 실습 8분

먼저 재 봐요. Inspect로 `8개 상품` 글자 위에 마우스를 올려 보세요. 대비가 약 **4.39** 로, 기준 4.5에 **조금 모자라요.** 회색 글자(`text-muted`)가 흰 카드 위(4.83)에서는 통과했지만, 더 어두운 **회색 페이지 배경 위**에서는 모자란 거예요.

**①** `components.css` 의 `.result-count { … }` 에서 `color` 줄을 바꿔요.

```css
  color: var(--color-text);
```

**②** 검색창 테두리도 점검해요. `--color-border`(`#e5e7eb`)는 흰 바탕과 대비가 약 1.24라서, 입력칸이 **어디까지인지 잘 안 보여요**(기준 3:1). `components.css` 의 `.search { … }` 에서 `border` 줄을 바꿔요.

```css
  border: 1px solid var(--color-text-muted);
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

- `8개 상품` 이 진한 글자가 되고, Inspect 창의 경고 표시가 사라져요(대비 약 16:1).
- 검색창 테두리가 또렷한 회색이 돼요(흰 바탕과 약 4.8:1).
- 마지막으로 **Tab** 을 눌러 검색창 → 분류 버튼 → 하트 버튼 순서로 파란 포커스 바깥선이 잘 보이는지 확인해요. 파란색(`#2563eb`)은 흰 바탕과 약 5.2:1이라 3:1 기준을 넘어요.

> 💡 디자인 토큰을 쓰면 접근성도 **토큰 단위로** 관리할 수 있어요. "흰 바탕 위 연한 글자는 `text-muted` 까지만, 회색 바탕 위에는 `text`" 처럼 짝 규칙을 정해 두면, 화면마다 대비를 다시 잴 일이 줄어요. Figma에서 색을 고를 때도 같은 짝을 쓰세요.

---

## 9. CSS 단원 정리 (W06–W17)

> ⏱ [둘째 날 1~2교시] 강사 설명 12분

| 회차 | 핵심 | 한 줄 기억 |
|---|---|---|
| W06 | 연결·선택자·우선순위 | 같은 우선순위면 **나중에 쓴 것**이 이긴다 |
| W07 | 단위·색·글자 | 글자 크기는 rem, 색은 `#rrggbb` |
| W08 | 박스 모델 | 안쪽부터 content → padding → border → margin, `box-sizing: border-box` |
| W09 | 배경·display·overflow | block은 줄 하나 차지, inline은 글자처럼 |
| W10 | Flexbox ① | 한 줄 배치: 방향·`gap`·`justify-content`·`align-items` |
| W11 | Flexbox ② | 늘이기·줄이기·`flex-wrap` |
| W12 | position | `relative` 부모 + `absolute` 자식으로 겹치기 |
| W13 | Grid | 바둑판: `repeat(auto-fill, minmax(200px, 1fr))`, `grid-template-areas` |
| W14 | 반응형 ① | viewport 메타, 모바일 우선 `@media (width >= 640px)`, 640·768·1024 |
| W15 | 반응형 ② | `max-width: 100%`, `aspect-ratio` + `object-fit: cover`, `clamp()`, `<picture>` |
| W16 | 움직임 | `transition` 은 기본 규칙에, `:focus-visible`, `@keyframes`, `prefers-reduced-motion` |
| W17 | 변수·정리 | Figma와 같은 이름의 토큰, 토큰 → 기본 → 컴포넌트 → 유틸리티, 대비 4.5:1 |

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 124분

### 기본 과제 — 토큰으로 바꾸는 상품 카드

⏱ 훈련생 실습 78분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고, `index.html` 을 Live Server로 엽니다. **TODO 6개**를 순서대로 채우세요. TODO 1~2는 `tokens.css`, TODO 3~6은 `style.css` 에 있어요.

1. (`tokens.css`) `:root` 에 색 토큰 8개
2. (`tokens.css`) 간격 4개, 모서리 3개
3. `.card` 의 다섯 값을 토큰으로
4. `.tag` 의 네 값을 토큰으로
5. `.card-btn` 의 네 값과 포커스 바깥선 색을 토큰으로
6. 잘 안 읽히는 설명 글자(`.card-desc`)의 대비를 재고, 알맞은 색 토큰으로 바꾸기

### 도전 과제 — 토큰 값만 바꿔서 다크 모드

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 을 Live Server로 열고, `challenge.css` 에 직접 설계해 보세요. (힌트만 있어요! 기본 과제를 먼저 끝내 두세요.)
- 기기가 다크 모드면 어두운 화면으로. `style.css` 는 **고치지 않고** 토큰 **값만** 다시 정해요.
- `@media (prefers-color-scheme: dark)` 안에 `:root { … }` 를 다시 써요.
- 확인은 W16에서 쓴 **Rendering** 탭의 **Emulate CSS media feature prefers-color-scheme** 으로 해요.
- 토큰으로 안 바꾼 곳은 어둡게 안 바뀌어요. 어디인지 찾아서 고쳐 보세요.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 토큰 규칙 문서를 AI 맥락 파일로 만들기

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

> 💡 **맥락 파일(지식)이란?** 프로젝트에 올린 파일은 AI가 답할 때 **먼저 참고하는 자료**예요. 규칙을 파일로 두면 대화가 바뀌어도 같은 규칙을 지켜요. 이 습관이 React 단원의 `CLAUDE.md`(저장소에 두는 규칙 파일)로 이어져요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude 프로젝트 · ChatGPT 프로젝트 · Gemini Gem | 문서 보조 | **맥락 파일(지식)** 을 만들어 AI가 매번 같은 규칙을 쓰게 하기 |

1. **맥락 주기**: 오늘 만든 토큰 표(이름·값)를 `tokens-rule.md` 로 정리해 프로젝트 지식(파일)에 올려요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
지식 파일의 토큰 규칙만 써서, 버튼 hover 상태 CSS를 만들어 줘. 규칙에 없는 값은 쓰지 말고 "규칙 없음"이라고 말해.
```

3. **검증**: AI 코드에 **규칙에 없는 값**(새 색·px)이 섞였는지 찾아요. 섞였다면 지침을 더 분명히 고쳐요. 이 파일은 React 단원의 CLAUDE.md 로 이어져요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| 변수를 쓴 곳만 색이 사라짐(투명·검정) | 변수 이름 철자가 다름(`--color-primry`), 또는 대소문자가 다름 | `tokens.css` 의 이름과 글자까지 똑같이. Computed 탭에서 값 확인 |
| 변수가 전부 안 먹음 | `index.html` 에 `tokens.css` 를 연결 안 함, 또는 파일 이름 철자 | `<link rel="stylesheet" href="tokens.css">` |
| `var(color-primary)` 가 안 먹음 | `--` 를 빠뜨림 | `var(--color-primary)` |
| `--color-primary #2563eb;` 가 안 먹음 | 콜론 `:` 을 빠뜨림 | `--color-primary: #2563eb;` |
| `tokens.css` 에서 바꾸기를 했더니 전부 깨짐 | `--color-primary: var(--color-primary);` 처럼 자기 자신을 부름 | 바꾸기는 `style.css` 에서만. `tokens.css` 값은 진짜 색 값으로 되돌리기 |
| 파일을 나눈 뒤 일부 모양이 안 먹음 | 잘라낼 때 `}` 를 빠뜨렸거나, `<link>` 순서가 바뀜 | 각 파일의 `{ }` 짝 확인, 순서는 토큰 → 기본 → 컴포넌트 → 유틸리티 |
| 숨김 라벨이 화면에 보임 | `utilities.css` 를 연결 안 함, 또는 class 철자 | `<link>` 확인, `visually-hidden` 철자 |
| 라벨을 눌러도 검색창에 커서가 안 감 | `for` 와 `id` 값이 다름 | `for="search"` 와 `id="search"` 똑같이 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `:root` 에 `--이름: 값;` 으로 변수를 만들고 `var(--이름)` 으로 쓸 수 있다
- [ ] `var(--이름, 대체값)` 에서 대체값이 언제 쓰이는지 말하고, 프로젝트 토큰(`--color-like`)을 같은 이름 규칙으로 더할 수 있다
- [ ] Figma `color/primary`, `space/md`, `radius/lg` 를 CSS 변수 이름으로 바꿀 수 있다
- [ ] CSS 파일을 토큰 → 기본 → 컴포넌트 → 유틸리티 순서로 나누고 연결할 수 있다
- [ ] `.visually-hidden` 과 `display: none` 의 차이를 설명할 수 있다
- [ ] DevTools로 글자 대비를 재고, 4.5:1 미만이면 토큰을 바꿔 고칠 수 있다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

CSS 단원이 끝났어요! 다음 세 번(W18–W20)은 **퍼블리싱 실습**이에요. 반응형 페이지 하나를 **빈 폴더에서부터 끝까지** 직접 만들어요. 오늘 만든 `tokens.css` 와 파일 나누기 방법, W13–W16의 grid·반응형·움직임을 모두 꺼내 쓰게 될 거예요. 만든 페이지에는 나중에 JS 단원에서 메뉴·슬라이드·모달 동작을 붙여요.
