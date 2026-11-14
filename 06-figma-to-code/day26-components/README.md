# Day 26. Figma → 코드 ② 컴포넌트·Variants → React props, 반응형 화면

> Figma의 **컴포넌트 세트**(Variants)와 React의 **컴포넌트 + props** 는 쌍둥이예요.
> 오늘은 Figma에서 `Button` 을 Variants로 만들고, 같은 속성 이름을 React props로 옮긴 다음, 모바일·데스크톱 두 프레임을 반응형 코드 하나로 만듭니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] Figma 컴포넌트의 Variant·Text 속성을 React props(`variant`, `size`, `disabled`, `children`)로 옮길 수 있다.
- [ ] props 값에 따라 Tailwind 클래스를 고르는 객체(`variantClasses`)를 만들 수 있다.
- [ ] Figma의 모바일·데스크톱 프레임 차이를 `sm:`, `md:`, `lg:` 반응형 클래스로 옮길 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| Main component (메인 컴포넌트) | Figma에서 원본이 되는 컴포넌트. 고치면 모든 인스턴스가 바뀐다 |
| Instance (인스턴스) | 메인 컴포넌트를 복사해 쓰는 것. React에서 `<Button />` 을 쓰는 것과 같다 |
| Component set (컴포넌트 세트) | 여러 Variant를 하나로 묶은 보라색 점선 상자 |
| Variant (배리언트) | 한 컴포넌트의 여러 모양. 예: primary / secondary |
| Component property (컴포넌트 속성) | 인스턴스에서 바꿀 수 있게 열어 둔 값. 공식 도움말 기준 Variant·Text·Boolean·Instance swap·Slot 다섯 종류가 있고, 오늘은 주요 4종(Slot 빼고)을 다룬다 |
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

### A. 오늘의 대응표 — 이것만 기억해도 반은 끝
| Figma | React |
|---|---|
| Main component `Button` | `function Button() { … }` (컴포넌트 정의) |
| Instance (Assets에서 끌어다 놓기) | `<Button>…</Button>` (컴포넌트 사용) |
| Variant 속성 `variant` = primary / secondary | prop `variant="primary"` / `"secondary"` |
| Variant 속성 `size` = md / sm | prop `size="md"` / `"sm"` |
| Variant 속성 `disabled` = false / true | prop `disabled` (참/거짓) → HTML `disabled` 속성 |
| Text 속성 `label` | `children` (태그 사이의 글자) |
| Boolean 속성 (레이어 보이기/숨기기) | `{showIcon && …}` 조건부 렌더링 (Day 14) |
| Instance swap 속성 (안에 든 아이콘 바꾸기) | 요소를 prop으로 넘기기 (도전 과제) |
| 속성의 기본값 | 매개변수 기본값 `variant = 'primary'` |
| 인스턴스 크기 설정 (예: 인스턴스 Width를 Fill container로) | 크기용 prop (예: `fullWidth` → `w-full`) — 실습 과제에서 |
| 메인 컴포넌트를 고치면 인스턴스 전부 바뀜 | `Button.jsx` 를 고치면 모든 `<Button>` 이 바뀜 |

### B. 플랜 확인
오늘 쓰는 **컴포넌트, Variants, Component properties** 는 Figma 공식 도움말 기준 **모든 플랜(무료 Starter 포함)** 에서 됩니다. (라이브러리로 **게시**하는 것은 무료 Starter에서는 안 되고 Professional 등급부터 돼요. 우리 Education 플랜은 Professional 등급이지만, 오늘은 한 파일 안에서만 쓰니 게시는 하지 않아요.) 값은 Day 25처럼 **Dev Mode**(`Shift + D`)의 Inspect 패널에서 읽어요. Dev Mode가 안 되면 Day 25의 "방법 ② 오른쪽 사이드바에서 읽기"를 씁니다.

### C. Figma 준비
1. Day 25에서 만든 `figma-to-code` 파일을 엽니다. (변수와 텍스트 스타일이 이 파일에 있어서 같은 파일을 써야 해요.)
2. 왼쪽 **Pages** 옆 **+** 로 페이지를 추가하고 이름을 `Day 26` 으로 바꿉니다.
3. `Day 25` 페이지의 `ProductCard` 를 선택해 복사(`Ctrl + C`)하고 `Day 26` 페이지에 붙여 넣습니다(`Ctrl + V`). 4절에서 써요.

### D. 코드 프로젝트 만들기
Day 25와 같은 순서예요. 수업 폴더에서 칩니다.

> ⚠️ 이 폴더가 **이미 Git 저장소 안**(예: Day 09에 `git init` 한 `js-practice` 안)이면 안 돼요. 오늘 만들 프로젝트가 자기만의 저장소를 갖도록, 바탕화면이나 `react-basic`처럼 Git 저장소가 아닌 폴더에서 시작하세요.

```bash
npm create vite@latest figma-day26 -- --template react
cd figma-day26
npm install
npm install tailwindcss @tailwindcss/vite
```

VS Code **File → Open Folder…** 로 `figma-day26` 을 열고 정리합니다.
1. `src/App.css` 를 지웁니다.
2. `vite.config.js` 를 Day 25 Step 6처럼 고칩니다(`import tailwindcss from '@tailwindcss/vite';` 추가, `plugins` 에 `tailwindcss()` 추가).
3. `index.html` 을 Day 25 준비하기 D-5처럼 고칩니다(`lang="ko"`, 글꼴 세 줄, 제목 `Day 26 컴포넌트`).
4. `src/components/` 폴더와 `src/data/` 폴더를 새로 만듭니다.
5. 강의 자료 `docs/shared/products.json` 을 `src/data/` 폴더에 **복사**합니다(Day 14·16에서 쓴 그 상품 데이터, 내용은 바꾸지 않아요).
6. 상품 사진을 넣습니다. 프로젝트 맨 위의 `public` 폴더 안에 `images` 폴더를 만들고(`public` 폴더가 없으면 `src`와 같은 높이에 먼저 만드세요), 강의 자료 `docs/shared/images/` 의 상품 사진 8개(`shirt.png` `knit.png` `denim.png` `chino.png` `sneakers.png` `loafer.png` `crossbag.png` `tote.png`)를 **복사**합니다. `products.json` 의 `image` 값 `/images/shirt.png` 가 바로 이 파일을 가리켜요.

