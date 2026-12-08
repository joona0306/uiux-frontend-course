# Day 26. Figma → 코드 ② 컴포넌트·Variants → React props, 반응형 화면

> 📅 과정 139~140일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 99분 · 훈련생 실습 총 301분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma의 **컴포넌트 세트**(Variants)와 React의 **컴포넌트 + props** 는 쌍둥이예요.
> 오늘은 F04에서 만든 `Button` 세트와 `ProductCard` 를 `my-shop-design` 파일에서 다시 열어 **같은 속성 이름**을 React props로 옮기고, F06의 `list-mobile`·`list-desktop` 두 프레임을 반응형 코드 하나로 만듭니다.
> Figma에서는 새로 만들기보다 **확인하고, 필요하면 보강**해요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

> 📘 Day 11부터 React는 **TypeScript**(`.tsx`)로 써요. 처음 보는 타입 표기는 [실무 TypeScript 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.
> 🤖 오늘 만드는 `Button` 은 Figma Make·AI가 만들어 주는 React 컴포넌트와 같은 모양의 TypeScript예요. 오늘 끝에는 그 모양을 읽을 수 있어요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] Figma 컴포넌트의 Variant·Text 속성을 React props(`variant`, `size`, `disabled`, `children`)로 옮길 수 있다.
- [ ] props 값에 따라 Tailwind 클래스를 고르는 객체(`variantClasses`)를 만들 수 있다.
- [ ] Figma Variant 값 목록을 유니언 타입(`'primary' | 'secondary'`)으로, `<button>` 이 원래 받는 속성을 `interface ButtonProps extends ComponentProps<'button'>` 으로 옮길 수 있다.
- [ ] F06의 `list-mobile`·`list-desktop` 프레임 차이를 `sm:`, `md:`, `lg:` 반응형 클래스로 옮길 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| Main component (메인 컴포넌트) | Figma에서 원본이 되는 컴포넌트. 고치면 모든 인스턴스가 바뀐다 |
| Instance (인스턴스) | 메인 컴포넌트를 복사해 쓰는 것. React에서 `<Button />` 을 쓰는 것과 같다 |
| Component set (컴포넌트 세트) | 여러 Variant를 하나로 묶은 보라색 점선 상자 |
| Variant (배리언트) | 한 컴포넌트의 여러 모양. 예: primary / secondary |
| Component property (컴포넌트 속성) | 인스턴스에서 바꿀 수 있게 열어 둔 값. 공식 도움말 기준 Variant·Text·Boolean·Instance swap·Slot 다섯 종류가 있고, 오늘은 주요 4종(Slot 빼고)을 다룬다 |
| 유니언 타입 (union) | 값이 될 수 있는 것을 `\|` 로 나열한 타입. `'primary' \| 'secondary'` — Figma Variant 값 목록과 같다 |
| `interface` (인터페이스) | 객체의 모양을 적는 또 다른 방법. `type` 과 거의 같고, `extends` 로 다른 타입을 이어받을 수 있다 |
| `ComponentProps<'button'>` | `<button>` 태그가 원래 받는 속성(`disabled`, `onClick`, `children` …)을 모은 React 타입 |
| props (프롭스) | React 컴포넌트에 넘기는 값 (Day 12). Figma 컴포넌트 속성의 코드 버전 |
| 기본값 (default value) | 값을 안 넘겼을 때 쓰는 값. `variant = 'primary'` |
| `children` (칠드런) | 컴포넌트 태그 **사이에** 쓴 내용. `<Button>담기</Button>` 의 `담기` |
| `disabled` (디스에이블드) | "누를 수 없음" 상태. HTML 버튼의 속성이기도 하다 |
| 반응형 (Responsive) | 화면 너비에 따라 배치가 바뀌는 것 |
| 브레이크포인트 (Breakpoint) | 배치가 바뀌는 너비 기준. Tailwind 기본 `sm` 640px, `md` 768px, `lg` 1024px |
| CSS Grid (그리드) | 화면을 **열(column)과 행(row)의 칸**으로 나눠 아이템을 채우는 배치. Figma 프레임의 Layout grid(Columns)처럼 칸을 먼저 정하고 그 안에 놓는다 |
| Dev resource (데브 리소스) | Dev Mode에서 레이어·컴포넌트에 붙여 두는 **외부 링크**(GitHub 코드, 문서 등). Education·Professional 이상 플랜 기능 |
| Code Connect (코드 커넥트) | Figma 컴포넌트를 실제 코드와 연결해, Dev Mode에서 그 프로젝트의 사용 코드가 보이게 하는 Figma 기능. 오늘은 소개만 |
| 모바일 먼저 (Mobile-first) | 접두사 없는 클래스 = 모든 화면(모바일부터), `md:` 같은 접두사 = 그 너비 **이상**에서만 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 16분 · 훈련생 실습 총 9분 (합계 25분)

### A. 오늘의 대응표 — 이것만 기억해도 반은 끝

⏱ 강사 설명 8분

| Figma | React |
|---|---|
| Main component `Button` | `function Button() { … }` (컴포넌트 정의) |
| Instance (Assets에서 끌어다 놓기) | `<Button>…</Button>` (컴포넌트 사용) |
| Variant 속성 `variant` = primary / secondary | prop `variant="primary"` / `"secondary"` |
| Variant 속성 `size` = md / sm | prop `size="md"` / `"sm"` |
| Variant 속성 `disabled` = false / true | prop `disabled` (참/거짓) → HTML `disabled` 속성 |
| Text 속성 `label` | `children` (태그 사이의 글자) |
| Boolean 속성 `showIcon` (레이어 보이기/숨기기) + Instance swap 속성 `icon` (안에 든 아이콘 바꾸기) | prop **하나** `icon` — 넘기면 그리고, 안 넘기면 안 그림 (`{icon && …}` 조건부 렌더링, Day 14) — 도전 과제. F04 💡 표와 같은 약속 |
| `ProductCard` 의 Text 속성 `category`·`name`·`description`·`price` | 같은 이름의 props `category`·`name`·`description`·`price` (Step 6) |
| 속성의 기본값 | 매개변수 기본값 `variant = 'primary'` |
| 인스턴스 크기 설정 (예: 인스턴스 Width를 Fill container로, F06의 min height 44) | 크기용 prop (예: `fullWidth` → `w-full`) — 실습 과제에서 |
| 메인 컴포넌트를 고치면 인스턴스 전부 바뀜 | `Button.tsx` 를 고치면 모든 `<Button>` 이 바뀜 |

### B. 플랜 확인

⏱ 강사 설명 3분

F04에서 만든 **컴포넌트, Variants, Component properties** 는 Figma 공식 도움말 기준 **모든 플랜(무료 Starter 포함)** 에서 됩니다. (라이브러리로 **게시**하는 것은 무료 Starter에서는 안 되고 Professional 등급부터 돼요. 우리 Education 플랜은 Professional 등급이지만, 오늘은 한 파일 안에서만 쓰니 게시는 하지 않아요.) 값은 Day 25처럼 **Dev Mode**(`Shift + D`)의 Inspect 패널에서 읽어요. Dev Mode가 안 되면 Day 25의 "방법 ② 오른쪽 사이드바에서 읽기"를 씁니다.

### C. Figma 준비 — `my-shop-design` 다시 열기

⏱ 강사 설명 1분 · 훈련생 실습 2분

1. Day 25처럼 `my-shop-design` 파일(Education 팀)을 엽니다. 새 파일이나 새 페이지는 만들지 않아요.
2. 오늘 쓰는 페이지는 두 개예요.

| 페이지 | 오늘 쓰는 것 | 만든 회차 |
|---|---|---|
| `Components` | `Button` 세트(8변형), `ProductCard`, `Tag`, `icon/plus`·`icon/heart` | F04 (변수 연결은 F05) |
| `Screens` | `list-mobile`(375) · `list-tablet`(768) · `list-desktop`(1280) | F06 |

> 💡 F 단원을 빠져서 컴포넌트나 프레임이 없다면, 2절·4절·6절의 **확인하기 표**가 완성 기준이에요. F04 🎨 Figma 2~9, F06 🎨 Figma 1~4 방법으로 먼저 채우거나, 시간이 모자라면 표만 보고 코드를 쳐도 돼요.

### D. 코드 프로젝트 만들기

⏱ 강사 설명 4분 · 훈련생 실습 7분

Day 25와 같은 순서예요. 수업 폴더에서 칩니다.

> ⚠️ 이 폴더가 **이미 Git 저장소 안**(예: Day 09에 `git init` 한 `js-practice` 안)이면 안 돼요. 오늘 만들 프로젝트가 자기만의 저장소를 갖도록, 바탕화면이나 `react-basic`처럼 Git 저장소가 아닌 폴더에서 시작하세요.

