# R01. React 인터랙션과 접근성 (모바일 메뉴·모달·슬라이드)

> 📅 과정 141~142일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 92분 · 훈련생 실습 총 308분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> JS 인터랙션 ①·② 시간에 바닐라 JS로 만든 메뉴·모달·슬라이드를, 오늘은 **Next.js + Tailwind 프로젝트 안의 React 컴포넌트**로 다시 만들어요.
> 이번에는 "마우스로 눌러서 되는 것"에서 끝내지 않고, **키보드만으로도, 화면 낭독기로도** 쓸 수 있게 만드는 게 목표예요. Figma 프로토타입에 "On click"만 걸지 않고 "Key/Gamepad" 트리거까지 거는 것과 비슷해요.

> 🔤 TypeScript 표기가 낯설면 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요. (따로 공부하지 않아도 돼요)

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 모바일 메뉴 버튼에 `aria-expanded`를 연결하고, `Esc`로 닫은 뒤 포커스를 버튼으로 돌려줄 수 있다.
- [ ] `<dialog>` + `useRef` + `useEffect`로 모달 컴포넌트를 만들고, 닫으면 연 버튼으로 포커스를 돌려줄 수 있다.
- [ ] 슬라이드를 `useState` 번호 하나로 만들고, 버튼·화살표 키·화면 낭독기 안내(`aria-live`)까지 붙일 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 접근성 (Accessibility, a11y) | 키보드만 쓰는 사람, 화면 낭독기를 쓰는 사람, 잘 안 보이는 사람도 **똑같이 쓸 수 있게** 만드는 것. `a11y`는 a와 y 사이 글자가 11개라서 줄인 말 |
| 화면 낭독기 (Screen reader) | 화면의 글과 버튼 이름을 소리로 읽어 주는 프로그램. Windows의 **내레이터**(`Ctrl + Win + Enter`로 켜고 끔), macOS의 VoiceOver |
| 포커스 (Focus) | 지금 키보드 입력을 받는 요소. `Tab`을 누르면 다음 요소로 옮겨 가고, 보통 테두리(포커스 링)가 보여요 |
| `aria-*` (아리아 속성) | 화면 낭독기에게 "이 버튼은 펼쳐져 있어요" 같은 **상태와 이름**을 알려 주는 HTML 속성. 화면 모양은 바꾸지 않아요 |
| `aria-expanded` | 버튼이 여닫는 내용이 지금 **펼쳐져 있는지**(`true`/`false`) |
| `aria-controls` | 그 버튼이 여닫는 요소의 `id` |
| `aria-label` | 글자가 없는 버튼(← → 같은 기호)에 붙이는 **읽어 줄 이름** |
| `aria-live="polite"` | "이 안의 글자가 바뀌면, 하던 말을 끝낸 뒤 읽어 줘" |
| `<dialog>` (다이얼로그) | 브라우저가 기본으로 주는 모달 요소. `showModal()`로 열면 바깥을 못 누르게 막고 `Esc`로 닫혀요 (JS 인터랙션 ②에서 배움) |
| `useId` (유즈아이디) | 컴포넌트마다 **겹치지 않는 id 글자**를 만들어 주는 React 훅 |
| `useRef` (유즈레프) | React에서 **진짜 HTML 요소를 붙잡아 두는 상자**. `ref.current`에 그 요소가 들어 있어요. 오늘 처음 배워요 |
| `useRef<HTMLButtonElement>(null)` | "이 상자에는 `<button>` 요소가 들어가요, 처음엔 비어 있어요(`null`)"라고 TypeScript에 알려 주는 표기. `<div>`면 `HTMLDivElement`, `<dialog>`면 `HTMLDialogElement` |
| `ref` 속성 | JSX 요소에 `ref={상자}`를 달면, 화면에 그려진 뒤 그 요소가 `상자.current`에 들어가요 |
| `?.` (옵셔널 체이닝) | "있으면 하고, 비어 있으면(`null`) 건너뛰기". `buttonRef.current?.focus()` ([실무 TS 읽기 사전](../../docs/shared/ts-reading.md) 3절) |
| `KeyboardEvent` | 키를 눌렀을 때 생기는 **이벤트의 타입**. `event.key`에 누른 키 이름(`'Escape'`, `'ArrowLeft'`)이 들어 있어요 |
| `focus()` | 그 요소로 키보드 포커스를 옮기는 함수 |
| `:focus-visible` | **키보드로** 포커스가 왔을 때만 맞는 CSS 선택자 (마우스 클릭 때는 보통 안 맞아요) |
| `sr-only` | Tailwind 클래스. 화면에서는 숨기지만 화면 낭독기는 읽어요 (screen reader only) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 3분 (합계 5분)

오늘부터 R04까지 **같은 프로젝트 하나**를 계속 키워요. 프로젝트 1·2에서 쓸 **팀 스타터**(`08-team-project/starter`)를 복사해서 시작하니, 프로젝트 기간에 쓸 폴더 구조에도 미리 익숙해져요.

1. 파일 탐색기에서 강의 자료의 `08-team-project/starter` 폴더를 **복사**해서, 내 작업 폴더(예: `문서/frontend`)에 **붙여 넣고** 이름을 `pro-ready`로 바꿔요.
   - 폴더 안에 `.github` 폴더와 `.gitignore` 파일도 함께 있어야 해요. (탐색기에서 안 보이면 **보기 → 표시 → 숨긴 항목** 체크)