```
figma-day26/
├─ public/
│  └─ images/          ← 상품 사진 8장 (shirt.png ... tote.png)
└─ src/
   ├─ components/      ← 오늘 만들 컴포넌트
   ├─ data/
   │  └─ products.json ← docs/shared 에서 복사
   ├─ App.jsx
   ├─ index.css
   └─ main.jsx
```

---

## 1. 토큰 가져오기

### ✍️ 따라 치기 — Step 1. 토큰과 Tailwind 준비하기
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

3. `src/App.jsx` 를 아래로 바꾸고 `npm run dev` 로 켭니다.

```jsx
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
연회색 배경에 파란 굵은 글씨 `토큰 연결 완료` 가 보이면 성공! (`text-primary` 가 파랗게 나오면 토큰이 연결된 거예요.)

### 한 줄씩 뜯어보기
| 클래스 | 뜻 |
|---|---|
| `mx-auto max-w-6xl` | 가운데 정렬 + 최대 너비 72rem(1152px). 넓은 화면에서 내용이 너무 퍼지지 않게 |
| `p-md lg:p-lg` | 안쪽 여백 16px, 1024px 이상에서는 24px (8절에서 자세히) |

---

## 2. Figma에서 Button 컴포넌트 세트 만들기

### 개념 이해
Figma에서 버튼을 화면마다 따로 그리면, 색 하나 바꿀 때 전부 찾아다녀야 하죠. 그래서 **컴포넌트**로 만들고 **Variants** 로 모양을 묶어요. 오늘 버튼은 속성 3개, 모두 2가지씩이라 **2 × 2 × 2 = 8가지** 모양이 있어요.

| variant | size | disabled |
|---|---|---|
| primary / secondary | md / sm | false / true |

| 모양 | 값 |
|---|---|
| primary | Fill `color/primary`, Stroke 1 `color/primary` **불투명도 0%**(투명 — 높이 맞추기용), 글자 `color/on-primary` |
| secondary | Fill `color/surface`, Stroke 1 `color/primary` (불투명도 100%), 글자 `color/primary` |
| md | Padding 위아래 `space/sm`·좌우 `space/md`, 글자 스타일 **Label** |
| sm | Padding 위아래 `space/xs`·좌우 `space/sm`, 글자 스타일 **Caption** |
| disabled = true | 레이어 Opacity(불투명도) **40%** |
| 공통 | Horizontal Auto layout, Hug contents, 모서리 `radius/md` |

### 🎨 Figma 1. 첫 번째 버튼을 컴포넌트로
1. `Day 26` 페이지 빈 곳에 텍스트 `버튼` 을 쓰고 `Shift + A` 로 감쌉니다.
2. 위 표대로 primary · md 모양을 만듭니다(Fill, Stroke, 글자색, Padding, 글자 스타일 Label, 모서리).
   > 💡 왜 안 보이는 Stroke를 넣을까요? Figma auto layout은 기본 설정에서 **안쪽(Inside) Stroke 두께도 크기에 넣어 계산해요**(Figma 공식 도움말 "Strokes in layout"). secondary에만 Stroke 1을 주면 secondary가 위아래·좌우로 2px씩 커져요. 그래서 primary에도 같은 두께의 **투명한** Stroke를 줘서 크기를 맞춰요. 코드의 `border-transparent` 와 똑같은 생각이에요(Step 3).
3. 감싼 프레임을 선택하고 컴포넌트로 만듭니다: 오른쪽 사이드바의 **Create component**, 또는 단축키 `Ctrl + Alt + K` (Mac은 `Option + Command + K`).
4. 레이어 이름을 `Button/primary/md/false` 로 바꿉니다. (슬래시 `/` 로 나눈 각 칸이 나중에 속성 값이 돼요.)

### 🎨 Figma 2. 나머지 7개 만들기
1. 컴포넌트를 선택하고 `Ctrl + D` 로 복제 → 이름 `Button/secondary/md/false` → 표대로 secondary 모양으로 바꿉니다.
2. 두 개를 함께 선택해 `Ctrl + D` → 복제된 두 개의 이름 끝을 `…/sm/false` 로 바꾸고, Padding과 글자 스타일을 sm 값으로.
3. 지금까지 4개를 모두 선택해 `Ctrl + D` → 복제된 4개 이름 끝을 `…/true` 로 바꾸고, 오른쪽 사이드바 **Appearance** 의 Opacity를 `40%` 로.
4. 8개의 이름이 모두 `Button/○/○/○` 처럼 **슬래시 개수가 같아야** 해요. Layers 패널에서 확인하세요.

### 🎨 Figma 3. Variants로 묶고 속성 이름 정하기
1. 8개 컴포넌트를 모두 선택 → 오른쪽 사이드바 **Combine as variants**. 보라색 점선 상자(컴포넌트 세트)로 묶여요.
2. 컴포넌트 세트를 선택하면 오른쪽 사이드바 **Properties** 에 속성 3개가 보여요. Figma가 붙인 이름(`Variant`, `Property 2`, `Property 3` 등)을 **더블클릭**해서 `variant`, `size`, `disabled` 로 바꾸고 Enter.
3. 값 이름(`primary`, `md`, `false` …)이 슬래시로 나눈 이름대로 들어갔는지 확인합니다.

### 🎨 Figma 4. Text 속성 label 만들기
1. 컴포넌트 세트를 선택한 채로 **Properties** 옆 **+** → **Text** 를 고릅니다.
2. **Create component property** 창에서 이름 `label`, 기본값 `버튼` → **Create property**.
3. 세트 안의 글자 레이어 8개를 모두 선택합니다. 캔버스에서는 안쪽 레이어가 잘 안 잡히니, 왼쪽 **Layers** 패널에서 첫 글자 레이어를 클릭하고 나머지는 `Ctrl`(Mac은 `⌘`) + 클릭으로 하나씩 더해요.
4. 오른쪽 사이드바 글자 영역에서 **속성 연결 아이콘**(마우스를 올리면 **Apply variable/property** 같은 이름이 보여요)을 눌러 `label` 을 고릅니다. 연결되면 보라색 이름표(pill)가 보여요. (아이콘 위치와 이름은 Figma 버전에 따라 조금 다를 수 있어요.)

### 🔍 결과 확인
왼쪽 **Assets** 탭에서 `Button` 을 캔버스로 끌어다 놓으세요(이게 **인스턴스**). 인스턴스를 선택하면 오른쪽 사이드바에 `variant`, `size`, `disabled`, `label` 이 나오고, 드롭다운과 글자 칸으로 모양과 글자를 바꿀 수 있으면 성공!

### 🔧 바꿔보기
메인 컴포넌트 중 `primary / md / false` 의 모서리를 `radius/lg` 로 바꿔 보세요. 끌어다 놓은 인스턴스 중 같은 모양인 것이 **함께** 바뀌어요. 확인했으면 `radius/md` 로 되돌려 두세요.

---

## 3. Button을 React 컴포넌트로

### ✍️ 따라 치기 — Step 2. Button 뼈대 — Text 속성은 children으로
`src/components/Button.jsx` 를 새로 만들어 칩니다. 지금은 primary · md 한 모양만 있어요.

```jsx
function Button({ children }) {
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

`src/App.jsx` 를 아래로 바꿉니다. (`<p>토큰 연결 완료</p>` 자리에 버튼 견본 영역이 들어가요.)

```jsx
import Button from './components/Button.jsx';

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
파란 버튼 `기본 버튼` 이 보이면 성공! Figma에서 인스턴스의 `label` 칸에 글자를 쓴 것처럼, 태그 사이에 쓴 글자가 버튼 글자가 됐어요.

### 한 줄씩 뜯어보기
| 코드 | Figma에서는 |
|---|---|
| `function Button(…)` | 메인 컴포넌트 |
| `<Button>기본 버튼</Button>` | 인스턴스를 놓고 `label` 에 `기본 버튼` 입력 |
| `{ children }` | Text 속성 `label` — 태그 사이의 내용이 `children` 으로 들어와요 (Day 12) |
| `type="button"` | 폼 안에서도 "제출" 버튼으로 동작하지 않게 (Day 06 기본 동작) |
| `border border-transparent` | 투명한 1px 테두리. 이유는 Step 3에서 |

### ✍️ 따라 치기 — Step 3. variant prop — Variant 속성 옮기기
`Button.jsx` **맨 위**(`function Button` 위)에 객체를 추가합니다. Figma의 값 이름(`primary`, `secondary`)을 **그대로 키 이름**으로 써요.

```jsx
const variantClasses = {
  primary: 'border-transparent bg-primary text-on-primary',
  secondary: 'border-primary bg-surface text-primary',
};

```

그리고 `function Button` 부분을 아래처럼 고칩니다. 바뀐 곳은 두 군데예요.

```jsx
function Button({ variant = 'primary', children }) {              // ← variant 추가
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

`App.jsx` 의 `<Button>기본 버튼</Button>` **바로 아래**에 한 줄 추가합니다.

```jsx
          <Button variant="secondary">보조 버튼</Button>
```

### 🔍 결과 확인
파란 `기본 버튼` 옆에 흰 바탕·파란 테두리의 `보조 버튼` 이 보이면 성공! 두 버튼의 **높이가 같은지**도 보세요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `const variantClasses = { … }` | Figma 값 이름 → Tailwind 클래스 묶음 표 (Day 04 객체) |
| `variant = 'primary'` | 기본값. `<Button>` 처럼 `variant` 를 안 쓰면 primary — Figma에서 인스턴스를 처음 놓았을 때의 값 |
| `` className={`…`} `` | 백틱 문자열(Day 03 템플릿 리터럴)로 클래스를 이어 붙여요 |
| `variantClasses[variant]` | 대괄호로 객체의 값 꺼내기. `variant` 가 `'secondary'` 면 `'border-primary bg-surface text-primary'` |
| `border` + `border-transparent` | 모든 버튼이 1px 테두리를 갖고 primary만 투명하게. CSS `border` 는 버튼 크기를 키워요(Figma auto layout의 안쪽 Stroke도 기본 설정에서 똑같이 크기에 들어가요). 그래서 primary도 투명한 1px 테두리를 줘야 두 버튼 높이가 같아요 — Figma에서 primary에 불투명도 0% Stroke를 준 것과 같은 짝이에요 |

### 💡 왜 객체로 클래스를 고를까?
`` `bg-${variant}` `` 처럼 글자를 **이어 붙여 클래스 이름을 만들면 안 돼요.** Tailwind 공식 문서에 따르면 Tailwind는 파일을 **글자 그대로** 읽어서 클래스를 찾기 때문에, 이어 붙여서 만든 이름은 못 찾고 CSS도 안 만들어요. 그래서 **클래스 이름을 통째로 적어 둔 객체**에서 골라 쓰는 거예요. 이 방식은 Figma의 Variant 표와 모양도 비슷해서 읽기 쉬워요.

### 💥 일부러 틀려 보기
`App.jsx` 에 `<Button variant="tertiary">세 번째</Button>` 을 추가해 보세요.

### 🤔 예상해 보기
화면에 어떻게 보일까요? 오류가 날까요? 먼저 적어 본 다음 저장하세요.
<details>
<summary>정답 보기</summary>

**오류는 안 나고**, 배경이 없는 버튼이 보여요. 테두리는 남는데(`border` 는 공통 클래스라서) 색을 정해 주는 클래스가 없어서 **글자색(검정) 테두리**가 생겨요. `variantClasses['tertiary']` 는 객체에 없어서 `undefined` 가 되고, 클래스 자리에 `undefined` 라는 글자가 들어가요. F12 → Elements에서 버튼을 보면 `class="… undefined …"` 가 보여요. Figma엔 없는 값을 넘기면 이렇게 조용히 망가지니, **Figma 값 이름과 똑같이** 쓰는 게 중요해요. 확인했으면 이 줄은 지우세요.
</details>

### ✍️ 따라 치기 — Step 4. size prop 더하기
`Button.jsx` 의 `variantClasses` 객체 **바로 아래**에 추가합니다.

```jsx
const sizeClasses = {
  sm: 'px-sm py-xs text-caption',
  md: 'px-md py-sm text-label',
};

```

`function Button` 의 두 곳을 고칩니다.

```jsx
function Button({ variant = 'primary', size = 'md', children }) {   // ← size 추가
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]}`}  // ← 끝부분 바뀜
    >
```

`App.jsx` 의 `보조 버튼` 줄 **아래**에 두 줄 추가합니다.

```jsx
          <Button size="sm">작은 버튼</Button>
          <Button variant="secondary" size="sm">작은 보조 버튼</Button>
```

### 🔍 결과 확인
버튼 4개가 보이고, 뒤의 두 개가 작으면 성공! Figma 인스턴스에서 `variant` 와 `size` 를 **따로따로** 고를 수 있던 것처럼, props도 따로따로 넘겨요.

### 🔧 바꿔보기
`App.jsx` 의 `<Button size="sm">작은 버튼</Button>` 에서 `size="sm"` 을 지워 보세요. 어떤 크기가 될까요? → 기본값 `md` 가 돼서 `기본 버튼` 과 같은 크기. 확인했으면 되돌려 두세요.

### ✍️ 따라 치기 — Step 5. disabled prop — 상태 속성 옮기기
`function Button` 전체를 아래처럼 고칩니다. 바뀐 곳에 `←` 표시가 있어요.

```jsx
function Button({ variant = 'primary', size = 'md', disabled = false, onClick, children }) {  // ← disabled, onClick 추가
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md border font-bold ${variantClasses[variant]} ${sizeClasses[size]} disabled:cursor-not-allowed disabled:opacity-40`}  // ← 끝에 두 개 추가
      disabled={disabled}  // ← 추가
      onClick={onClick}    // ← 추가
    >
      {children}
    </button>
  );
}
```

`App.jsx` 의 `작은 보조 버튼` 줄 **아래**에 추가합니다.

```jsx
          <Button disabled>못 누르는 버튼</Button>
```

### 🔍 결과 확인
마지막 버튼이 흐리게(40%) 보이고, 마우스를 올리면 커서가 🚫 모양이 되면 성공!

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `disabled = false` | 기본은 누를 수 있음 — Figma `disabled=false` 가 기본값인 것과 같아요 |
| `<Button disabled>` | 값 없이 이름만 쓰면 `disabled={true}` 와 같아요 |
| `disabled={disabled}` | 진짜 HTML 버튼에 "누를 수 없음"을 전달. 이게 있어야 **클릭도 막혀요** (흐리게만 하면 눌려요) |
| `disabled:opacity-40` | `disabled` 상태일 때만 Opacity 40% — Figma에서 만든 값 그대로 |
| `onClick={onClick}` | 밖에서 받은 클릭 함수를 진짜 버튼에 연결 (Step 9에서 씀) |

### 💡 Figma 컴포넌트와 다른 점
Figma의 `disabled=true` 는 **모양만** 바꾼 거예요. 코드에서는 모양(`disabled:opacity-40`)과 **동작**(`disabled={disabled}`)을 둘 다 챙겨야 해요. 디자인 인수인계 때 "이 상태에서는 무엇이 안 되나요?"를 같이 적어 두면 좋아요.

---

## 4. Card 컴포넌트에 Button 인스턴스 넣기

### 🎨 Figma 5. Card 컴포넌트 만들기
1. `Day 26` 페이지에 붙여 넣은 `ProductCard` 에서 `button` 프레임을 지웁니다.
2. 왼쪽 **Assets** 탭에서 `Button` 을 끌어다 `footer` 안 가격 오른쪽에 놓고, 인스턴스 속성을 `variant` primary · `size` sm · `label` `담기` 로 고릅니다.
3. 설명 글자(`가볍고 시원한…`)는 지웁니다. (상품 데이터에 설명이 없어서 오늘 카드에는 쓰지 않아요.)
4. `ProductCard` 를 선택 → **Create component**(`Ctrl + Alt + K`) → 이름을 `Card` 로 바꿉니다.
5. (선택) Figma 4처럼 Text 속성 `name`, `category`, `price` 를 만들어 각 글자 레이어에 연결해 보세요.

### ✍️ 따라 치기 — Step 6. Card 컴포넌트 — 인스턴스 넣기
`src/components/Card.jsx` 를 새로 만들어 칩니다. 먼저 바깥 틀과 사진·글자예요(Day 25 `TailwindCard` 와 거의 같아요).

> ⚠️ 이 Step은 **두 조각을 다 친 뒤에** 저장하세요. 첫 조각만 치고 저장하면 태그가 닫히지 않아 브라우저에 빨간 오류 화면이 나와요. 두 번째 조각까지 치고 저장하면 사라지니 걱정하지 마세요(정상이에요).

```jsx
import Button from './Button.jsx';

function Card({ name, category, price, image }) {
  return (
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img className="block h-40 w-full rounded-md bg-background object-cover" src={image} alt={name} />
      <span className="self-start rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
        {category}
      </span>
      <h2 className="text-title font-bold">{name}</h2>
```

이어서 가격 줄과 닫는 부분을 칩니다.

```jsx
      <div className="flex items-center gap-sm">
        <strong className="flex-1 text-title">{price.toLocaleString('ko-KR')}원</strong>
        <Button size="sm">담기</Button>
      </div>
    </article>
  );
}

export default Card;
```

`App.jsx` 맨 위 `import Button …` 줄 **아래**에 한 줄 추가합니다.

```jsx
import Card from './components/Card.jsx';
```

`App.jsx` 의 버튼 견본 `</section>` **바로 아래**에 추가합니다.

```jsx
        <section className="grid grid-cols-1 gap-md">
          <Card name="린넨 셔츠" category="상의" price={39000} image="/images/shirt.png" />
        </section>
```

### 🔍 결과 확인
버튼 견본 아래에 카드 한 장이 **화면 너비만큼 넓게** 보이면 성공! (Day 25 카드의 `w-80` 을 뺐기 때문이에요. 이유는 8절에서.)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `import Button from './Button.jsx';` | 같은 `components` 폴더 안이라 `./` |
| `<Button size="sm">담기</Button>` | Figma에서 Card 안에 Button **인스턴스**를 넣고 속성을 고른 것 |
| `price={39000}` | 숫자는 따옴표 없이 중괄호로 (Day 12) |
| `price.toLocaleString('ko-KR')` | `39000` → `'39,000'` 처럼 세 자리마다 쉼표를 넣은 글자로 |

### 🔧 바꿔보기
`Button.jsx` 의 `sizeClasses` 에서 `sm` 값의 `text-caption` 을 `text-label` 로 고쳐 보세요. 견본의 작은 버튼 **과** 카드 안의 `담기` 가 함께 커져요. 메인 컴포넌트를 고치면 인스턴스가 다 바뀌는 것과 같아요. 확인했으면 되돌려 두세요.

---

## 5. 데이터로 카드 여러 장

### ✍️ 따라 치기 — Step 7. 데이터로 카드 여러 장 그리기
`App.jsx` 맨 위 `import` 줄들 **맨 위**에 추가합니다.

```jsx
import products from './data/products.json';
```

`<section className="grid grid-cols-1 gap-md">` 안의 `<Card name="린넨 셔츠" … />` 한 줄을 **지우고** 아래로 바꿉니다.

```jsx
          {products.map((product) => (
            <Card
              key={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              image={product.image}
            />
          ))}
```

### 🔍 결과 확인
카드 8장이 한 줄에 하나씩 쌓이면 성공!

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `import products from './data/products.json';` | Vite에서는 JSON 파일을 `import` 하면 바로 배열로 들어와요. (Day 16처럼 `fetch` 해도 되지만, 프로젝트 안의 파일이면 이게 더 간단해요) |
| `products.map(…)` | 배열 → 카드 목록 (Day 14) |
| `key={product.id}` | 목록마다 겹치지 않는 값 (Day 14) |

---

## 6. 반응형 — 프레임 두 개를 코드 하나로

### 개념 이해
Figma에서는 **화면 크기마다 프레임을 따로** 그려요. 코드에서는 **파일 하나**에 "이 너비 이상이면 이렇게"를 적어요.

| Figma | 코드 (Tailwind) |
|---|---|
| Mobile 프레임 (375) | 접두사 **없는** 클래스 — 모바일이 기본 |
| Desktop 프레임 (1280) | `sm:` `md:` `lg:` 접두사 클래스 — 그 너비 **이상**에서만 |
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
`App.jsx` 카드 목록 `<section>` 의 `className` 에서 `grid-cols-1` 을 `grid-cols-2` 로 고치고 저장하세요.

```jsx
        <section className="grid grid-cols-2 gap-md">
```

카드가 2열로 나란히 서요. 창을 아주 좁혀도 **계속 2열**이에요(접두사가 없으니 모든 너비에 적용). 확인했으면 `grid-cols-1` 로 되돌리세요. 아래 Step 8에서 너비마다 다르게 바꿉니다.

### 🔧 바꿔보기
같은 자리를 `grid-cols-4` 로 고쳐 보세요. 카드가 열 4개에 나눠 들어가고, 8장이라 딱 두 줄이 돼요. 확인했으면 `grid-cols-1` 로 되돌리세요.

Tailwind 기본 브레이크포인트 (공식 문서):

| 접두사 | 최소 너비 |
|---|---|
| `sm:` | 640px (40rem) |
| `md:` | 768px (48rem) |
| `lg:` | 1024px (64rem) |
| `xl:` | 1280px (80rem) |

> 💡 `sm:` 을 "작은 화면용"으로 읽으면 헷갈려요. **"sm 너비(640px) 이상부터"** 라고 읽으세요.

### 🎨 Figma 6. 모바일·데스크톱 프레임
1. 프레임 도구(`F`)로 프레임을 그리고 W `1280` 으로 맞춘 뒤 이름을 `Desktop` 으로. `Shift + A` → Vertical, Padding `space/lg`, Gap `space/lg`, Fill `color/background`.
2. 안에 헤더 프레임: 텍스트 `오늘의 상품`(Title) 과 `장바구니 0개`(Body, `color/text-muted`) → `Shift + A` → Horizontal, Width Fill container, Gap **Auto**(양 끝 정렬), Fill `color/surface`.
3. 헤더 아래에 `Card` 인스턴스 3개를 놓고 함께 선택 → `Shift + A` → 방향을 **Grid** 로 고르고, 오른쪽 사이드바의 격자 설정에서 **열(column) 3개**, Gap `space/lg`. 각 카드 인스턴스의 Width를 **Fill container** 로 합니다.
4. `Desktop` 프레임을 복제(`Ctrl + D`)하고 이름을 `Mobile`, W를 `375` 로. 헤더 방향을 **Vertical** 로, 격자를 **열 1개**, Gap `space/md` 로 바꿉니다.

> 💡 Auto layout의 Grid 흐름은 비교적 새 기능이에요(공식 도움말에 **베타(open beta)** 로 소개된 적이 있어요). 그래서 화면 이름이나 동작이 조금 다를 수 있어요. 잘 안 되면 카드 목록을 **Vertical**(모바일) / **Horizontal + Wrap**(데스크톱)으로 만들어도 괜찮아요. 코드에서는 둘 다 CSS Grid로 옮깁니다.

### ✍️ 따라 치기 — Step 8. 반응형 격자 — 프레임 두 개를 코드 하나로
`App.jsx` 에서 카드 목록 `<section>` 의 `className` 을 고칩니다.

```jsx
        <section className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-lg">  {/* ← 바뀜 */}
```

`<div className="min-h-screen">` **바로 아래**(`<main` 위)에 헤더를 추가합니다.

```jsx
      <header className="flex flex-col gap-xs border-b border-border bg-surface p-md md:flex-row md:items-center md:justify-between md:px-lg">
        <h1 className="text-title font-bold">오늘의 상품</h1>
        <p className="text-body text-text-muted">장바구니 0개</p>
      </header>
```

### 🤔 예상해 보기
브라우저 창 너비가 **800px** 일 때 카드는 한 줄에 몇 장일까요? 헤더의 제목과 `장바구니 0개` 는 위아래일까요, 좌우일까요? 먼저 적어 보세요.

### 🔍 결과 확인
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
| 클래스 | 뜻 |
|---|---|
| `grid grid-cols-1` | CSS Grid, 1열 (모바일 프레임) |
| `sm:grid-cols-2` | 640px 이상이면 2열 |
| `lg:grid-cols-3 lg:gap-lg` | 1024px 이상이면 3열, 간격 24px (데스크톱 프레임) |
| `flex-col md:flex-row` | 모바일은 세로로 쌓기, 768px 이상은 가로로 |
| `md:items-center md:justify-between` | 768px 이상에서 세로 가운데 + 양 끝 정렬 (Figma Gap **Auto**) |

### 🔧 바꿔보기
`lg:grid-cols-3` 을 `lg:grid-cols-4` 로 고쳐 보세요. 넓은 화면에서 4열이 돼요. 카드에 고정 너비가 없어서(Fill) 칸에 맞게 줄어들어요. 확인했으면 3으로 되돌려 두세요.

---

## 7. 버튼에 동작 붙이기

### ✍️ 따라 치기 — Step 9. 담기 버튼 동작 붙이기
`Card.jsx` 에서 두 곳을 고칩니다. props에 `added`, `onAdd` 를 추가하고, `Button` 인스턴스의 속성을 상태에 따라 바꿔요.

```jsx
function Card({ name, category, price, image, added, onAdd }) {  // ← added, onAdd 추가
```

```jsx
        <Button size="sm" variant={added ? 'secondary' : 'primary'} disabled={added} onClick={onAdd}>
          {added ? '담김' : '담기'}
        </Button>
```

`App.jsx` 맨 위 **첫 줄**에 추가합니다.

```jsx
import { useState } from 'react';
```

`function App() {` **바로 아래**(`return` 위)에 추가합니다.

```jsx
  // 장바구니에 담은 상품의 id 를 모아 두는 배열
  const [cartIds, setCartIds] = useState([]);

  function addToCart(id) {
    setCartIds([...cartIds, id]);
  }

```

헤더의 `장바구니 0개` 를 고칩니다.

```jsx
        <p className="text-body text-text-muted">장바구니 {cartIds.length}개</p>
```

`products.map` 안의 `<Card … />` 에 두 줄을 추가합니다(`image={product.image}` 아래).

```jsx
              added={cartIds.includes(product.id)}
              onAdd={() => addToCart(product.id)}
```

### 🤔 예상해 보기
`린넨 셔츠` 의 `담기` 를 **두 번** 누르면 헤더 숫자는 몇이 될까요?

### 🔍 결과 확인
<details>
<summary>정답 보기</summary>

**1개**예요. 한 번 누르면 버튼이 `담김`(secondary, 흐림)으로 바뀌고 `disabled` 가 돼서 두 번째 클릭은 막혀요. Step 5에서 `disabled={disabled}` 를 진짜 버튼에 넘겨 둔 덕분이에요.
</details>

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `useState([])` | 빈 배열로 시작하는 state (Day 13) |
| `[...cartIds, id]` | 기존 배열을 펼치고 새 id를 끝에 붙인 **새 배열** (Day 04 전개 연산자) |
| `cartIds.includes(product.id)` | 배열에 그 값이 있으면 `true` — "이미 담았나?". Day 04 검색에서 쓴 문자열 `includes`(글자가 들어 있나?)의 **배열 버전**이에요 |
| `variant={added ? 'secondary' : 'primary'}` | 상태에 따라 Variant를 고르기. Figma 프로토타입에서 인터랙션으로 Variant를 바꾸는 것과 같아요 |
| `onAdd={() => addToCart(product.id)}` | 함수를 prop으로 넘기기. Card는 "눌렸다"고만 알리고, 실제 일은 App이 해요 (Day 15 state 끌어올리기) |

---

## 실습 과제

### 기본 과제 — 포트폴리오 프로젝트 카드
Day 20·24의 포트폴리오 데이터(`projects.js`)로 프로젝트 카드 화면을 만듭니다.

**① Figma에서 먼저**
- `Button` 컴포넌트 세트의 `variant` 에 값 **`ghost`** 를 추가: 배경 없음, 테두리는 **두께 1은 그대로 두고 불투명도 0%**(primary처럼 — 그래야 다른 버튼과 크기가 같아요), 글자 `color/primary`. (기존 primary 변형 하나를 `Ctrl + D` 로 복제해 고치고, 오른쪽 사이드바에서 그 변형의 `variant` 값을 `ghost` 로 바꾸면 돼요.)
- 버튼을 가로로 꽉 채우는 모양은 Variant로 만들지 않아요. 아래 `ProjectCard` 안에 놓은 **Button 인스턴스**를 선택해 Width를 **Fill container** 로 바꿉니다. (인스턴스마다 크기를 바꾸는 건 Variant가 아니라 **인스턴스의 크기 설정**이에요. 코드에서는 이걸 `fullWidth` prop으로 옮겨요.)
- 새 컴포넌트 세트 **`Tag`**: Variant 속성 `tone` = `primary`(Fill `color/primary-subtle`, 글자 `color/primary`) / `neutral`(Fill `color/background`, 글자 `color/text-muted`). Caption, Padding 4·8, `radius/full`.
- 컴포넌트 **`ProjectCard`**: 이미지 → 태그 줄(Horizontal + Wrap, Gap `space/xs`) → 제목(Title) → 요약(Body, muted) → 버튼 줄(Horizontal) 안에 `Button` 인스턴스(variant ghost, `label` `자세히 보기`, 인스턴스 Width **Fill container**).
- 프레임 `Mobile`(375, 1열)과 `Desktop`(1280, 3열).

**② 코드로** — 강의 자료의 `exercises/` 폴더를 VS Code로 열고 `npm install` → `npm run dev`. (프로젝트 사진 3개는 `public/images/` 에, 데이터는 `src/data/projects.js` 에 이미 들어 있어요.) **TODO** 를 순서대로 채우세요. TODO 주석은 지우지 말고 그 아래(또는 안내된 자리)에 칩니다.

할 일 요약:
1. `src/components/Button.jsx` — `variantClasses` 에 `ghost` 추가
2. `Button.jsx` — `fullWidth` prop 추가 (`w-full` — 인스턴스 Width Fill container)
3. `src/components/Tag.jsx` — `toneClasses` 객체 채우기
4. `src/components/ProjectCard.jsx` — `tags` 를 `map` 으로 `Tag` 목록 그리기 (첫 태그만 primary)
5. `ProjectCard.jsx` — `Button` 인스턴스 놓기 (ghost, fullWidth). `fullWidth` 를 지웠다 붙였다 하며 Hug(글자만큼)와 Fill(가로 꽉)의 차이를 확인
6. `src/App.jsx` — `projects` 를 `map` 으로 `ProjectCard` 그리기
7. `App.jsx` — `<main>` 에 반응형 격자 클래스 (1열 → md 2열 → lg 3열)

> 💡 처음 열면 화면에 카드가 하나도 없는 게 정상이에요(TODO 6을 해야 보여요). 순서대로 하되, 결과를 빨리 보고 싶으면 TODO 6을 먼저 해도 괜찮아요.

### 도전 과제 — Boolean 속성과 Instance swap 속성 옮기기
힌트만 있어요. 자세한 안내는 `exercises/challenge.md` 를 보세요.
- Figma `ProjectCard` 의 이미지 레이어에 **Boolean 속성** `showImage` 를 연결 → React `showImage` prop + 조건부 렌더링(`{showImage && …}`, Day 14). 헤더의 버튼으로 모든 카드의 이미지를 한꺼번에 숨기고 보이게 해 보세요.
- Figma `Button` 에 아이콘 자리를 만들고 **Instance swap 속성** `icon` 을 연결 → React `icon` prop. 넘긴 것만 그리고, 안 넘기면 아무것도 안 그리기.

정답은 `solutions/` 폴더에 있어요(기본 + 도전이 함께 들어 있어요). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 버튼 색이 안 나오고, Elements에서 `class="… undefined …"` 가 보임 | Figma와 다른 값 이름을 넘김(`variant="Primary"`, `"tertiary"`) — 대소문자도 구분 | 객체의 키 이름과 똑같이 |
| `` `bg-${variant}` `` 로 썼더니 색이 안 나옴 (오류 없음) | Tailwind는 이어 붙인 클래스 이름을 못 찾음 | 클래스 이름을 통째로 적은 객체에서 고르기 |
| 화면이 하얗게 되고 콘솔에 `Uncaught TypeError: Cannot read properties of undefined (reading 'toLocaleString')` | `<Card>` 에 `price` 를 안 넘김(또는 철자가 다름, `prise`) | `price={product.price}` 확인 |
| 브라우저에 빨간 오류 화면: `Failed to resolve import "./data/product.json" from "src/App.jsx". Does the file exist?` | 파일 이름·경로 오타 (`products` 의 `s`) | `src/data/products.json` 이 있는지, 철자 확인 |
| 콘솔 경고 `Each child in a list should have a unique "key" prop.` | `map` 안의 `<Card>` 에 `key` 빠짐 | `key={product.id}` |
| `disabled` 인데 흐리게만 보이고 클릭이 됨 | `disabled:opacity-40` 만 쓰고 `disabled={disabled}` 를 버튼에 안 넘김 | Step 5의 `disabled={disabled}` |
| primary와 secondary 버튼 높이가 2px 다름 | secondary에만 `border` 가 있음 | 공통 `border` + primary는 `border-transparent` |
| 넓은 화면에서도 카드가 1열 | `sm:grid-cols-2` 의 접두사 오타, 또는 `grid` 를 빠뜨림 | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` |
| Figma: **Combine as variants** 가 안 보임 | 컴포넌트가 아닌 프레임을 선택함 | 각각 **Create component** 를 먼저 |
| Figma: 속성 값이 이상하게 묶임 | 레이어 이름의 슬래시 개수가 서로 다름 | 모두 `Button/○/○/○` 로 맞추기 |
| Figma: Inspect 패널에 **Add a dev resource link** 가 안 보임 | Dev Mode가 아니라 디자인 모드임, 또는 파일이 Education 팀이 아닌 곳에 있음 | `Shift + D` 로 Dev Mode 켜기. 그래도 없으면 강사에게 |
| Dev resource 링크를 눌렀더니 GitHub `404` 화면 | 주소를 잘못 복사함, 또는 저장소가 Private인데 그 브라우저에서 GitHub에 로그인이 안 됐거나 권한이 없는 사람이 엶 | GitHub에서 파일을 다시 열어 주소 복사. 저장소 **Settings** 에서 공개 여부 확인(오늘은 Public) |

## 오늘의 체크리스트
- [ ] Figma Variant 속성과 값 이름을 React prop 이름과 값으로 그대로 옮길 수 있다
- [ ] Text 속성은 `children`, Boolean 속성은 조건부 렌더링이라는 걸 설명할 수 있다
- [ ] 클래스 이름을 이어 붙이지 않고 객체에서 고르는 이유를 말할 수 있다
- [ ] `disabled` 를 모양과 동작 두 곳에 모두 적용할 수 있다
- [ ] 모바일 먼저 + `sm:`/`md:`/`lg:` 로 Figma 프레임 두 개를 코드 하나로 옮길 수 있다
- [ ] Figma 컴포넌트에 Dev resource로 GitHub 코드 링크를 붙일 수 있다 (오늘 작업 커밋하기 끝)

---

## 오늘 작업 커밋하기
오늘은 새 프로젝트(`figma-day26`)를 만들었으니 **새 저장소**로 올립니다. (프로젝트 폴더 하나 = 저장소 하나)

1. `figma-day26` 폴더의 터미널에서 저장소를 만들고 첫 커밋을 합니다. (Vite가 만든 `.gitignore` 에 `node_modules` 가 이미 들어 있어서 함께 올라가지 않아요.)

```bash
git init
git add .
git commit -m "feat: Button·Card 컴포넌트와 반응형 상품 목록 구현"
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
코드가 GitHub에 올라갔으니, 이제 Figma 컴포넌트에 **"이 버튼의 코드는 여기 있어요"** 라는 링크를 붙여 둘 수 있어요. 개발자가 시안에서 버튼을 클릭하면 바로 코드로 갈 수 있게요. Figma는 이것을 **Dev resource**(개발 자료 링크)라고 불러요. (Education·Professional 이상 플랜 기능)

1. GitHub의 `figma-day26` 저장소에서 `src` → `components` → `Button.jsx` 를 열고, 브라우저 주소창의 주소를 **복사**합니다.
2. Figma에서 `figma-to-code` 파일의 `Day 26` 페이지를 열고 `Shift + D` 로 **Dev Mode**를 켭니다.
3. 캔버스에서 `Button` 컴포넌트 세트(보라색 점선 상자)를 클릭합니다.
4. 오른쪽 **Inspect** 패널에서 **Layer options** → **Add a dev resource link** 를 누르고, 나타난 입력 칸에 주소를 붙여 넣고 `Enter`. (버튼 위치와 이름은 Figma 화면 버전에 따라 조금 다를 수 있어요.)
5. 확인: 붙인 링크를 클릭하면 GitHub의 `Button.jsx` 가 열려요. 그다음 캔버스의 `Button` **인스턴스**(Card 안의 버튼 등)를 클릭해 같은 링크가 보이는지 확인하세요. Figma 공식 도움말에 따르면 **메인 컴포넌트**에 붙인 링크는 그 인스턴스들이 이어받아요. 인스턴스에서 링크가 안 보이면, 세트 안의 변형(예: `primary / md / false`)을 하나 클릭해 같은 방법으로 붙이고 그 변형의 인스턴스에서 다시 확인하세요.

> 💡 링크를 지우려면 Inspect 패널에서 링크 옆 **Additional options** → **Delete link**.

> 💡 **현업에서는 Code Connect** 라는 기능도 써요. Figma 컴포넌트를 실제 코드와 연결해 두면, Dev Mode에서 버튼을 클릭했을 때 Inspect 패널에 `<Button variant="primary">` 처럼 **이 프로젝트에서 실제로 쓰는 코드**가 보여요. 팀 라이브러리 게시가 필요하고, 실제 코드 조각까지 보이게 하려면 명령줄 도구(CLI) 설정도 필요해서 수업에서는 하지 않고, 같은 생각을 Dev resource로 경험해 봤어요.

## 다음 시간 예고
이제 혼자서 Figma 시안을 컴포넌트 단위 코드로 옮길 수 있어요. 그런데 팀 프로젝트에서는 **여러 사람이 같은 저장소**에서 이 컴포넌트들을 나눠 만들어요.
다음 시간(Day 27)에는 **브랜치, Pull Request, 코드 리뷰, 충돌 해결** 을 배워서, **팀원과 한 저장소에서 나눠 작업하는 법**을 익힙니다. Day 29에는 팀별로 오늘처럼 **디자인 토큰 + 공통 컴포넌트**를 먼저 정의하게 돼요.