```bash
npm create vite@latest figma-day26 -- --template react-ts
cd figma-day26
npm install
npm install tailwindcss @tailwindcss/vite
```

VS Code **File → Open Folder…** 로 `figma-day26` 을 열고 정리합니다.
1. `src/App.css` 를 지웁니다.
2. `vite.config.ts` 를 Day 25 Step 6처럼 고칩니다(`import tailwindcss from '@tailwindcss/vite';` 추가, `plugins` 에 `tailwindcss()` 추가).
3. `index.html` 을 Day 25 준비하기 D-5처럼 고칩니다(`lang="ko"`, 글꼴 세 줄, 제목 `Day 26 컴포넌트`).
4. `src/components/` 폴더와 `src/data/` 폴더를 새로 만듭니다.
5. 강의 자료 `docs/shared/products.json` 을 `src/data/` 폴더에 **복사**합니다(Day 14·16에서 쓴 그 상품 데이터, 내용은 바꾸지 않아요).
6. 상품 사진을 넣습니다. 프로젝트 맨 위의 `public` 폴더 안에 `images` 폴더를 만들고(`public` 폴더가 없으면 `src`와 같은 높이에 먼저 만드세요), 강의 자료 `docs/shared/images/` 의 상품 사진 8개(`shirt.jpg` `knit.jpg` `denim.jpg` `chino.jpg` `sneakers.jpg` `loafer.jpg` `crossbag.jpg` `tote.jpg`)를 **복사**합니다. `products.json` 의 `image` 값 `/images/shirt.jpg` 가 바로 이 파일을 가리켜요.

```
figma-day26/
├─ public/
│  └─ images/          ← 상품 사진 8장 (shirt.jpg ... tote.jpg)
└─ src/
   ├─ components/      ← 오늘 만들 컴포넌트
   ├─ data/
   │  └─ products.json ← docs/shared 에서 복사
   ├─ App.tsx
   ├─ index.css
   └─ main.tsx
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 토큰 가져오기

> ⏱ [첫날 1~2교시] 강사 설명 총 3분 · 훈련생 실습 총 15분 (합계 18분)

### ✍️ 따라 치기 — Step 1. 토큰과 Tailwind 준비하기

⏱ 훈련생 실습 13분

1. Day 25 프로젝트의 `src/tokens.css` 를 이 프로젝트의 `src/` 에 **복사**합니다. (Step 7까지 마쳐서 첫 줄이 `@theme static {` 인 파일이어야 해요. 디자인 토큰은 프로젝트가 바뀌어도 그대로 가져다 쓰는 게 목적이에요.) Day 25 파일이 없거나 끝까지 못 했다면 강의 자료의 `06-figma-to-code/day26-components/examples/src/tokens.css` 를 복사하세요.
2. `src/index.css` 의 내용을 **전부 지우고** 아래를 칩니다.

```css
@import 'tailwindcss';
@import './tokens.css';

body {
  font-family: var(--font-sans);
  background: var(--color-background);
  color: var(--color-text);
}
```

3. `src/App.tsx` 를 아래로 바꾸고 `npm run dev` 로 켭니다.

```tsx
function App() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto flex max-w-6xl flex-col gap-lg p-md lg:p-lg">
        <p className="text-title font-bold text-primary">토큰 연결 완료</p>
      </main>
    </div>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

연회색 배경에 파란 굵은 글씨 `토큰 연결 완료` 가 보이면 성공! (`text-primary` 가 파랗게 나오면 토큰이 연결된 거예요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 클래스 | 뜻 |
|---|---|
| `mx-auto max-w-6xl` | 가운데 정렬 + 최대 너비 72rem(1152px). 넓은 화면에서 내용이 너무 퍼지지 않게 |
| `p-md lg:p-lg` | 안쪽 여백 16px, 1024px 이상에서는 24px (6절에서 자세히) |

---

## 2. Figma에서 Button 컴포넌트 세트 확인하기

> ⏱ [첫날 2교시] 강사 설명 총 7분 · 훈련생 실습 총 10분 (합계 17분)

### 개념 이해

⏱ 강사 설명 7분

Figma에서 버튼을 화면마다 따로 그리면, 색 하나 바꿀 때 전부 찾아다녀야 하죠. 그래서 F04에서 **컴포넌트**로 만들고 **Variants** 로 모양을 묶었어요. 버튼은 속성 3개, 모두 2가지씩이라 **2 × 2 × 2 = 8가지** 모양이 있어요.

| variant | size | disabled |
|---|---|---|
| primary / secondary | md / sm | false / true |

| 모양 | 값 (F04에서 만들고 F05에서 변수 연결) |
|---|---|
| primary | Fill `color/primary`, Stroke 1 `color/primary` **불투명도 0%**(투명 — 크기 맞추기용), 글자 `color/on-primary` |
| secondary | Fill `color/surface`, Stroke 1 `color/primary` (불투명도 100%), 글자 `color/primary` |
| md | Padding 위아래 `space/sm`·좌우 `space/md`, 글자 스타일 **Label** |
| sm | Padding 위아래 `space/xs`·좌우 `space/sm`, 글자 스타일 **Caption** |
| disabled = true | 레이어 Opacity(불투명도) **40%** |
| 공통 | Horizontal Auto layout, Hug contents, Gap `space/xs`, 모서리 `radius/md` |

### 🎨 Figma 1. Button 세트 확인하기

⏱ 훈련생 실습 5분

`Components` 페이지에서 `Button` 컴포넌트 세트(보라색 점선 상자)를 선택하고 하나씩 확인합니다.
- [ ] 변형이 **8개**이고, 이름이 `Button/variant/size/disabled` 순서다. 왼쪽 위(기본값)가 `primary / md / false` 다
- [ ] 오른쪽 사이드바 **Properties** 에 속성 **6개**: `variant`·`size`·`disabled`(Variant), `label`(Text, 기본 `버튼`), `showIcon`(Boolean, 기본 false), `icon`(Instance swap, 기본 `icon/plus`)
- [ ] primary 변형 4개에 **불투명도 0% Stroke 1** 이 있다 (secondary와 크기가 같다)
- [ ] Fill·글자색·Padding·모서리 칸에 숫자 대신 **변수 이름**이 보이고, 글자 스타일이 md는 `Label`, sm은 `Caption` 이다

빠지거나 다른 것이 있으면 그 자리에서 보강하세요. 변형·속성은 F04 🎨 Figma 3~7, 변수 연결은 F05 🎨 Figma 4와 같은 방법이에요.

> 💡 왜 안 보이는 Stroke가 있을까요? Figma auto layout은 기본 설정에서 **안쪽(Inside) Stroke 두께도 크기에 넣어 계산해요**(Figma 공식 도움말 "Strokes in layout"). 그래서 primary에도 투명한 Stroke를 줘서 secondary와 크기를 맞췄어요. 코드의 `border-transparent` 와 똑같은 생각이에요(Step 3).

### 🔍 결과 확인

⏱ 훈련생 실습 2분

왼쪽 **Assets** 탭에서 `Button` 을 캔버스 빈 곳으로 끌어다 놓으세요(이게 **인스턴스**). 인스턴스를 선택하면 오른쪽 사이드바에 손잡이 6개가 나오고, 드롭다운과 글자 칸으로 모양과 글자를 바꿀 수 있으면 성공! 오늘 React로 옮길 것은 이 중 `variant`·`size`·`disabled`·`label` 4개예요(`showIcon`·`icon` 은 도전 과제). 확인했으면 인스턴스는 지우세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

메인 컴포넌트 중 `primary / md / false` 의 모서리를 `radius/lg` 로 바꿔 보세요. `Screens` 페이지의 화면과 `Components` 페이지의 인스턴스 중 같은 모양인 버튼이 **함께** 바뀌어요. 확인했으면 `radius/md` 로 되돌려 두세요.

---

## 3. Button을 React 컴포넌트로

> ⏱ [첫날 2~4교시] 강사 설명 총 24분 · 훈련생 실습 총 80분 (합계 104분)

### ✍️ 따라 치기 — Step 2. Button 뼈대 — Text 속성은 children으로

⏱ 훈련생 실습 21분

`src/components/Button.tsx` 를 새로 만들어 칩니다. 지금은 primary · md 한 모양만 있어요.

```tsx
import type { ReactNode } from 'react';

// children 은 태그 사이에 쓴 것(글자·태그). 화면에 그릴 수 있는 것 = ReactNode (Day 12)
type ButtonProps = {
  children: ReactNode;
};

function Button({ children }: ButtonProps) {
  return (
    <button
      type="button"
      className="cursor-pointer rounded-md border border-transparent bg-primary px-md py-sm text-label font-bold text-on-primary"
    >
      {children}
    </button>
  );
}

export default Button;
```

`src/App.tsx` 를 아래로 바꿉니다. (`<p>토큰 연결 완료</p>` 자리에 버튼 견본 영역이 들어가요.)

```tsx
import Button from './components/Button.tsx';

function App() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto flex max-w-6xl flex-col gap-lg p-md lg:p-lg">
        <section className="flex flex-wrap items-center gap-sm">
          <Button>기본 버튼</Button>
        </section>
      </main>
    </div>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

파란 버튼 `기본 버튼` 이 보이면 성공! Figma에서 인스턴스의 `label` 칸에 글자를 쓴 것처럼, 태그 사이에 쓴 글자가 버튼 글자가 됐어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | Figma에서는 |
|---|---|
| `function Button(…)` | 메인 컴포넌트 |
| `<Button>기본 버튼</Button>` | 인스턴스를 놓고 `label` 에 `기본 버튼` 입력 |
| `type ButtonProps = { children: ReactNode }` | Figma Text 속성 `label` 의 타입. 글자뿐 아니라 태그도 들어올 수 있어서 `string` 이 아니라 `ReactNode` 예요 (Day 12) |
| `{ children }: ButtonProps` | Text 속성 `label` — 태그 사이의 내용이 `children` 으로 들어와요 (Day 12) |
| `type="button"` | 폼 안에서도 "제출" 버튼으로 동작하지 않게 (Day 06 기본 동작) |
| `border border-transparent` | 투명한 1px 테두리. 이유는 Step 3에서 |

### ✍️ 따라 치기 — Step 3. variant prop — Variant 속성 옮기기

⏱ 훈련생 실습 15분

`Button.tsx` **맨 위**(`function Button` 위)에 객체를 추가합니다. Figma의 값 이름(`primary`, `secondary`)을 **그대로 키 이름**으로 써요.

```tsx
// Figma Variant 의 값 목록 = 유니언 타입. 여기 없는 값을 넘기면 TypeScript 가 빨간 줄로 알려 줘요.
type ButtonVariant = 'primary' | 'secondary';

// Record<ButtonVariant, string> : variant 값마다 클래스 글자 하나씩 — 하나라도 빠지면 오류
const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
};
```

그리고 위쪽 `ButtonProps` 에 한 줄을 더합니다. `?` 는 "안 넘겨도 돼요"라는 뜻이에요.

```tsx
type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant; // ← 추가
};
```

그리고 `function Button` 부분을 아래처럼 고칩니다. 바뀐 곳은 두 군데예요.

```tsx
function Button({ variant = 'primary', children }: ButtonProps) {  // ← variant 추가
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} px-md py-sm text-label`}  // ← 바뀜
    >
      {children}
    </button>
  );
}
```