2. VS Code로 `pro-ready` 폴더를 열고(**File → Open Folder…**) 터미널(`` Ctrl + ` ``)에서:
   ```bash
   npm install
   npm run dev
   ```
3. 브라우저에서 http://localhost:3000 을 열어 "팀 프로젝트 스타터" 화면이 보이면 준비 끝이에요.
   - AI 코딩 도구 안에서 켰다면 터미널에 `✓ Generated AGENTS.md ...` 가 보이고 `AGENTS.md`가 생길 수 있어요. 괜찮아요(Day 21). 스타터의 `.gitignore`에 들어 있어서 GitHub에는 올라가지 않아요.
4. 오늘 만들 파일 3개를 미리 알아 두세요.

| 파일 | 하는 일 | 쓰는 곳 |
|---|---|---|
| `components/MobileMenu.tsx` | 좁은 화면의 "메뉴" 버튼 | `components/Header.tsx` |
| `components/Modal.tsx` + `components/VisitGuideButton.tsx` | 모달 틀 + 모달을 여는 버튼 | 상세 페이지 `app/items/[id]/page.tsx` |
| `components/ImageSlider.tsx` | 사진 슬라이드 | 홈 `app/page.tsx` |

> 💡 세 파일 모두 `useState`나 클릭이 있으니 **맨 첫 줄(주석 다음)에 `'use client';`** 가 들어가요(Day 23). `Header`, 페이지 파일은 서버 컴포넌트 그대로 두고, 움직이는 조각만 클라이언트로 떼어 내요.
> 💡 스타터는 TypeScript예요(Day 21~). JSX가 있으니 새 파일도 `.tsx`, props는 컴포넌트 바로 위에 `type 이름Props = { … }`로 적어요(Day 12). 오늘 새로 쓰는 타입은 **`useRef<요소 타입>(null)`** 과 **`KeyboardEvent`** 두 가지예요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 모바일 메뉴 — 열고, 닫고, 알려 주기

> ⏱ [첫날 1~2교시] 강사 설명 총 26분 · 훈련생 실습 총 60분 (합계 86분)

### 개념 이해

⏱ 강사 설명 4분

JS 인터랙션 ①에서 만든 모바일 메뉴(aria-expanded)를 React로 옮겨요(Day 24 도전 과제를 했다면 그것도 떠올려 보세요). 이번에는 아래 세 가지를 꼭 챙겨요.

| 더할 것 | 누구를 위해 | 어떻게 |
|---|---|---|
| 펼침 상태 알리기 | 화면 낭독기 사용자 ("메뉴, 버튼, **접힘**"이라고 읽어 줘요) | `aria-expanded={isOpen}` |
| 무엇을 여닫는지 알리기 | 화면 낭독기 사용자 | `aria-controls="mobile-menu"` + 목록에 `id="mobile-menu"` |
| `Esc`로 닫기 + 포커스 돌려주기 | 키보드 사용자 | `useEffect`로 `keydown` 듣기 + `useRef`로 버튼 붙잡기 |

W3C의 WAI-ARIA 작성 지침(APG)은 이런 버튼을 **Disclosure(펼침) 패턴**이라고 불러요: "내용을 보이고 숨기는 요소는 버튼이고, 내용이 보일 때 `aria-expanded`가 `true`".

### ✍️ 따라 치기 — Step 1. 메뉴 버튼과 열림 상태

⏱ 훈련생 실습 19분

`components/MobileMenu.tsx`를 **새로 만들어** 칩니다.
```tsx
// ===== Step 1. 메뉴 버튼과 열림 상태 =====
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
```
이어서 칩니다. (메뉴 한 줄의 모양과 props 모양을 먼저 적어요 — Day 12)
```tsx
// 메뉴 한 줄의 모양: { href: '/items', label: '목록' }
type NavItem = {
  href: string;
  label: string;
};

type MobileMenuProps = {
  items: NavItem[];
};

export default function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
```
이어서 **같은 파일 아래에** 칩니다. (`useEffect`, `useRef`는 Step 3에서 써요. 지금은 import만 해 둬요.)
```tsx
  return (
    <div>
      <button
        type="button"
        className="rounded-md border border-border px-sm py-xs text-label"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '닫기' : '메뉴'}
      </button>
    </div>
  );
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `{ items }: MobileMenuProps` | 메뉴 목록을 props로 받아요. 목록은 `Header`가 갖고 있으니까요 (Step 4) |
| `items: NavItem[]` | "`NavItem` 모양(`href`, `label`)이 여러 개 든 배열" (Day 14의 `Product[]`와 같은 표기) |
| `useState(false)` | 처음 값이 `false`라서 TS가 "참거짓 상자"라고 **추론**해요. 타입을 안 적어도 돼요 (Day 13) |
| `aria-expanded={isOpen}` | state 값이 그대로 속성이 돼요. React가 `true`/`false`를 `"true"`/`"false"` 글자로 바꿔 넣어요 |
| `aria-controls="mobile-menu"` | "이 버튼은 `id="mobile-menu"`인 요소를 여닫아요" (Step 2에서 그 `id`를 만들어요) |
| `type="button"` | 폼 안에 들어가도 제출 버튼이 되지 않게 (W05 폼 시간) |

> 아직 아무 데서도 이 컴포넌트를 쓰지 않아서 화면은 그대로예요. Step 4에서 헤더에 붙여요.

### ✍️ 따라 치기 — Step 2. 펼쳐지는 메뉴 목록

⏱ 훈련생 실습 11분

`MobileMenu.tsx`의 `</button>` **바로 아래**(`</div>` 위)에 추가합니다.
```tsx
      {/* ===== Step 2. 펼쳐지는 메뉴 목록 ===== */}
      {/* 닫혀 있어도 목록은 그려 두고 hidden 으로 숨겨요.
          aria-controls 가 가리키는 id 가 늘 페이지에 있게요 (HTML 검사기) */}
      <ul
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full flex flex-col gap-md border-b border-border bg-surface px-md py-md"
      >
```
이어서 칩니다.
```tsx
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block text-body" onClick={() => setIsOpen(false)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `hidden={!isOpen}` | 닫혀 있으면(`isOpen`이 `false`) HTML `hidden` 속성을 붙여 **숨겨요.** 열리면 속성이 빠져요 |
| `{isOpen && ...}`로 안 한 이유 | 그렇게 하면 닫혀 있을 때 목록이 **아예 없어서**, 버튼의 `aria-controls="mobile-menu"`가 없는 요소를 가리켜요. 같은 검사 엔진(Nu HTML Checker)의 validator.nu 판은 `The "aria-controls" attribute must point to an element in the same document.` 오류를 냈어요(검사기 판에 따라 안 나올 수도 있어요). 가리키는 요소가 늘 있는 편이 안전해요 |
| `flex`인데 숨겨지나? | Tailwind 기본 스타일이 `[hidden]`에 `display: none !important`를 줘서, `flex` 클래스가 있어도 숨겨져요 |
| `id="mobile-menu"` | Step 1 `aria-controls`의 짝 |
| `absolute inset-x-0 top-full` | 헤더 **바로 아래**에 좌우 꽉 차게 붙여요. 기준이 되는 `relative`는 Step 4의 `<header>`에 있어요 |
| `onClick={() => setIsOpen(false)}` | 링크를 눌러 이동하면 메뉴를 접어요 |

### ✍️ 따라 치기 — Step 3. Esc로 닫고 버튼으로 포커스 돌려주기

⏱ 훈련생 실습 14분

**① 상자 만들기** — `const [isOpen, setIsOpen] = useState(false);` **바로 아래**에 추가합니다.
```tsx
  // ===== Step 3. Esc로 닫고 버튼으로 포커스 돌려주기 =====
  // <HTMLButtonElement> → 이 상자에는 <button> 요소가 들어가요. 처음엔 비어 있어서 null
  const buttonRef = useRef<HTMLButtonElement>(null);
```
**② 상자를 버튼에 달기** — `<button` 바로 다음 줄에 `ref` 한 줄을 추가합니다.
```tsx
      <button
        ref={buttonRef}         // ← 새로 추가
        type="button"