`App.tsx` 의 `<Button>기본 버튼</Button>` **바로 아래**에 한 줄 추가합니다.

```tsx
          <Button variant="secondary">보조 버튼</Button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

파란 `기본 버튼` 옆에 흰 바탕·파란 테두리의 `보조 버튼` 이 보이면 성공! 두 버튼의 **높이가 같은지**도 보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `type ButtonVariant = 'primary' \| 'secondary'` | Figma Variant 값 목록을 **유니언 타입**으로. `\|` 는 "또는" — 이 두 글자 말고는 못 넣어요 |
| `Record<ButtonVariant, string>` | "키는 `ButtonVariant` 의 값들, 값은 글자"인 객체의 타입 (Day 04 객체 + Day 14 `Record`). `primary`·`secondary` 중 하나라도 빠지거나 `tertiary` 를 더하면 TS가 알려 줘요 |
| `variant?: ButtonVariant` | `?` = 안 넘겨도 되는 prop. 안 넘기면 아래 기본값 `'primary'` |
| `variant = 'primary'` | 기본값. `<Button>` 처럼 `variant` 를 안 쓰면 primary — Figma에서 인스턴스를 처음 놓았을 때의 값 |
| `` className={`…`} `` | 백틱 문자열(Day 03 템플릿 리터럴)로 클래스를 이어 붙여요 |
| `variantClasses[variant]` | 대괄호로 객체의 값 꺼내기. `variant` 가 `'secondary'` 면 `'border-primary bg-surface text-primary'` |
| `border` + `border-transparent` | 모든 버튼이 1px 테두리를 갖고 primary만 투명하게. CSS `border` 는 버튼 크기를 키워요(Figma auto layout의 안쪽 Stroke도 기본 설정에서 똑같이 크기에 들어가요). 그래서 primary도 투명한 1px 테두리를 줘야 두 버튼 높이가 같아요 — Figma에서 primary에 불투명도 0% Stroke를 준 것과 같은 짝이에요 |

### 💡 왜 객체로 클래스를 고를까?

⏱ 강사 설명 2분

`` `bg-${variant}` `` 처럼 글자를 **이어 붙여 클래스 이름을 만들면 안 돼요.** Tailwind 공식 문서에 따르면 Tailwind는 파일을 **글자 그대로** 읽어서 클래스를 찾기 때문에, 이어 붙여서 만든 이름은 못 찾고 CSS도 안 만들어요. 그래서 **클래스 이름을 통째로 적어 둔 객체**에서 골라 쓰는 거예요. 이 방식은 Figma의 Variant 표와 모양도 비슷해서 읽기 쉬워요.

### 💥 일부러 틀려 보기 — 타입 오류

⏱ 훈련생 실습 3분

`App.tsx` 에 `<Button variant="tertiary">세 번째</Button>` 을 추가해 보세요. `variant` 아래에 **빨간 물결 밑줄**이 생겨요. 마우스를 올리거나, 새 터미널에서 `npx tsc -b` 를 치면 이렇게 나와요.

```
src/App.tsx:39:19 - error TS2322: Type '"tertiary"' is not assignable to type 'ButtonVariant | undefined'.
```
(`파일:줄:칸 - error TS번호: 설명` 모양이에요. 줄·칸 숫자는 내 파일에 따라 달라요.) "`'tertiary'` 는 `ButtonVariant`(또는 안 넘김) 자리에 넣을 수 없어요"라는 뜻이에요. Figma에 없는 Variant 값을 고르려 하면 드롭다운에 없어서 못 고르는 것과 같아요. 이 오류는 **Figma 값 이름과 코드 값 이름이 어긋나는 것**을 코드를 실행하기도 전에 잡아 줘요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`npm run dev` 화면에는 이 버튼이 어떻게 보일까요? 먼저 적어 본 다음 저장하고 확인하세요.
<details>
<summary>정답 보기</summary>

**화면은 떠요**(`npm run dev` 는 타입 오류가 있어도 화면을 띄워 줘요. 타입 검사는 VS Code와 `npm run build` 가 해요). 배경이 없는 버튼이 보이고 테두리는 글자색(검정)이에요. `variantClasses['tertiary']` 는 객체에 없어서 `undefined` 가 되고, 클래스 자리에 `undefined` 라는 글자가 들어가요. F12 → Elements에서 `class="… undefined …"` 가 보여요. **TypeScript가 없었다면** 이렇게 조용히 망가졌을 거예요. 확인했으면 이 줄은 지우세요.
</details>

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 2분

`type ButtonVariant = 'primary' | 'secondary';` 한 줄이 하는 일을 한 문장으로 말해 보세요. (예: "Figma Variant 값 목록처럼, variant 에 넣을 수 있는 값을 두 글자로 제한해요.")

### ✍️ 따라 치기 — Step 4. size prop 더하기

⏱ 훈련생 실습 11분

`Button.tsx` 의 `variantClasses` 객체 **바로 아래**에 추가합니다.

```tsx
type ButtonSize = 'sm' | 'md';

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};
```

`ButtonProps` 에도 한 줄을 더합니다.

```tsx
  size?: ButtonSize; // ← 추가 (variant 줄 아래)
```

`function Button` 의 두 곳을 고칩니다.

```tsx
function Button({ variant = 'primary', size = 'md', children }: ButtonProps) {   // ← size 추가
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]}`}  // ← 끝부분 바뀜
    >
```

`App.tsx` 의 `보조 버튼` 줄 **아래**에 두 줄 추가합니다.

```tsx
          <Button size="sm">작은 버튼</Button>
          <Button variant="secondary" size="sm">작은 보조 버튼</Button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

버튼 4개가 보이고, 뒤의 두 개가 작으면 성공! Figma 인스턴스에서 `variant` 와 `size` 를 **따로따로** 고를 수 있던 것처럼, props도 따로따로 넘겨요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 코드 | 뜻 |
|---|---|
| `type ButtonSize = 'sm' \| 'md'` | Figma `size` 속성의 값 목록. Variant 속성이 하나 늘 때마다 유니언 하나, `Record` 하나가 늘어요 |
| `size?: ButtonSize` | `variant` 와 따로따로 고를 수 있어요 — 인스턴스에서 드롭다운이 따로 있는 것과 같아요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`App.tsx` 의 `<Button size="sm">작은 버튼</Button>` 에서 `size="sm"` 을 지워 보세요. 어떤 크기가 될까요? → 기본값 `md` 가 돼서 `기본 버튼` 과 같은 크기. 확인했으면 되돌려 두세요.

### ✍️ 따라 치기 — Step 5. disabled prop — 상태 속성 옮기기

⏱ 훈련생 실습 13분

Figma `disabled` 는 HTML `<button>` 이 **원래 가진 속성**이에요. 그래서 새로 만들지 않고 `<button>` 의 속성을 **이어받아요.** `Button.tsx` 맨 위 `import` 를 고치고, `ButtonProps` 를 `type` 에서 `interface` 로 바꿉니다.

```tsx
import type { ComponentProps } from 'react';   // ← ReactNode 대신 ComponentProps (children 도 이어받아서 ReactNode 는 필요 없어요)
```

```tsx
// extends ComponentProps<'button'> : <button> 이 원래 받는 속성(disabled, onClick, children …)을 이어받아요.
// 그 위에 Figma 에만 있는 속성(variant, size)을 더해요.
interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}
```

그리고 `function Button` 전체를 아래처럼 고칩니다. 바뀐 곳에 `←` 표시가 있어요.

```tsx
function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: ButtonProps) {  // ← className, ...rest 추가
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]} disabled:cursor-not-allowed disabled:opacity-40 ${className}`}  // ← 끝에 세 개 추가
      {...rest}  // ← 추가 (disabled, onClick 같은 나머지 속성을 그대로 진짜 버튼에)
    >
      {children}
    </button>
  );
}
```

`App.tsx` 의 `작은 보조 버튼` 줄 **아래**에 추가합니다.

```tsx
          <Button disabled>못 누르는 버튼</Button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

마지막 버튼이 흐리게(40%) 보이고, 마우스를 올리면 커서가 🚫 모양이 되면 성공! 그리고 `<Button disabled=` 까지 치면 VS Code가 `disabled`·`onClick`·`type` 같은 `<button>` 의 속성을 자동 완성으로 보여 줘요. `interface` 에 한 줄도 안 썼는데도요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `interface ButtonProps { … }` | 객체 모양을 적는 `type` 의 친척. 실무 코드에서 props 에 많이 써서 읽을 줄 알아야 해요 (Figma Make·AI가 만든 컴포넌트도 대부분 이 모양이에요) |
| `extends ComponentProps<'button'>` | "`<button>` 태그가 받는 속성을 전부 이어받는다". `'button'` 자리에 `'input'`, `'a'` 를 쓰면 그 태그의 속성이에요 |
| `...rest` | 구조 분해(Day 04)로 꺼내고 남은 **나머지 속성 전부**. `disabled`·`onClick`·`aria-label` 같은 것이 들어 있어요 |
| `{...rest}` | 나머지 속성을 진짜 `<button>` 에 그대로 전달. 이게 있어야 `disabled` 가 **클릭도 막아요** (흐리게만 하면 눌려요) |
| `className = ''` | 밖에서 `className` 을 넘기면 우리 클래스 **뒤에 이어 붙여요** (`${className}`). 안 넘기면 빈 글자라 아무 일도 없어요 |
| `disabled:opacity-40` | `disabled` 상태일 때만 Opacity 40% — Figma에서 만든 값 그대로 |

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 2분

`interface ButtonProps extends ComponentProps<'button'>` 한 줄을 한 문장으로 말해 보세요. (예: "진짜 button 이 받는 속성은 다 받고, 거기에 variant 와 size 를 더했어요.")

### 💡 Figma 컴포넌트와 다른 점

⏱ 강사 설명 2분

Figma의 `disabled=true` 는 **모양만** 바꾼 거예요. 코드에서는 모양(`disabled:opacity-40`)과 **동작**(`{...rest}` 로 진짜 버튼에 넘겨진 `disabled`)을 둘 다 챙겨야 해요. 디자인 인수인계 때 "이 상태에서는 무엇이 안 되나요?"를 같이 적어 두면 좋아요.

---

## 4. ProductCard 컴포넌트에 Button 인스턴스 넣기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 40분 (합계 46분)

### 🎨 Figma 2. ProductCard 확인하기

⏱ 훈련생 실습 6분

`Components` 페이지에서 메인 `ProductCard` 를 선택하고 오른쪽 사이드바(속성은 **Properties** 영역)에서 확인합니다. 값은 `Shift + D` 로 Dev Mode를 켜서 Inspect 패널로 읽어도 돼요.
- [ ] `footer` 안 버튼이 `Button` **인스턴스**(◇)이고, 속성이 `variant` primary · `size` **sm** · `label` `담기` 다 (F04 🎨 Figma 8)
- [ ] Text 속성 4개가 있다: `category`(상의) · `name`(린넨 셔츠) · `description`(가볍고 시원한 여름용 셔츠예요.) · `price`(39,000원) (F04 🎨 Figma 9)
- [ ] Day 25 3절 표와 같은 Auto layout·변수 값이다

없으면 F04 🎨 Figma 8~9 방법으로 보강하세요. 그다음 Figma 속성을 React props로 짝지어요.

| Figma `ProductCard` | React `ProductCard` prop | 다른 점 |
|---|---|---|
| Text 속성 `category` | `category` | 같음 |
| Text 속성 `name` | `name` | 같음 |
| Text 속성 `description` | `description` | `products.json` 에 설명이 없어서 **넘겼을 때만** 그려요 |
| Text 속성 `price` (`39,000원`, 글자) | `price` (`39000`, 숫자) | 쉼표와 `원` 은 코드가 붙여요 |
| `image` 의 사진 (Fill 이미지 오버라이드) | `image` (`/images/shirt.jpg`) | 사진 경로를 넘겨요 |
| 안의 `Button` 인스턴스 | `<Button size="sm">담기</Button>` | 같음 — 인스턴스 안의 인스턴스 |

> 💡 **이름 맞추기**: Figma 컴포넌트 이름 `ProductCard` = React 파일 `ProductCard.tsx` = 함수 `ProductCard`. 이름이 같으면 디자이너와 "ProductCard 고쳐 주세요"라고 말할 때도, 오늘 끝에 Dev resource 링크를 붙일 때도 헷갈리지 않아요.

> 💡 F06에서 메인 `ProductCard` 안 버튼에 **min height 44**(모바일 터치 크기)를 걸었다면 Dev Mode에 `min-height: 44px` 가 보여요. 이건 Variant가 아니라 그 자리 **인스턴스의 크기 설정**이라, 코드로는 실습 과제의 `fullWidth` 처럼 크기용 prop으로 옮겨요. 오늘 따라 치기에서는 F05까지의 모양(버튼 높이 26)으로 옮깁니다.

### ✍️ 따라 치기 — Step 6. ProductCard 컴포넌트 — 인스턴스 넣기

⏱ 훈련생 실습 24분

`src/components/ProductCard.tsx` 를 새로 만들어 칩니다. Figma 컴포넌트 이름과 **같은 이름**이에요. 먼저 바깥 틀과 사진·글자예요(Day 25 `TailwindCard` 와 거의 같아요).

> ⚠️ 이 Step은 **두 조각을 다 친 뒤에** 저장하세요. 첫 조각만 치고 저장하면 태그가 닫히지 않아 브라우저에 빨간 오류 화면이 나와요. 두 번째 조각까지 치고 저장하면 사라지니 걱정하지 마세요(정상이에요).

```tsx
import Button from './Button.tsx';

// Figma Text 속성은 글자라서 string, 가격은 계산할 숫자라서 number 예요.
type ProductCardProps = {
  category: string;
  name: string;
  description?: string; // ? = 안 넘겨도 됨 (products.json 에는 설명이 없어요)
  price: number;
  image: string;
};

function ProductCard({ category, name, description, price, image }: ProductCardProps) {
  return (
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img className="block h-40 w-full rounded-md bg-background object-cover" src={image} alt={name} />
      <span className="self-start rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
        {category}
      </span>
      <h2 className="text-title font-bold">{name}</h2>
      {description && <p className="text-body text-text-muted">{description}</p>}
```

이어서 가격 줄과 닫는 부분을 칩니다.

```tsx
      <div className="flex items-center gap-sm">
        <strong className="flex-1 text-title">{price.toLocaleString('ko-KR')}원</strong>
        <Button size="sm">담기</Button>
      </div>
    </article>
  );
}