```
**③ Esc 듣기** — ①에서 친 `const buttonRef ...` **아래**에 추가합니다.
```tsx
  useEffect(() => {
    if (!isOpen) return; // 닫혀 있을 때는 키를 들을 필요가 없어요

    // KeyboardEvent → 키보드 이벤트. event.key 에 누른 키 이름이 들어 있어요
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus(); // 포커스를 메뉴 버튼으로 돌려줘요 (?. → 비어 있으면 건너뛰어요)
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);
```
> ⚠️ ②의 `// ← 새로 추가`는 어디에 넣는지 보여 주는 설명용 표시예요. **치지 마세요.**

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `useRef<HTMLButtonElement>(null)` | 빈 상자를 하나 만들어요. 처음엔 `current`가 `null`(아무것도 없음). 꺾쇠 `< >` 안에는 **나중에 들어갈 요소의 타입**을 적어요(제네릭 — Day 16의 `useState<Product[]>([])`와 같은 표기) |
| `ref={buttonRef}` | 화면에 버튼이 그려지면 React가 그 **진짜 `<button>` 요소**를 `buttonRef.current`에 넣어 줘요 |
| `buttonRef.current?.focus()` | 그 버튼으로 키보드 포커스를 옮겨요. JS 시간의 `document.querySelector(...)`로 잡은 요소에 `.focus()` 하던 것과 같아요. 상자가 비어 있을 수도 있으니 `?.`로 "있을 때만" (아래 💥에서 `?`를 빼 봐요) |
| `event: KeyboardEvent` | `document.addEventListener('keydown', …)`가 넘겨 주는 키보드 이벤트의 타입. 그래서 `event.key`를 써도 TS가 알아들어요 |
| `if (!isOpen) return;` | 닫혀 있으면 이펙트에서 아무것도 안 하고 끝내요 |
| `document.addEventListener('keydown', ...)` | 페이지 어디에서든 키를 누르면 알려 달라 (Day 06의 `keydown`) |
| `return () => document.removeEventListener(...)` | **정리 함수**(Day 16). 메뉴가 닫히거나 컴포넌트가 사라지면 듣기를 멈춰요. 안 하면 듣는 함수가 열 때마다 하나씩 쌓여요 |
| `[isOpen]` | `isOpen`이 바뀔 때마다 이펙트를 다시 실행 |

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 2분

`function handleKeyDown(event: KeyboardEvent) {` 에서 `: KeyboardEvent`를 지우면 TS는 `event`를 어떻게 볼까요? 한 문장으로 적어 보세요. (힌트: 함수 매개변수는 처음 값이 없어서 **추론**할 단서가 없어요 → 에디터에 `event`가 빨간 줄)

### 💡 왜 이렇게 쓸까? — state와 ref의 차이

⏱ 강사 설명 4분

| | `useState` | `useRef` |
|---|---|---|
| 값이 바뀌면 | 화면을 **다시 그려요** | 다시 그리지 **않아요** |
| 주로 담는 것 | 화면에 보이는 값(열림/닫힘, 번호) | 진짜 HTML 요소(버튼, dialog) |
| 비유 | Figma의 Variant 값 (바뀌면 모양이 바뀜) | 레이어 패널에서 **레이어를 클릭해 잡아 두기** |

> 💡 `ref.current`는 **화면에 그려진 다음에** 채워져요. 그래서 컴포넌트 함수 본문(그리는 중)에서 바로 쓰지 않고, 이벤트 함수나 `useEffect` 안에서만 써요.

### ✍️ 따라 치기 — Step 4. 헤더에 모바일 메뉴 연결하기

⏱ 훈련생 실습 7분

`components/Header.tsx`를 고쳐요. 스타터 헤더에는 이미 **담은 개수**(`<CartCount />`, 담기 버튼과 함께 스타터에 들어 있는 장바구니 기능)가 있어요. 그 줄은 **그대로 두고** 메뉴만 고쳐요.

① 맨 위 `import CartCount ...` **아래**에 import 한 줄:
```tsx
import MobileMenu from '@/components/MobileMenu';
```
② `<header className="border-b ...">`에 `relative`를 **추가**해요.
```tsx
    <header className="relative border-b border-border bg-surface">
```
③ 원래 있던 `<nav>` 여는 태그를 아래처럼 바꿔요. (넓은 화면에서만 보이게 + 이름 붙이기)
```tsx
          <nav aria-label="주 메뉴" className="hidden sm:block">
```
④ `<CartCount />` **바로 아래**(감싸는 `</div>` 바로 위)에 모바일용 `<nav>`를 추가해요.
```tsx
          <nav aria-label="모바일 메뉴" className="sm:hidden">
            <MobileMenu items={navItems} />
          </nav>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

브라우저 창을 넓게 둔 상태에서 "메뉴" 버튼이 보일까요? `hidden sm:block`과 `sm:hidden`이 각각 무슨 뜻이었는지(Day 19) 떠올려 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

1. `F12` → 기기 모양 아이콘(**Toggle device toolbar**)을 누르고 위쪽 **Dimensions**를 **Responsive**로, 너비 칸에 `375`를 넣어요.
   - 넓을 때(640px 이상): "홈 · 목록" 한 줄 메뉴만 보이고 "메뉴" 버튼은 없어요.
   - 375px: "메뉴" 버튼만 보여요.
2. "메뉴"를 누르면 목록이 펼쳐지고 버튼 글자가 "닫기"로 바뀌어요.
3. **키보드로만** 해 봐요: 주소창을 한 번 클릭한 뒤 `Tab`을 몇 번 눌러 "메뉴" 버튼에 포커스 → `Enter` → `Tab` 한 번(포커스가 "홈"으로) → `Esc`.
   → 메뉴가 접히고, 포커스 테두리가 다시 **"메뉴" 버튼**에 있어요.
4. Elements 탭에서 버튼을 보면 `aria-expanded="false"` → 펼치면 `aria-expanded="true"`로 바뀌고, 아래 `<ul id="mobile-menu">`의 `hidden`이 사라져요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`Header.tsx`의 `navItems` 배열 맨 끝에 `{ href: '/items/1', label: '추천' },` 한 줄을 추가해 보세요.
→ 넓은 메뉴와 모바일 메뉴 **둘 다** "추천"이 생겨요. 목록을 한 곳(`navItems`)에만 두고 props로 넘겼기 때문이에요. 확인했으면 그 줄을 지우세요.

---

## 2. 모달 — `<dialog>` 를 React로 다루기

> ⏱ [첫날 2~4교시] 강사 설명 총 17분 · 훈련생 실습 총 74분 (합계 91분)

### 개념 이해

⏱ 강사 설명 3분

JS 인터랙션 ② 시간에는 JS로 `dialog.showModal()`과 `dialog.close()`를 불렀어요. React에서는 "열려 있나?"를 **state**로 들고 있어요. 그런데 `showModal()`은 **진짜 `<dialog>` 요소**에 대고 불러야 하죠. 그래서 둘을 이어 줘요.

```
부모: const [isOpen, setIsOpen] = useState(false)
        │ open={isOpen}
        ▼
Modal: useEffect → open 이 true 면 dialogRef.current.showModal()
                    open 이 false 면 dialogRef.current.close()
        │ Esc나 닫기 버튼 → dialog 가 닫힘 → close 이벤트
        ▼
부모: onClose → setIsOpen(false) + 연 버튼으로 focus()
```

`<dialog>`를 `showModal()`로 열면 브라우저가 이것들을 **공짜로** 해 줘요(MDN 기준).
- 바깥 내용을 못 누르게 막기(inert), 맨 위에 띄우기, 뒤 배경(`::backdrop`)
- `Esc`로 닫기, 열 때 dialog 안의 **첫 번째 포커스 가능한 요소**로 포커스 이동

MDN은 닫기 버튼을 **꼭 하나 넣으라고** 권해요. 그리고 닫은 뒤 포커스가 어디로 가는지는 MDN 문서에 적혀 있지 않아서, 우리는 **직접** 연 버튼으로 돌려줘요.

### ✍️ 따라 치기 — Step 5. dialog를 여닫는 Modal 컴포넌트

⏱ 훈련생 실습 23분

`components/Modal.tsx`를 **새로 만들어** 칩니다.
```tsx
// ===== Step 5. dialog를 여닫는 Modal 컴포넌트 =====
'use client';

import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};
```
이어서 칩니다.
```tsx
// 여는지 닫는지는 부모가 정해요(open). Modal 은 그 값에 맞춰 <dialog> 를 열고 닫기만 해요.
export default function Modal({ open, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // 모달마다 다른 id 를 만들어요. 한 페이지에 모달이 2개여도 id 가 겹치지 않게
  const titleId = useId();
```
이어서 칩니다.
```tsx
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return; // 상자가 비어 있으면(null) 아무것도 안 해요
    if (open && !dialog.open) {
      dialog.showModal(); // 바깥은 못 누르게 막고, 맨 위에 띄워요
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);
```
이어서 칩니다. (닫기 버튼은 Step 6에서 넣어요)
```tsx
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[min(90vw,28rem)] rounded-lg bg-surface p-lg text-text backdrop:bg-black/50"
    >
      <h2 id={titleId} className="text-title font-bold">
        {title}
      </h2>
      <div className="mt-sm text-body text-text-muted">{children}</div>
    </dialog>
  );
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `onClose: () => void` | "아무것도 안 받고, 돌려주는 것도 없는 함수"를 받는 prop (Day 13) |
| `children: ReactNode` | `<Modal>`과 `</Modal>` 사이에 넣은 JSX (Day 12). `import type`으로 **타입만** 가져와요 |
| `useRef<HTMLDialogElement>(null)` | `<dialog>` 요소가 들어갈 상자. 그래서 TS가 `dialog.showModal()`, `dialog.open`을 알아요 |
| `if (!dialog) return;` | **좁히기**(narrowing). 이 줄 아래부터 TS는 `dialog`가 `null`이 아니라고 알아요. 이 줄을 빼면 `'dialog' is possibly 'null'.` 오류가 나요 |
| `dialog.open` | `<dialog>` 요소가 지금 열려 있으면 `true` (요소의 속성) |
| `open && !dialog.open` | "열라고 했는데(prop) 아직 안 열려 있으면"만 `showModal()`. 이미 열린 dialog에 또 `showModal()`을 부르면 오류가 나요 |
| `useId()` | React가 **겹치지 않는 id**(예: `_R_1b_`)를 만들어 줘요. `id="modal-title"`처럼 글자로 박아 두면, 한 페이지에 모달이 둘일 때 id가 겹쳐요(HTML 규칙 위반) |
| `aria-labelledby={titleId}` + `<h2 id={titleId}>` | "이 모달의 이름은 이 제목 글자예요" → 낭독기가 "○○ 방문 안내, 대화 상자"처럼 읽어요 |
| `onClose={onClose}` | dialog가 **어떤 방법으로든** 닫히면(`Esc` 포함) 부모가 준 함수를 불러요 |
| `m-auto` | Tailwind 기본 스타일(preflight)이 `margin`을 0으로 만들어서, 화면 가운데에 오도록 다시 `margin: auto` |
| `w-[min(90vw,28rem)]` | 휴대폰에선 화면의 90%, 넓은 화면에선 최대 28rem(448px) |
| `backdrop:bg-black/50` | `::backdrop`(뒤 배경)을 50% 검정으로. `backdrop:`은 Tailwind의 접두사 |

### ✍️ 따라 치기 — Step 6. 닫기 버튼과 Esc 닫기를 state와 맞추기

⏱ 훈련생 실습 8분

`Modal.tsx`의 `return (` **바로 위**에 Step 주석 한 줄, 그리고 `<div className="mt-sm ...">{children}</div>` **바로 아래**에 버튼을 추가합니다.
```tsx
  // ===== Step 6. 닫기 버튼과 Esc 닫기를 state와 맞추기 =====
```
```tsx
      {/* 닫기 버튼도 dialog 를 닫기만 해요 → close 이벤트 → onClose 한 길로 모여요 */}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        className="mt-lg rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary"
      >
        닫기
      </button>
```

### 💡 왜 닫기 버튼에서 `onClose`를 바로 부르지 않을까?

⏱ 강사 설명 2분

닫히는 길이 세 가지(닫기 버튼, `Esc`, 부모가 `open`을 `false`로)인데, 모두 **dialog의 `close` 이벤트 한 곳**으로 모이게 했어요. 그러면 "state는 닫혔는데 dialog는 열려 있는" 어긋남이 생기지 않아요. `Esc`로 닫았을 때도 state가 `false`가 되어야 다음에 다시 열 수 있거든요.

### ✍️ 따라 치기 — Step 7. 상세 페이지에 모달 붙이기

⏱ 훈련생 실습 27분

상세 페이지(`app/items/[id]/page.tsx`)는 서버 컴포넌트라 `useState`를 못 써요. 그래서 **버튼 + 모달을 한 조각으로** 묶은 클라이언트 컴포넌트를 만들어요.

`components/VisitGuideButton.tsx`를 **새로 만들어** 칩니다.
```tsx
// ===== Step 7. 상세 페이지에 모달 붙이기 =====
'use client';

import { useRef, useState } from 'react';
import Modal from '@/components/Modal';

type VisitGuideButtonProps = {
  placeName: string;
};

export default function VisitGuideButton({ placeName }: VisitGuideButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
```
이어서 칩니다.
```tsx
  function closeModal() {
    setIsOpen(false);
    openButtonRef.current?.focus(); // 모달을 연 버튼으로 포커스를 돌려줘요
  }
```
이어서 칩니다.
```tsx
  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-md border border-primary px-md py-sm text-label font-bold text-primary hover:bg-primary-subtle"
      >
        방문 전 확인하기
      </button>
```
이어서 칩니다.
```tsx
      <Modal open={isOpen} onClose={closeModal} title={`${placeName} 방문 안내`}>
        <ul className="list-disc space-y-xs pl-lg">
          <li>운영 시간은 방문 전에 한 번 더 확인해 주세요.</li>
          <li>주차 공간이 좁아요. 대중교통을 추천해요.</li>
          <li>반려동물 동반은 입구에서 문의해 주세요.</li>
        </ul>
      </Modal>
    </>
  );
}
```
마지막으로 `app/items/[id]/page.tsx`를 고쳐요. ① `import Button ...` **아래**에:
```tsx
import VisitGuideButton from '@/components/VisitGuideButton';
```
② 맨 아래 `<div>` ~ `</div>`(담기·목록으로 버튼을 감싼 것)를 아래로 **바꿔요.** 스타터에 있던 `<AddToCartButton ... />` 줄은 **그대로 남겨요.** (지우면 담기 버튼이 사라지고, 위의 `import AddToCartButton` 줄만 남아 `npm run lint` 경고가 나요)
```tsx
      {/* Step 7 — 서버 컴포넌트 안에 클라이언트 컴포넌트를 한 조각만 넣어요 */}
      <div className="flex flex-wrap gap-sm">
        <AddToCartButton itemId={item.id} />
        <VisitGuideButton placeName={item.title} />
        <Button href="/items" variant="secondary">
          목록으로
        </Button>
      </div>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `<> ... </>` | 프래그먼트(Day 11). 버튼과 모달 두 덩어리를 감싸는 **보이지 않는** 틀 |
| `` title={`${placeName} 방문 안내`} `` | 템플릿 리터럴(Day 03)로 "아침 산책 코스 방문 안내" |
| `children` | `<Modal>`과 `</Modal>` 사이의 `<ul>`이 Modal 안 `{children}` 자리에 들어가요 (Day 12) |
| `closeModal` | state를 닫고 + 포커스를 돌려주는 일을 **한 함수**에. Modal은 닫힐 때 이것만 불러요 |

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

모달을 연 상태에서 `Tab`을 여러 번 누르면 포커스가 모달 **뒤의** "목록으로" 버튼으로 갈까요? 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`/items/1`에서:
1. "방문 전 확인하기"를 누르면 가운데에 모달이 뜨고 뒤가 어두워져요. 포커스는 모달 안 **"닫기"** 버튼에 있어요(첫 번째 포커스 가능한 요소).
2. 예상해 보기 답: `Tab`을 눌러도 포커스는 모달 안과 브라우저 주소창 사이만 오가고, 뒤의 "목록으로"로 가지 **않아요.** `showModal()`이 바깥을 막았기 때문이에요.
3. `Esc` → 모달이 닫히고 포커스가 **"방문 전 확인하기"** 버튼으로 돌아와요. 다시 누르면 또 열려요.
4. "닫기" 버튼으로 닫아도 똑같아요.

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 2분

`const openButtonRef = useRef<HTMLButtonElement>(null);` — 이 줄이 하는 일을 한 문장으로 적어 보세요. (힌트: 상자 / `<button>` / 처음엔 비어 있음)

### 💥 일부러 틀려 보기 — 타입 오류 ① `?.`를 빼면?

⏱ 훈련생 실습 4분

`VisitGuideButton.tsx`의 `closeModal`에서 `openButtonRef.current?.focus();`의 `?`를 **지우고** 저장하세요. 에디터에 빨간 줄이 생겨요. 터미널에서 `npm run build`를 하면 이렇게 나와요.
```
components/VisitGuideButton.tsx(17,5): error TS18047: 'openButtonRef.current' is possibly 'null'.
Failed to type check.
```
- 읽는 법(Day 11): **파일과 줄 → 설명** 순서예요. "`openButtonRef.current`가 `null`일 수 있어요" = 상자가 아직 비어 있을 수 있다는 뜻이에요. (`error TS18047`의 `TS18047`은 오류 번호예요. 검색할 때 써요. 줄·칸 숫자는 내 파일 모양에 따라 달라요)
- 이게 `useRef<HTMLButtonElement>(null)`의 **`null`** 이에요. 화면에 그려지기 전에는 상자가 비어 있으니까 TS가 "확인하고 쓰세요" 하고 막아 줘요.
- 고치는 법은 둘이에요. `?.`로 "있을 때만" 부르거나(오늘 쓴 방법), `if (!openButtonRef.current) return;`로 먼저 확인해요(좁히기). `openButtonRef.current!.focus()`처럼 **`!`로 우기는 건** 틀리면 실행 중에 터지니 피하세요([실무 TS 읽기 사전](../../docs/shared/ts-reading.md) 3절).

확인했으면 `?`를 다시 넣으세요.

### 💥 일부러 틀려 보기 — 실행 중 문제 ② `ref`를 안 달면?

⏱ 훈련생 실습 3분

이번에는 `ref={openButtonRef}` 줄을 **지우고** 저장 → 모달을 열었다가 `Esc`로 닫아 보세요. **오류는 안 나요.** `?.`가 "상자가 비어 있으면 건너뛰기"를 해 주니까요. 대신 포커스가 "방문 전 확인하기" 버튼으로 **돌아오지 않아요.**
- 타입 검사는 `null` 가능성을 막아 주지만, **"ref를 다는 것을 잊은 것"** 은 못 알아내요. 오류가 없다고 동작이 맞는 건 아니라서, 위 🔍 결과 확인(3번)으로 직접 확인하는 습관이 필요해요.
- 만약 `?.` 없이 `!`로 우겨 놓았다면 여기서 `TypeError: Cannot read properties of null (reading 'focus')`가 실행 중에 터져요.

확인했으면 `ref={openButtonRef}`를 다시 넣으세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`VisitGuideButton.tsx`의 `<ul>` 안에 `<li>` 한 줄을 더 넣어 보세요(예: `<li>입장 마감은 30분 전이에요.</li>`). 모달 틀(`Modal.tsx`)은 그대로인데 내용만 바뀌어요. Figma 컴포넌트에서 틀은 그대로 두고 **인스턴스마다 글자만 바꾸는 것**과 같은 생각이에요.

---

## 3. 슬라이드 — 번호 하나로 움직이기

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 20분 · 훈련생 실습 총 64분 (합계 84분)

### 개념 이해

⏱ 강사 설명 5분

슬라이드(캐러셀)는 "지금 몇 번째인가?" **숫자 하나**만 기억하면 돼요. JS 인터랙션 ②에서 `currentIndex` 변수를 바꾸고 화면을 직접 고쳤다면, React에서는 그 숫자를 **state**로 두면 화면이 알아서 다시 그려져요.

| JS 인터랙션 ② (바닐라 JS) | 오늘 React |
|---|---|
| `let currentIndex = 0;` | `const [index, setIndex] = useState(0);` |
| `img.src = slides[currentIndex].image;` | JSX에 `src={slides[index].image}`라고 **한 번만** 적기 |
| 버튼 클릭 → 번호 바꾸고 → 화면 고치는 함수 호출 | 버튼 클릭 → `setIndex(...)` 만 (화면은 React가) |

W3C APG의 캐러셀 패턴에서 오늘 쓸 것만 골랐어요.
- 캐러셀 전체에 `aria-roledescription="carousel"`과 이름(`aria-label`)
- 슬라이드 하나에 `role="group"`, `aria-roledescription="slide"`, 내용을 나타내는 이름
- 이전/다음은 **진짜 `<button>`**, 자동으로 넘어가지 않는 캐러셀은 슬라이드 부분을 `aria-live="polite"`로 감싸기

### ✍️ 따라 치기 — Step 8. 지금 몇 번째 사진인지 state로 기억하기

⏱ 훈련생 실습 35분

`components/ImageSlider.tsx`를 **새로 만들어** 칩니다.
```tsx
// ===== Step 8. 지금 몇 번째 사진인지 state로 기억하기 =====
'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Item } from '@/types';

type ImageSliderProps = {
  slides: Item[];
};

export default function ImageSlider({ slides }: ImageSliderProps) {
  const [index, setIndex] = useState(0);
  const current = slides[index];
```
이어서 칩니다.
```tsx
  // 마지막에서 '다음'을 누르면 처음으로, 처음에서 '이전'을 누르면 마지막으로
  function showPrev() {
    setIndex(index === 0 ? slides.length - 1 : index - 1);
  }
  function showNext() {
    setIndex(index === slides.length - 1 ? 0 : index + 1);
  }
```
이어서 칩니다. (사진 부분)
```tsx
  return (
    <section className="overflow-hidden rounded-lg border border-border bg-surface">
      <div>
        <Image
          src={current.image}
          alt={current.title}
          width={800}
          height={450}
          className="aspect-video w-full object-cover"
        />
        <p className="px-md pt-md text-title font-bold">{current.title}</p>
      </div>
```
이어서 칩니다. (이전 버튼과 번호)
```tsx
      <div className="flex items-center justify-between p-md">
        <button
          type="button"
          onClick={showPrev}
          aria-label="이전 사진"
          className="rounded-full border border-border px-md py-xs text-label"
        >
          ←
        </button>
        <p className="text-caption text-text-muted">
          {index + 1} / {slides.length}
        </p>
```
이어서 칩니다. (다음 버튼과 닫는 태그)
```tsx
        <button
          type="button"
          onClick={showNext}
          aria-label="다음 사진"
          className="rounded-full border border-border px-md py-xs text-label"
        >
          →
        </button>
      </div>
    </section>
  );
}
```

`app/page.tsx`에서 ① 맨 위에 import 두 줄:
```tsx
import ImageSlider from '@/components/ImageSlider';
import { items } from '@/data/items';
```
② 버튼 두 개를 감싼 `<div className="flex gap-sm"> ... </div>` **바로 아래**(`</section>` 위)에:
```tsx
      {/* Step 8 — 데이터 6개를 그대로 슬라이드로 넘겨요 */}
      <div className="w-full max-w-2xl">
        <ImageSlider slides={items} />
      </div>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `slides: Item[]` | "`Item` 모양의 항목이 여러 개 든 배열". `Item`은 루트의 `types.ts`에 있고, `import type { Item } from '@/types'`로 **타입만** 가져와요 (Day 14) |
| `useState(0)` | 처음 값이 숫자라 TS가 `index`를 number로 **추론**해요. 타입을 안 적어도 돼요 |
| `slides[index]` | 배열에서 지금 번호의 칸 (Day 04) |
| `index === 0 ? slides.length - 1 : index - 1` | 처음(0)이면 마지막 번호로, 아니면 하나 앞으로 (삼항 연산자) |
| `{index + 1} / {slides.length}` | 사람은 1부터 세니까 +1. "1 / 6" |
| `aria-label="이전 사진"` | 버튼 글자가 `←` 기호뿐이라, 낭독기가 "왼쪽 화살표"라고 읽지 않게 이름을 붙여요 |
| `max-w-2xl` | 슬라이드 최대 폭 42rem. ⚠️ 스타터 README대로 `max-w-md`는 간격 토큰(16px)이 돼서 쓰면 안 돼요 |

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 2분

`slides: Item[]`는 무엇을 약속하는 줄일까요? 한 문장으로 적고, `data/items.ts`의 첫 항목과 비교해 보세요. (힌트: 칸 이름과 칸마다 들어갈 값의 모양)

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

"1 / 6"에서 **이전(←)** 을 누르면 몇 번째, 어떤 장소가 나올까요? `data/items.ts`을 보고 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 홈 아래에 "아침 산책 코스" 사진과 `1 / 6`이 보여요.
- → 를 누르면 `2 / 6` "동네 북카페".
- 예상해 보기 답: 처음에서 ← 를 누르면 `6 / 6` "브런치 식당" (마지막으로 돌아가요).

### ✍️ 따라 치기 — Step 9. 화면 낭독기에게 알려 주기

⏱ 훈련생 실습 9분

`ImageSlider.tsx`의 `return (` 바로 위에 주석 한 줄, 그리고 `<section>`과 사진을 감싼 `<div>`를 아래처럼 바꿔요.
```tsx
  // ===== Step 9. 화면 낭독기에게 알려 주기 =====
```
```tsx
    <section
      aria-roledescription="carousel"
      aria-label="추천 장소"
      className="overflow-hidden rounded-lg border border-border bg-surface"
    >
      <div aria-live="polite">
        <div role="group" aria-roledescription="slide" aria-label={current.title}>
```
사진 `<p>` 다음의 `</div>` **바로 아래에 `</div>`를 하나 더** 닫아 주세요. (`<div>`를 하나 더 열었으니까요.)
```tsx
          <p className="px-md pt-md text-title font-bold">{current.title}</p>
        </div>
      </div>   {/* ← aria-live 를 닫는 줄 (새로 추가) */}
```
> ⚠️ `{/* ← ... */}`는 설명용이에요. 치지 않아도 돼요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `aria-roledescription="carousel"` | 낭독기가 "영역" 대신 "carousel"이라고 소개하게 해요 |
| `aria-label="추천 장소"` | 캐러셀의 이름. APG는 이름에 "캐러셀"이라는 말을 **또 넣지 말라고** 해요(위 속성이 이미 말해 주니까요) |
| `role="group"` + `aria-roledescription="slide"` | "이건 슬라이드 하나예요" |
| `aria-label={current.title}` | 슬라이드 이름은 **내용**으로. APG는 "1/6" 같은 번호보다 내용 이름을 권해요 |
| `aria-live="polite"` | 안의 내용이 바뀌면(다음 슬라이드) 낭독기가 하던 말을 마치고 새 내용을 읽어요 |

### ✍️ 따라 치기 — Step 10. 화살표 키로도 넘기기

⏱ 훈련생 실습 9분

`showNext` 함수 **아래**에 추가합니다.
```tsx
  // ===== Step 10. 화살표 키로도 넘기기 =====
  // React 의 KeyboardEvent<HTMLElement> → JSX 요소(<section>)에 단 키 이벤트
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
  }
```
맨 위 import 한 줄도 추가해요. (타입만 가져와요)
```tsx
import type { KeyboardEvent } from 'react';
```
그리고 `<section` 속성에 한 줄을 추가해요.
```tsx
    <section
      aria-roledescription="carousel"
      aria-label="추천 장소"
      onKeyDown={handleKeyDown}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `KeyboardEvent<HTMLElement>` | React JSX에 단 `onKeyDown`이 받는 이벤트의 타입. 꺾쇠 안은 이벤트가 달린 요소(`<section>`). 그래서 `event.key`가 글자라는 걸 TS가 알아요 |
| `import type { KeyboardEvent } from 'react'` | Step 3 `MobileMenu`의 `KeyboardEvent`는 import 없이 쓴 **브라우저 기본** 타입(`document`에 단 리스너용)이고, 여기는 **React의** 것을 import해요. 이름은 같고 `event.key`도 똑같이 써요. JSX 요소(`onKeyDown`)에는 React 것, `addEventListener`에는 브라우저 것이에요 |

### 💡 왜 `section`에 달았을까?

⏱ 강사 설명 2분

`onKeyDown`은 **포커스가 그 요소 안에 있을 때만** 불려요. 그래서 슬라이드 안의 ← → 버튼에 포커스가 있을 때만 화살표 키가 슬라이드를 넘겨요. 페이지 전체(`document`)에 달면 다른 곳에서 글을 읽다가 화살표 키를 눌러도 사진이 넘어가 버려요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`Tab`으로 **다음 사진(→)** 버튼에 포커스 → `Enter` 한 번 → 키보드 `→` 한 번 → 번호가 `3 / 6`이 돼요. 포커스는 그대로 버튼에 있어서 계속 누를 수 있어요.

> 🔊 **내레이터로 들어 보기(선택)**: `Ctrl + Win + Enter`로 Windows 내레이터를 켜고 → 버튼에 `Tab` → `Enter`. "동네 북카페" 같은 새 슬라이드 이름을 읽어 주면 성공. 끌 때도 `Ctrl + Win + Enter`. (읽는 문장은 내레이터 버전에 따라 달라요)

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`app/page.tsx`의 `<ImageSlider slides={items} />`를 `<ImageSlider slides={items.slice(0, 3)} />`로 바꿔 보세요.
→ 번호가 `1 / 3`이 되고, 3번째에서 →를 누르면 1번째로 돌아가요. `slides.length`로 계산했기 때문에 코드를 더 고칠 필요가 없어요. 확인 후 원래대로.

---

## 4. 포커스 관리 마무리 — 본문 바로가기·포커스 링

> ⏱ [둘째 날 2~3교시] 강사 설명 총 8분 · 훈련생 실습 총 19분 (합계 27분)

### 개념 이해

⏱ 강사 설명 2분

키보드 사용자는 페이지마다 헤더 메뉴를 `Tab`으로 다 지나야 본문에 닿아요. 그래서 **첫 번째 `Tab`에 "본문 바로가기" 링크**를 보여 주는 게 관례예요. 그리고 지금 포커스가 어디 있는지 **눈에 잘 보이는 테두리**가 필요해요.

### ✍️ 따라 치기 — Step 11. 본문 바로가기 링크

⏱ 훈련생 실습 8분

`app/layout.tsx`의 `<body ...>` **바로 아래**, `<CartProvider>` **위**에 추가합니다. (바로가기 링크는 장바구니 값을 쓰지 않으니 Provider 밖에 둬도 돼요)
```tsx
        {/* ===== Step 11. 본문 바로가기 링크 ===== */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-md focus:top-md focus:z-10 focus:rounded-md focus:bg-surface focus:px-md focus:py-sm"
        >
          본문 바로가기
        </a>
```
그리고 `<CartProvider>` 안의 `<main className=...>`에 `id="main"`을 추가해요.
```tsx
          <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-md py-lg">
            {children}
          </main>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `href="#main"` | 같은 페이지의 `id="main"` 위치로 이동 (W04 같은 페이지 `#id` 링크) |
| `sr-only` | 평소엔 화면에서 숨김(낭독기는 읽음) |
| `focus:not-sr-only` | 포커스를 받으면 다시 보이게 |
| `focus:absolute focus:left-md focus:top-md` | 보일 때 왼쪽 위에 떠 있게 |

> 💡 같은 페이지 안 `#` 링크라 `<a>`를 써요. 다른 **페이지**로 가는 링크만 `next/link`의 `Link`를 써요.

### ✍️ 따라 치기 — Step 12. 키보드 포커스 표시를 브랜드 색으로

⏱ 훈련생 실습 6분

`app/globals.css` **맨 아래**에 추가합니다.
```css
/* ===== Step 12. 키보드 포커스 표시를 브랜드 색으로 ===== */
/* :focus-visible → 키보드로 이동했을 때만 보이는 테두리 (마우스 클릭 때는 보통 안 보여요) */
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

1. 홈을 새로 고침 → 주소창 클릭 → `Tab` 한 번: 왼쪽 위에 **"본문 바로가기"** 가 나타나요. `Enter` → 다음 `Tab`은 헤더를 건너뛰고 본문의 "목록 보기" 버튼으로 가요.
2. `Tab`으로 이동할 때마다 파란 테두리(`--color-primary`)가 보여요. 마우스로 버튼을 클릭할 때는 보통 안 보여요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`outline: 2px solid` 의 `2px`를 `4px`로 바꿔 보세요. 테두리가 두꺼워져요. W3C의 WCAG 2.2는 포커스 표시가 **잘 보여야** 한다고 권해요. 우리 디자인에 맞는 두께로 정하고, Figma 시안에도 "Focus" 상태를 하나 그려 두면 좋아요.

### ⌨️ 키보드 점검표 (오늘 만든 것 전부)

⏱ 강사 설명 2분

마우스를 **손에서 놓고** 해 보세요. 프로젝트 1·2에서도 그대로 써요.
- [ ] `Tab`으로 모든 링크·버튼에 갈 수 있고, 순서가 화면 순서와 같다
- [ ] 포커스가 어디 있는지 항상 보인다
- [ ] `Enter`(링크·버튼), `Space`(버튼)로 누를 수 있다
- [ ] 메뉴·모달은 `Esc`로 닫히고, 닫히면 포커스가 연 버튼으로 돌아온다
- [ ] 모달이 열린 동안 `Tab`이 모달 밖으로 나가지 않는다
- [ ] 글자 없는 버튼(아이콘·화살표)에 `aria-label`이 있다

---

## 실습 과제

> ⏱ [둘째 날 3~4교시] 훈련생 실습 78분

### 기본 과제 — 사진 크게 보기 모달

⏱ 훈련생 실습 49분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

상세 페이지의 큰 사진을 누르면 모달로 크게 보여 주세요. 오늘 만든 `Modal.tsx`를 **그대로 다시 써요.**

1. `exercises/components/ImageZoomButton.tsx`를 `pro-ready/components/ImageZoomButton.tsx` 위치로 **복사**하고 TODO 1~4를 채우세요.
2. `app/items/[id]/page.tsx`를 **직접 고쳐요.**
   - `import ImageZoomButton from '@/components/ImageZoomButton';` 추가
   - 맨 위 `<Image ... />` 덩어리를 `<ImageZoomButton image={item.image} title={item.title} />` 한 줄로 바꾸기
   - 이제 이 파일에서 `Image`를 안 쓰니 맨 위 `import Image from 'next/image';` 줄도 지우기 (안 지우면 VS Code에서 그 줄이 흐리게 보이고, `npm run lint` 가 `'Image' is defined but never used` 경고(warning)를 보여 줘요. 경고라 빌드는 되지만 지워서 깨끗하게 둬요)

할 일 요약:
1. 열림 상태 만들기 (`useState`)
2. 모달을 연 버튼을 붙잡을 상자 만들기 (`useRef`)
3. 닫을 때 상태를 닫고 포커스를 버튼으로 돌려주는 `closeModal` 함수
4. `<Modal>`에 `open`, `onClose`, `title`을 넘기고 안에 큰 사진 넣기

확인: 사진에 `Tab` → `Enter`로 열리고, `Esc`로 닫히면 포커스가 사진 버튼으로 돌아오면 성공.

### 도전 과제 — 키보드로 움직이는 탭

⏱ 훈련생 실습 14분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md`를 읽고 상세 페이지에 "소개 / 방문 팁" 탭을 만들어 보세요. 화살표 키로 탭을 옮기는 것까지가 목표예요.

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev`로 실행되는 프로젝트)의 `components/ImageZoomButton.tsx`, `components/Tabs.tsx`, `app/items/[id]/page.tsx`에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 접근성 서브에이전트로 인터랙션 감사

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **6단계 · 팀 AI 운영** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) — 서브에이전트 | 점검 담당 | 서브에이전트 + **사람 시연**으로 이중 확인 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) Day 20 프로젝트의 `.claude/agents/a11y-reviewer.md` 를 이 프로젝트의 같은 위치로 복사해 와요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
a11y-reviewer 로 모바일 메뉴·모달·슬라이드를 점검해 줘. 키보드 동작 위주로.
```

3. **검증**: 보고서 항목을 키보드만으로 **직접 시연**해 확인하고 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| ``You're importing a module that depends on `useEffect` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.`` (빌드·개발 서버 오류. `` `useEffect` `` 자리에는 그 파일 import 줄의 훅 이름이 들어가요) | `MobileMenu.tsx` 등 훅을 쓰는 파일 첫 줄에 `'use client'`가 없음 | 파일 맨 위(주석 다음)에 `'use client';` |
| `error TS18047: 'openButtonRef.current' is possibly 'null'.` (빌드·에디터 빨간 줄) | `useRef<…>(null)` 상자는 처음에 비어 있는데 `?.` 없이 `.focus()`를 부름 | `openButtonRef.current?.focus()` 또는 `if (!openButtonRef.current) return;` |
| 모달을 닫아도 포커스가 버튼으로 안 돌아옴 (오류 없음) | 요소에 `ref={openButtonRef}`를 안 달았음 — `?.`가 빈 상자를 조용히 건너뜀 | 포커스를 돌려줄 버튼에 `ref={openButtonRef}` |
| `Esc`로 닫은 뒤 버튼을 눌러도 모달이 **다시 안 열림** | `<dialog>`에 `onClose`를 안 달아서 state가 계속 `true` (값이 안 바뀌니 이펙트도 안 돌아요) | `<dialog onClose={onClose}>` |
| 모달이 화면 왼쪽 위에 붙어 나옴 | Tailwind 기본 스타일이 `margin`을 0으로 | `<dialog>`에 `m-auto` |
| "메뉴" 버튼이 넓은 화면에서도 보임 / 좁은 화면에서 안 보임 | `sm:hidden`·`hidden sm:block`을 반대로 씀 | 모바일용 `<nav>`는 `sm:hidden`, 넓은 메뉴는 `hidden sm:block` |
| 펼친 메뉴가 화면 맨 위에 붙어 나옴 | `<header>`에 `relative`가 없음 | `<header className="relative ...">` |
| HTML 검사기 `The "aria-controls" attribute must point to an element in the same document.` | 메뉴 목록을 `{isOpen && ...}`로 그려서, 닫혀 있을 때 `id="mobile-menu"`가 없음 | 목록은 늘 그리고 `hidden={!isOpen}`으로 숨기기 (Step 2) |
| 화살표 키를 눌러도 슬라이드가 안 넘어감 | 포커스가 슬라이드 **밖**에 있음 (정상) 또는 `onKeyDown`을 `<section>`이 아닌 곳에 담 | 슬라이드 안 버튼에 `Tab`으로 들어간 뒤 화살표 키 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `aria-expanded`, `aria-controls`, `aria-label`, `aria-live`가 각각 무엇을 알려 주는지 말할 수 있다
- [ ] `useState`(화면에 보이는 값)와 `useRef`(진짜 요소 붙잡기)의 차이를 말할 수 있다
- [ ] `useRef<HTMLButtonElement>(null)`의 `null`이 왜 있는지, `?.`로 어떻게 다루는지 말할 수 있다
- [ ] `<dialog>`를 `useEffect`에서 `showModal()`/`close()`로 여닫고, `onClose`로 state를 맞출 수 있다
- [ ] 메뉴·모달을 닫으면 포커스를 연 버튼으로 돌려준다
- [ ] 위의 ⌨️ 키보드 점검표를 마우스 없이 통과한다
- [ ] `npm run build`와 `npm run lint`가 통과한다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`pro-ready`는 새 프로젝트이니 **새 저장소**로 올려요. (R02에서 이 저장소를 Vercel에 연결해 배포해요.)

1. `pro-ready` 터미널에서 (개발 서버는 `Ctrl + C`로 끄고):
```bash
git init
git add .
git commit -m "feat: 접근성 있는 모바일 메뉴·모달·슬라이드 추가"
```
2. GitHub에서 **New repository** → 이름 `pro-ready`, **Public**, README·.gitignore 추가는 **체크하지 않기** → **Create repository**.
3. 만들어진 화면의 "…or push an existing repository from the command line" 세 줄을 복사해 실행해요. (Day 10과 같아요)
```bash
git remote add origin https://github.com/내아이디/pro-ready.git
git branch -M main
git push -u origin main
```
과제를 하면서 의미 있는 단위마다 커밋해 보세요.
```bash
git add .
git commit -m "feat: 상세 사진 크게 보기 모달"
git push
```
> 💡 `git init`을 했는데 이미 저장소라는 말이 나오면, 스타터를 복사할 때 `.git` 폴더까지 같이 온 거예요. 그대로 `git add .`부터 하면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘은 "키보드로도 되나?"를 손으로 점검했어요. 다음 시간(R02)에는 **도구로** 점검해요. Chrome DevTools 기기 모드로 320·768·1280px을 확인하고, **Lighthouse**로 성능·접근성 점수를 받아 고치고, ESLint와 W3C HTML 검사기까지 돌려서, 프로젝트마다 다시 쓸 **품질 점검표**를 만들어요.