export default ProductCard;
```

`App.tsx` 맨 위 `import Button …` 줄 **아래**에 한 줄 추가합니다.

```tsx
import ProductCard from './components/ProductCard.tsx';
```

`App.tsx` 의 버튼 견본 `</section>` **바로 아래**에 추가합니다.

```tsx
        <section className="grid grid-cols-1 gap-md">
          <ProductCard
            category="상의"
            name="린넨 셔츠"
            description="가볍고 시원한 여름용 셔츠예요."
            price={39000}
            image="/images/shirt.jpg"
          />
        </section>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

버튼 견본 아래에 설명 줄까지 있는 카드 한 장이 **화면 너비만큼 넓게** 보이면 성공! Figma 메인 `ProductCard` 와 같은 구성이에요. (Day 25 카드의 `w-80` 을 뺐기 때문에 넓어요. 이유는 6절에서.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `import Button from './Button.tsx';` | 같은 `components` 폴더 안이라 `./` |
| `<Button size="sm">담기</Button>` | Figma에서 ProductCard 안에 Button **인스턴스**를 넣고 속성을 고른 것 |
| `type ProductCardProps = { … }` | Figma Text 속성 이름 그대로 props 의 모양을 적어요. 글자는 `string`, 가격은 숫자 `number`, `description?` 의 `?` 는 안 넘겨도 된다는 뜻 (Day 12) |
| `{ category, name, description, price, image }` | Figma Text 속성 이름 그대로 props로 받기. 순서도 Figma 레이어 순서(태그 → 이름 → 설명 → 가격)에 맞췄어요 |
| `{description && <p …>…</p>}` | `description` 을 넘겼을 때만 설명 줄을 그려요 (Day 14 조건부 렌더링). 안 넘기면 `undefined` 라서 아무것도 안 그려요 |
| `price={39000}` | 숫자는 따옴표 없이 중괄호로 (Day 12) |
| `price.toLocaleString('ko-KR')` | `39000` → `'39,000'` 처럼 세 자리마다 쉼표를 넣은 글자로 |

### 💥 일부러 틀려 보기 — 타입 오류

⏱ 훈련생 실습 3분

`App.tsx` 의 `<ProductCard … />` 에서 `price="39000"` 처럼 **따옴표로** 가격을 넘겨 보세요(또는 `price` 줄을 지워 보세요). `price` 아래에 빨간 밑줄이 생겨요.

```
src/App.tsx:50:15 - error TS2322: Type 'string' is not assignable to type 'number'.
```
`price` 는 계산에 쓸 숫자(`number`)인데 글자(`string`)를 넘겼다는 뜻이에요. 줄을 지웠을 때는 `error TS2741: Property 'price' is missing in type … but required in type 'ProductCardProps'.` ("`price` 가 빠졌는데 꼭 필요해요")가 나와요. 글자를 넘기면 화면에는 쉼표 없는 `39000원` 처럼 조용히 틀어져 보일 수 있어요. 확인했으면 되돌려 두세요.

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 2분

`description?: string;` 에서 `?` 가 하는 일을 한 문장으로 말해 보세요. (예: "description 은 안 넘겨도 된다는 표시예요. 안 넘기면 undefined 가 돼요.")

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`Button.tsx` 의 `sizeClasses` 에서 `sm` 값의 `text-caption` 을 `text-label` 로 고쳐 보세요. 견본의 작은 버튼 **과** 카드 안의 `담기` 가 함께 커져요. 메인 컴포넌트를 고치면 인스턴스가 다 바뀌는 것과 같아요. 확인했으면 되돌려 두세요.

---

## 5. 데이터로 카드 여러 장

> ⏱ [둘째 날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 11분 (합계 15분)

### ✍️ 따라 치기 — Step 7. 데이터로 카드 여러 장 그리기

⏱ 훈련생 실습 9분

`App.tsx` 맨 위 `import` 줄들 **맨 위**에 추가합니다.

```tsx
import products from './data/products.json';
```

`<section className="grid grid-cols-1 gap-md">` 안의 `<ProductCard category="상의" … />` 전체(`<ProductCard` 부터 `/>` 까지 7줄)를 **지우고** 아래로 바꿉니다.

```tsx
          {products.map((product) => (
            <ProductCard
              key={product.id}
              category={product.category}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

카드 8장이 한 줄에 하나씩 쌓이면 성공! 이번엔 **설명 줄이 없어요.** `products.json` 에는 `description` 이 없어서 `{description && …}` 이 아무것도 안 그렸기 때문이에요. Figma에서 글자를 비워 둔 것과 달리, 코드에서는 아예 그리지 않아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `import products from './data/products.json';` | Vite에서는 JSON 파일을 `import` 하면 바로 배열로 들어와요. TypeScript가 JSON 안을 읽어서 `products[0].price` 가 숫자라는 것도 알아요(그래서 `ProductCard` 의 `price: number` 에 넘길 수 있어요). (Day 16처럼 `fetch` 해도 되지만, 프로젝트 안의 파일이면 이게 더 간단해요) |
| `products.map(…)` | 배열 → 카드 목록 (Day 14) |
| `key={product.id}` | 목록마다 겹치지 않는 값 (Day 14) |

---

## 6. 반응형 — 프레임 두 개를 코드 하나로

> ⏱ [둘째 날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 25분 (합계 37분)

### 개념 이해

⏱ 강사 설명 8분

Figma에서는 **화면 크기마다 프레임을 따로** 그려요(F06의 `list-mobile` · `list-tablet` · `list-desktop`). 코드에서는 **파일 하나**에 "이 너비 이상이면 이렇게"를 적어요.

| Figma (F06 `Screens` 페이지) | 코드 (Tailwind) |
|---|---|
| `list-mobile` 프레임 (375) | 접두사 **없는** 클래스 — 모바일이 기본 |
| `list-desktop` 프레임 (1280) | `sm:` `md:` `lg:` 접두사 클래스 — 그 너비 **이상**에서만 |
| 카드 목록 Grid 1열 → 3열 | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` |
| 헤더 Vertical → Horizontal, 양 끝 정렬 | `flex-col md:flex-row md:justify-between` |
| 카드 Width **Fill container** | 너비를 안 씀 → 격자 칸을 꽉 채움 |
| 카드 Width Fixed 320 | 반응형에서는 피해요 (작은 화면에서 넘치거나 큰 화면에서 남아요) |

**CSS Grid 한 번에 보기** — Step 7에서 이미 `grid grid-cols-1` 을 썼죠? Figma 프레임에 **Layout grid → Columns 3** 을 깔고 그 칸에 카드를 맞추는 것과 같아요. flex가 "한 줄로 늘어놓기"라면, Grid는 "칸을 먼저 나누고 채우기"예요.

| Tailwind | 실제 CSS | 뜻 |
|---|---|---|
| `grid` | `display: grid;` | 격자 배치 켜기 |
| `grid-cols-3` | `grid-template-columns: repeat(3, minmax(0, 1fr));` | 같은 너비의 열 3개 (`1fr` = 남는 공간 1조각) |
| `gap-md` | `gap: var(--spacing-md);` | 칸 사이 간격 (flex의 gap과 같아요) |

카드는 열 수만큼 왼쪽→오른쪽으로 채우고, 넘치면 다음 줄로 내려가요(Figma Grid 흐름과 같은 순서).

### ✍️ 잠깐 쳐 보기 (Step 아님) — Grid 열 수 바꾸기

⏱ 훈련생 실습 4분

`App.tsx` 카드 목록 `<section>` 의 `className` 에서 `grid-cols-1` 을 `grid-cols-2` 로 고치고 저장하세요.

```tsx
        <section className="grid grid-cols-2 gap-md">
```

카드가 2열로 나란히 서요. 창을 아주 좁혀도 **계속 2열**이에요(접두사가 없으니 모든 너비에 적용). 확인했으면 `grid-cols-1` 로 되돌리세요. 아래 Step 8에서 너비마다 다르게 바꿉니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

같은 자리를 `grid-cols-4` 로 고쳐 보세요. 카드가 열 4개에 나눠 들어가고, 8장이라 딱 두 줄이 돼요. 확인했으면 `grid-cols-1` 로 되돌리세요.

Tailwind 기본 브레이크포인트 (공식 문서):

| 접두사 | 최소 너비 |
|---|---|
| `sm:` | 640px (40rem) |
| `md:` | 768px (48rem) |
| `lg:` | 1024px (64rem) |
| `xl:` | 1280px (80rem) |

> 💡 `sm:` 을 "작은 화면용"으로 읽으면 헷갈려요. **"sm 너비(640px) 이상부터"** 라고 읽으세요.

### 🎨 Figma 3. `list-mobile`·`list-desktop` 읽기

⏱ 훈련생 실습 5분

F06에서 만든 화면을 Dev Mode로 읽어서, 코드에 옮길 값을 표로 모아요.
1. `Screens` 페이지로 가서 `Shift + D` 로 Dev Mode를 켭니다.
2. `list-mobile` 의 `product-list` 를 클릭해 열 수와 간격을 읽고, 프레임 `list-mobile` 자체를 클릭해 Padding을 읽습니다. `header` 를 클릭해 방향을 읽습니다.
3. `list-desktop` 도 같은 순서로 읽습니다.
4. 아래 표와 같은지 확인하세요. (값이 다르면 F06 완성 기준표대로 고쳐 두세요.)

| 읽을 것 | `list-mobile` (375) | `list-desktop` (1280) | 코드 |
|---|---|---|---|
| 카드 열 (`product-list`) | 1 | 3 | `grid-cols-1` → `lg:grid-cols-3` |
| 카드 간격 | `space/md` | `space/lg` | `gap-md` → `lg:gap-lg` |
| 바깥 Padding | `space/md` | `space/lg` | `p-md` → `lg:p-lg` (Step 1에서 이미 씀) |
| `header` 방향 | Vertical | Horizontal | `flex-col` → `md:flex-row` |
| 카드 인스턴스 W | Fill container | Fill container | 너비를 안 씀 |

5. 프레임은 **대표 너비 3개**뿐이에요. 그 사이 너비의 규칙은 `Design System` 페이지 `ds-rules` 에 적어 둔 표를 봐요: **640 이상 2열 · 768 이상 헤더 한 줄 · 1024 이상 3열**. 코드는 프레임이 아니라 이 규칙을 옮겨요. (`list-tablet`(768, 2열 · 헤더 한 줄)이 이 규칙의 중간 모습이에요.)

> 💡 F06 화면의 검색창(`search`)·카테고리 버튼(`filters`)·`8개 상품` 은 오늘 옮기지 않아요. **헤더 배치와 카드 격자**만 옮겨요. (검색·카테고리 동작은 Day 16에서 해 봤어요.)

> 💡 Auto layout의 Grid 흐름은 비교적 새 기능이에요(공식 도움말에 **베타(open beta)** 로 소개된 적이 있어요). F06에서 Grid 대신 **Vertical**(모바일) / **Horizontal + Wrap**(넓은 화면)으로 만들었다면, 카드 줄 수를 세어 열 수를 읽으면 돼요. 코드에서는 둘 다 CSS Grid로 옮깁니다.

### ✍️ 따라 치기 — Step 8. 반응형 격자 — 프레임 두 개를 코드 하나로

⏱ 훈련생 실습 6분

`App.tsx` 에서 카드 목록 `<section>` 의 `className` 을 고칩니다.

```tsx
        <section className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-lg">  {/* ← 바뀜 */}
```

`<div className="min-h-screen">` **바로 아래**(`<main` 위)에 헤더를 추가합니다.

```tsx
      <header className="flex flex-col gap-xs border-b border-border bg-surface p-md md:flex-row md:items-center md:justify-between md:px-lg">
        <h1 className="text-title font-bold">MY SHOP</h1>
        <p className="text-body text-text-muted">장바구니 0개</p>
      </header>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

브라우저 창 너비가 **800px** 일 때 카드는 한 줄에 몇 장일까요? 헤더의 제목과 `장바구니 0개` 는 위아래일까요, 좌우일까요? 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

F12를 열고 위쪽의 **기기 모양 아이콘(Toggle device toolbar)** 을 누르면 화면 너비를 바꿔 볼 수 있어요. 너비를 375 → 700 → 800 → 1100 으로 바꿔 보세요.
<details>
<summary>정답 보기</summary>

| 너비 | 카드 | 헤더 |
|---|---|---|
| 375 | 1장 | 위아래 |
| 700 | 2장 (`sm:` 640 이상) | 위아래 |
| 800 | 2장 | **좌우** (`md:` 768 이상) |
| 1100 | 3장 (`lg:` 1024 이상) | 좌우 |
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 클래스 | 뜻 |
|---|---|
| `grid grid-cols-1` | CSS Grid, 1열 (`list-mobile`) |
| `sm:grid-cols-2` | 640px 이상이면 2열 |
| `lg:grid-cols-3 lg:gap-lg` | 1024px 이상이면 3열, 간격 24px (`list-desktop`) |
| `flex-col md:flex-row` | 모바일은 세로로 쌓기, 768px 이상은 가로로 |
| `md:items-center md:justify-between` | 768px 이상에서 세로 가운데 + 양 끝 정렬 (Figma Gap **Auto**) |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`lg:grid-cols-3` 을 `lg:grid-cols-4` 로 고쳐 보세요. 넓은 화면에서 4열이 돼요. 카드에 고정 너비가 없어서(Fill) 칸에 맞게 줄어들어요. 확인했으면 3으로 되돌려 두세요.

---

## 7. 버튼에 동작 붙이기

> ⏱ [둘째 날 2교시] 강사 설명 총 6분 · 훈련생 실습 총 17분 (합계 23분)

### ✍️ 따라 치기 — Step 9. 담기 버튼 동작 붙이기

⏱ 훈련생 실습 13분

`ProductCard.tsx` 에서 **세 곳**을 고칩니다. ① 함수 괄호와 ② `ProductCardProps` 에 `added`, `onAdd` 를 추가하고, ③ `Button` 인스턴스의 속성을 상태에 따라 바꿔요.

```tsx
function ProductCard({ category, name, description, price, image, added, onAdd }: ProductCardProps) {  // ← added, onAdd 추가
```

그리고 위쪽 `ProductCardProps` 에 두 줄을 더합니다.

```tsx
  added?: boolean;
  onAdd?: () => void; // 받는 값도, 돌려주는 값도 없는 함수 (Day 13)
```

마지막으로 Step 6에서 친 `<Button size="sm">담기</Button>` 한 줄을 아래 세 줄로 **바꿔요**(하나 더 붙이지 말고 바꾸기).

```tsx
        <Button size="sm" variant={added ? 'secondary' : 'primary'} disabled={added} onClick={onAdd}>
          {added ? '담김' : '담기'}
        </Button>
```

`App.tsx` 맨 위 **첫 줄**에 추가합니다.

```tsx
import { useState } from 'react';
```

`function App() {` **바로 아래**(`return` 위)에 추가합니다.

```tsx
  // 장바구니에 담은 상품의 id 를 모아 두는 배열
  // 빈 배열로 시작하면 무엇이 들어갈지 몰라서, <number[]>(숫자 배열)라고 적어 줘요.
  const [cartIds, setCartIds] = useState<number[]>([]);

  function addToCart(id: number) {
    setCartIds([...cartIds, id]);
  }

```

헤더의 `장바구니 0개` 를 고칩니다.

```tsx
        <p className="text-body text-text-muted">장바구니 {cartIds.length}개</p>
```

`products.map` 안의 `<ProductCard … />` 에 두 줄을 추가합니다(`image={product.image}` 아래).

```tsx
              added={cartIds.includes(product.id)}
              onAdd={() => addToCart(product.id)}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`린넨 셔츠` 의 `담기` 를 **두 번** 누르면 헤더 숫자는 몇이 될까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

<details>
<summary>정답 보기</summary>

**1개**예요. 한 번 누르면 버튼이 `담김`(secondary, 흐림)으로 바뀌고 `disabled` 가 돼서 두 번째 클릭은 막혀요. Step 5에서 `{...rest}` 로 `disabled` 를 진짜 버튼에 넘겨 둔 덕분이에요.
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `useState<number[]>([])` | 빈 배열로 시작하는 state. 비어 있으면 TS가 안에 뭐가 들어갈지 모르니 `<number[]>` 로 알려 줘요 (Day 13) |
| `onAdd?: () => void` | "누르면 부르는 함수"의 타입. 받는 값 없음, 돌려주는 값 없음. `?` 라서 안 넘겨도 돼요 |
| `(id: number)` | 함수가 받는 값에도 타입을 적어요. 글자를 넘기면 TS가 알려 줘요 |
| `[...cartIds, id]` | 기존 배열을 펼치고 새 id를 끝에 붙인 **새 배열** (Day 04 전개 연산자) |
| `cartIds.includes(product.id)` | 배열에 그 값이 있으면 `true` — "이미 담았나?". Day 04 검색에서 쓴 문자열 `includes`(글자가 들어 있나?)의 **배열 버전**이에요 |
| `variant={added ? 'secondary' : 'primary'}` | 상태에 따라 Variant를 고르기. F07 프로토타입에서 **Change to** 로 Variant를 바꾼 것과 같아요 |
| `onAdd={() => addToCart(product.id)}` | 함수를 prop으로 넘기기. ProductCard는 "눌렸다"고만 알리고, 실제 일은 App이 해요 (Day 15 state 끌어올리기) |

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 79분

### 기본 과제 — 포트폴리오 프로젝트 카드

⏱ 훈련생 실습 50분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

Day 20·24의 포트폴리오 데이터(`projects.ts`)로 프로젝트 카드 화면을 만듭니다.

**① Figma에서 먼저** — `my-shop-design` 파일에서 해요. 있는 것은 확인하고, 없는 것만 더해요.
- (보강) `Button` 컴포넌트 세트의 `variant` 에 값 **`ghost`** 를 추가: 배경 없음, 테두리는 **두께 1은 그대로 두고 불투명도 0%**(primary처럼 — 그래야 다른 버튼과 크기가 같아요), 글자 `color/primary`. (기존 primary 변형 하나를 `Ctrl + D` 로 복제해 고치고, 오른쪽 사이드바에서 그 변형의 `variant` 값을 `ghost` 로 바꾸면 돼요.)
- 버튼을 가로로 꽉 채우는 모양은 Variant로 만들지 않아요. 아래 `ProjectCard` 안에 놓은 **Button 인스턴스**를 선택해 Width를 **Fill container** 로 바꿉니다. (인스턴스마다 크기를 바꾸는 건 Variant가 아니라 **인스턴스의 크기 설정**이에요. 코드에서는 이걸 `fullWidth` prop으로 옮겨요.)
- (확인) F04 기본 과제에서 만든 컴포넌트 세트 **`Tag`**: Variant 속성 `tone` = `primary`(Fill `color/primary-subtle`, 글자 `color/primary`) / `neutral`(Fill `color/background`, 글자 `color/text` — 회색 바탕 위 `text-muted` 는 대비 4.39라 W17 규칙대로 `text`), Text 속성 `label`, Caption, Padding `space/xs`·`space/sm`, `radius/full` (변수 연결은 F05 기본 과제). 없거나 다르면 이 값대로 보강하세요. `label` 은 Button처럼 코드에서 `children` 이 돼요.
- (새로) `Components` 페이지에 컴포넌트 **`ProjectCard`**: 이미지 → 태그 줄(Horizontal + Wrap, Gap `space/xs`, 안에 `Tag` 인스턴스) → 제목(Title) → 요약(Body, muted) → 버튼 줄(Horizontal) 안에 `Button` 인스턴스(variant ghost, `label` `자세히 보기`, 인스턴스 Width **Fill container**). 레이어 이름과 값은 `ProductCard` 를 참고하세요.
- (새로) `Screens` 페이지에 F06과 같은 이름 규칙으로 프레임 `projects-mobile`(375, 1열)과 `projects-desktop`(1280, 3열). F06의 `list-mobile`·`list-desktop` 을 `Ctrl + D` 로 복제해 카드만 `ProjectCard` 인스턴스로 바꿔도 돼요.

**② 코드로** — 강의 자료의 `exercises/` 폴더를 VS Code로 열고 `npm install` → `npm run dev`. (프로젝트 사진 3개는 `public/images/` 에, 데이터는 `src/data/projects.ts` 에 이미 들어 있어요.) **TODO** 를 순서대로 채우세요. TODO 주석은 지우지 말고 그 아래(또는 안내된 자리)에 칩니다.

할 일 요약:
1. `src/components/Button.tsx` — 유니언 `ButtonVariant` 에 `'ghost'` 를 더하고, 빨간 줄이 알려 주는 `variantClasses` 에 `ghost` 추가
2. `Button.tsx` — `fullWidth` prop 추가 (`interface` 에 `fullWidth?: boolean`, `w-full` — 인스턴스 Width Fill container)
3. `src/components/Tag.tsx` — `toneClasses` 객체 채우기
4. `src/components/ProjectCard.tsx` — `tags` 를 `map` 으로 `Tag` 목록 그리기 (첫 태그만 primary)
5. `ProjectCard.tsx` — `Button` 인스턴스 놓기 (ghost, fullWidth). `fullWidth` 를 지웠다 붙였다 하며 Hug(글자만큼)와 Fill(가로 꽉)의 차이를 확인
6. `src/App.tsx` — `projects` 를 `map` 으로 `ProjectCard` 그리기
7. `App.tsx` — `<main>` 에 반응형 격자 클래스 (1열 → sm(640px 이상) 2열 → lg(1024px 이상) 3열, Step 8과 같은 기준)

> 💡 처음 열면 화면에 카드가 하나도 없는 게 정상이에요(TODO 6을 해야 보여요). 순서대로 하되, 결과를 빨리 보고 싶으면 TODO 6을 먼저 해도 괜찮아요.

### 도전 과제 — Boolean 속성과 Instance swap 속성 옮기기

⏱ 훈련생 실습 14분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

힌트만 있어요. 자세한 안내는 `exercises/challenge.md` 를 보세요.
- Figma `ProjectCard` 의 이미지 레이어에 **Boolean 속성** `showImage` 를 연결 → React `showImage` prop + 조건부 렌더링(`{showImage && …}`, Day 14). 헤더의 버튼으로 모든 카드의 이미지를 한꺼번에 숨기고 보이게 해 보세요.
- Figma `Button` 에 아이콘 자리를 만들고 **Instance swap 속성** `icon` 을 연결 → React `icon` prop. 넘긴 것만 그리고, 안 넘기면 아무것도 안 그리기.

정답은 `solutions/` 폴더에 있어요(기본 + 도전이 함께 들어 있어요). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — Figma 컴포넌트 → React 초안 → 시안 비교

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **5단계 · 디자인 ↔ 코드 연결(MCP)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) + Figma MCP | 디자인 연결자 | 디자인 맥락으로 **코드 초안** 받고 검수 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) Button 메인 컴포넌트 링크를 복사해요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
Figma [Button 링크]의 디자인 맥락을 읽어 Button.tsx 초안을 만들어 줘. Variant 속성 이름 = prop 이름, 색은 토큰 클래스만.
```

3. **검증**: 시안과 화면을 **나란히** 비교하고, Day 26 대응표와 prop 이름이 같은지 확인해요. Dev resource 링크도 붙여요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| VS Code·`npm run build` 에 `error TS2322: Type '"tertiary"' is not assignable to type 'ButtonVariant \| undefined'.` (화면에서는 버튼 색이 안 나오고 Elements에 `class="… undefined …"`) | Figma와 다른 값 이름을 넘김(`variant="Primary"`, `"tertiary"`) — 대소문자도 구분 | 유니언·객체의 값 이름과 똑같이. 새 Variant 값이면 유니언에 먼저 더하기 |
| `error TS2322: Type 'string' is not assignable to type 'number'.` | 숫자 prop 에 따옴표로 글자를 넘김(`price="39000"`) | 숫자는 `price={39000}` 처럼 중괄호로 |
| `Property 'price' is missing in type … but required in type 'ProductCardProps'` | 꼭 필요한 prop 을 안 넘김 | prop 을 넘기거나, 안 넘겨도 되는 값이면 타입에 `?` |
| `` `bg-${variant}` `` 로 썼더니 색이 안 나옴 (오류 없음) | Tailwind는 이어 붙인 클래스 이름을 못 찾음 | 클래스 이름을 통째로 적은 객체에서 고르기 |
| 화면이 하얗게 되고 콘솔에 `Uncaught TypeError: Cannot read properties of undefined (reading 'toLocaleString')` | `<ProductCard>` 에 `price` 를 안 넘김(또는 철자가 다름, `prise`) | `price={product.price}` 확인 |
| 브라우저에 빨간 오류 화면: `Failed to resolve import "./data/product.json" from "src/App.tsx". Does the file exist?` | 파일 이름·경로 오타 (`products` 의 `s`) | `src/data/products.json` 이 있는지, 철자 확인 |
| 콘솔 경고 `Each child in a list should have a unique "key" prop.` | `map` 안의 `<ProductCard>` 에 `key` 빠짐 | `key={product.id}` |
| `disabled` 인데 흐리게만 보이고 클릭이 됨 | `disabled:opacity-40` 만 쓰고 `{...rest}` 를 `<button>` 에 안 넘김 | Step 5의 `{...rest}` (`<button ... {...rest}>`) |
| primary와 secondary 버튼 높이가 2px 다름 | secondary에만 `border` 가 있음 | 공통 `border` + primary는 `border-transparent` |
| 넓은 화면에서도 카드가 1열 | `sm:grid-cols-2` 의 접두사 오타, 또는 `grid` 를 빠뜨림 | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` |
| Figma: `ghost` 변형을 세트에 넣었더니 속성 값이 이상하게 묶임 | 레이어 이름의 슬래시 개수가 다른 변형과 다름 | `Button/ghost/md/false` 처럼 슬래시 3개로 맞추기 (F04 💥 일부러 틀려 보기) |
| Figma: 인스턴스 오른쪽 사이드바에 `label`·`showIcon` 같은 손잡이가 안 보임 | 세트가 아니라 일반 프레임을 놓았거나, 일부 변형의 레이어에 속성을 연결 안 함 | Assets 탭의 `Button` 을 다시 끌어오기. 8변형 모두 연결됐는지 F04 🎨 Figma 5~7로 확인 |
| Figma: `Screens` 에 `list-mobile` 이 안 보임 | F06 프레임 이름을 바꿨거나 F06을 못 함 | F06 완성 기준표대로 이름 확인(`list-mobile`·`list-tablet`·`list-desktop`). 없으면 6절 표만 보고 진행 |
| Figma: Inspect 패널에 **Add a dev resource link** 가 안 보임 | Dev Mode가 아니라 디자인 모드임, 또는 파일이 Education 팀이 아닌 곳에 있음 | `Shift + D` 로 Dev Mode 켜기. 그래도 없으면 강사에게 |
| Dev resource 링크를 눌렀더니 GitHub `404` 화면 | 주소를 잘못 복사함, 또는 저장소가 Private인데 그 브라우저에서 GitHub에 로그인이 안 됐거나 권한이 없는 사람이 엶 | GitHub에서 파일을 다시 열어 주소 복사. 저장소 **Settings** 에서 공개 여부 확인(오늘은 Public) |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] Figma Variant 속성과 값 이름을 React prop 이름과 유니언 타입 값으로 그대로 옮길 수 있다
- [ ] `interface ButtonProps extends ComponentProps<'button'>` 이 하는 일을 말할 수 있고, Figma Make·AI가 만든 컴포넌트에서 같은 모양을 찾을 수 있다
- [ ] Button의 Text 속성 `label` 은 `children`, ProductCard의 Text 속성은 같은 이름의 props, Boolean 속성은 조건부 렌더링이라는 걸 설명할 수 있다
- [ ] 클래스 이름을 이어 붙이지 않고 객체에서 고르는 이유를 말할 수 있다
- [ ] `disabled` 를 모양(`disabled:opacity-40`)과 동작(`{...rest}` 로 진짜 버튼에 전달) 두 곳에 모두 적용할 수 있다
- [ ] 모바일 먼저 + `sm:`/`md:`/`lg:` 로 F06의 `list-mobile`·`list-desktop` 프레임을 코드 하나로 옮길 수 있다
- [ ] Figma 컴포넌트에 Dev resource로 GitHub 코드 링크를 붙일 수 있다 (오늘 작업 커밋하기 끝)

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 강사 설명 총 2분 · 훈련생 실습 총 10분 (합계 12분)

⏱ 바로 아래 본문 — 훈련생 실습 6분

오늘은 새 프로젝트(`figma-day26`)를 만들었으니 **새 저장소**로 올립니다. (프로젝트 폴더 하나 = 저장소 하나)

1. `figma-day26` 폴더의 터미널에서 저장소를 만들고 첫 커밋을 합니다. (Vite가 만든 `.gitignore` 에 `node_modules` 가 이미 들어 있어서 함께 올라가지 않아요.)

```bash
git init
git add .
git commit -m "feat: Button·ProductCard 컴포넌트와 반응형 상품 목록 구현"
```

2. GitHub에서 **New repository** 로 `figma-day26` 저장소를 **Public**(공개)으로 만듭니다. 이때 **Add a README file 은 끄고** 만드세요(빈 저장소여야 충돌 없이 올라가요). Public이어야 아래 Figma 링크를 누가 눌러도 코드가 열려요.
3. 만든 저장소 주소를 복사해 연결하고 올립니다. `<내아이디>` 는 내 GitHub 아이디로 바꿔요.

```bash
git branch -M main
git remote add origin https://github.com/<내아이디>/figma-day26.git
git push -u origin main
```

- `git branch -M main` 은 기본 가지 이름을 `main` 으로 맞추는 줄이에요. 이미 `main` 이면 쳐도 아무 일도 안 일어나요.
- 이후 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "feat: …"` → `git push` 만 하면 돼요. 메시지 앞에는 `feat:`(기능), `fix:`(버그 수정), `style:`(모양), `docs:`(문서) 중 하나를 붙여요.

### 🔗 Figma ↔ GitHub 연결하기 — Dev resource

⏱ 강사 설명 2분 · 훈련생 실습 4분

코드가 GitHub에 올라갔으니, 이제 Figma 컴포넌트에 **"이 버튼의 코드는 여기 있어요"** 라는 링크를 붙여 둘 수 있어요. 개발자가 시안에서 버튼을 클릭하면 바로 코드로 갈 수 있게요. Figma는 이것을 **Dev resource**(개발 자료 링크)라고 불러요. (Education·Professional 이상 플랜 기능)

1. GitHub의 `figma-day26` 저장소에서 `src` → `components` → `Button.tsx` 를 열고, 브라우저 주소창의 주소를 **복사**합니다.
2. Figma에서 `my-shop-design` 파일의 `Components` 페이지를 열고 `Shift + D` 로 **Dev Mode**를 켭니다.
3. 캔버스에서 `Button` 컴포넌트 세트(보라색 점선 상자)를 클릭합니다.
4. 오른쪽 **Inspect** 패널에서 **Layer options** → **Add a dev resource link** 를 누르고, 나타난 입력 칸에 주소를 붙여 넣고 `Enter`. (버튼 위치와 이름은 Figma 화면 버전에 따라 조금 다를 수 있어요.)
5. 확인: 붙인 링크를 클릭하면 GitHub의 `Button.tsx` 가 열려요. 그다음 `Button` **인스턴스**(메인 `ProductCard` 안의 버튼, `Screens` 페이지 카드 안의 버튼 등)를 클릭해 같은 링크가 보이는지 확인하세요. Figma 공식 도움말에 따르면 **메인 컴포넌트**에 붙인 링크는 그 인스턴스들이 이어받아요. 인스턴스에서 링크가 안 보이면, 세트 안의 변형(예: `primary / md / false`)을 하나 클릭해 같은 방법으로 붙이고 그 변형의 인스턴스에서 다시 확인하세요.

6. 같은 방법으로 메인 `ProductCard` 에 GitHub의 `src/components/ProductCard.tsx` 주소를 붙여 보세요. Figma 이름과 파일 이름이 같아서 어느 파일을 붙일지 헷갈리지 않아요.

> 💡 링크를 지우려면 Inspect 패널에서 링크 옆 **Additional options** → **Delete link**.

> 💡 **현업에서는 Code Connect** 라는 기능도 써요. Figma 컴포넌트를 실제 코드와 연결해 두면, Dev Mode에서 버튼을 클릭했을 때 Inspect 패널에 `<Button variant="primary">` 처럼 **이 프로젝트에서 실제로 쓰는 코드**가 보여요. 팀 라이브러리 게시가 필요하고, 실제 코드 조각까지 보이게 하려면 명령줄 도구(CLI) 설정도 필요해서 수업에서는 하지 않고, 같은 생각을 Dev resource로 경험해 봤어요. 또 Figma 개발자 문서 기준으로 Code Connect 는 **Organization·Enterprise 플랜**의 Full 또는 Dev 좌석에서만 쓸 수 있어요(2026-11 확인). 수업에서 쓰는 Education 플랜에서 되는지는 확인하지 못했으니, 회사에 가면 팀 플랜부터 확인하세요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

이제 혼자서 F 단원에서 만든 Figma 시안을 컴포넌트 단위 코드로 옮길 수 있어요.
다음 시간(R01)에는 JS 인터랙션 시간에 만든 모바일 메뉴·모달·슬라이드를 **React 컴포넌트**로 다시 만들고, 키보드·화면 낭독기로도 쓸 수 있게 다듬어요. 팀 리허설(R06)과 프로젝트에서는 Day 27에서 배운 브랜치·PR로 한 저장소를 나눠 쓰면서, 팀별로 오늘처럼 **디자인 토큰 + 공통 컴포넌트**를 먼저 정의하게 돼요.
