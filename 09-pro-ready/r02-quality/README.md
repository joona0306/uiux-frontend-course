# R02. 반응형·품질 점검 (DevTools 기기 모드, Lighthouse, ESLint, HTML 검사)

> 📅 과정 143~144일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 97분 · 훈련생 실습 총 303분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 시안을 넘기기 전에 Figma에서 **프레임마다 겹침·잘림을 훑고, 대비 플러그인을 돌리는 것**처럼, 코드도 내보내기 전에 점검해요.
> 오늘은 "눈으로 대충"이 아니라 **도구로, 숫자와 문장으로** 점검하고 고치는 순서를 익히고, 프로젝트마다 다시 쓸 **품질 점검표**를 채워요.

> 🔤 TypeScript 표기가 낯설면 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] DevTools 기기 모드로 320·768·1280px을 확인하고, 가로 넘침을 찾아 고칠 수 있다.
- [ ] Lighthouse 보고서에서 통과 못 한 항목을 읽고, 대비·이미지 문제를 고친 뒤 다시 돌려 확인할 수 있다.
- [ ] ESLint와 W3C HTML 검사기 결과를 읽고, 그 결과를 품질 점검표에 기록할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 기기 모드 (Device Mode) | Chrome DevTools에서 화면 너비를 휴대폰·태블릿처럼 바꿔 보는 기능. **흉내**일 뿐 진짜 기기는 아니에요 |
| 가로 넘침 (Overflow) | 내용이 화면보다 넓어서 **좌우로 스크롤**이 생기는 것. 휴대폰에서 가장 흔한 문제 |
| Lighthouse (라이트하우스) | Chrome에 들어 있는 자동 점검 도구. 성능·접근성·권장사항·검색엔진 최적화 4가지를 0~100점으로 |
| 감사 항목 (Audit) | Lighthouse가 검사하는 항목 하나하나. 예: "이미지에 alt가 없음" |
| LCP (Largest Contentful Paint) | 첫 화면에서 **가장 큰 그림·글 덩어리**가 보이기까지 걸린 시간. 보통 큰 사진 |
| 대비 (Contrast ratio) | 글자색과 배경색의 밝기 차이. 본문 글자는 **4.5 : 1 이상**이 기준(WCAG AA) |
| `sizes` | `Image`에 "이 사진은 화면에서 실제로 이 정도 폭이에요"라고 알려 주는 속성. 브라우저가 알맞은 크기 파일을 고르게 해요 |
| `fetchPriority="high"` | "이 그림 먼저 받아 줘" |
| `loading="eager"` | "미루지 말고 바로 받아 줘". `next/image`의 기본값은 `lazy`(화면 가까이 올 때 받기) |
| `prefers-reduced-motion` | 운영체제의 "애니메이션 줄이기" 설정을 CSS에서 알아보는 조건 |
| `@typescript-eslint/…` 규칙 | ESLint가 **TypeScript 코드의 습관**을 검사하는 규칙 묶음. 예: `no-explicit-any`(`any` 쓰지 마), `no-unused-vars`(안 쓰는 변수) |
| W3C HTML 검사기 | 웹 표준 단체(W3C)가 운영하는 HTML 문법 검사 사이트 (validator.w3.org/nu) |
| Error / Warning / Info | 검사 결과의 무게: 꼭 고칠 것 / 고치면 좋은 것 / 참고 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

1. R01에서 만든 `pro-ready`를 VS Code로 열어요.
2. **점검은 배포용으로 만든 사이트에서** 해요. 개발 서버(`npm run dev`)는 고친 곳을 바로 보여 주느라 느리고 무거워서, 성능 점수가 실제보다 나쁘게 나와요.
   ```bash
   npm run build
   npm run start
   ```
   http://localhost:3000 이 열리면 준비 끝. (코드를 고친 뒤에는 `Ctrl + C` → `npm run build` → `npm run start`를 다시 해야 반영돼요.)
3. Chrome **시크릿 창**(`Ctrl + Shift + N`)으로 http://localhost:3000 을 열어요. 확장 프로그램이 점수에 끼어들지 않게요(Chrome 문서가 시크릿 모드를 권해요).
4. 강의 자료의 `09-pro-ready/r02-quality/quality-checklist.md`를 `pro-ready/docs/quality-checklist.md`로 **복사**해요. 오늘 결과를 여기에 적어요. (`docs` 폴더가 없으면 만들어요)

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 반응형 점검 — DevTools 기기 모드

> ⏱ [첫날 1교시] 강사 설명 총 14분 · 훈련생 실습 총 20분 (합계 34분)

### 개념 이해

⏱ 강사 설명 7분

Figma에서 Mobile(360)·Tablet·Desktop 프레임을 따로 그렸죠. 코드는 **하나**인데 너비에 따라 모양이 바뀌니, 대표 너비마다 직접 확인해야 해요.

| 너비 | 왜 이 너비? |
|---|---|
| **320px** | 아주 좁은 휴대폰. DevTools의 **Mobile S** 버튼. 여기서 안 깨지면 대부분 안 깨져요 |
| **768px** | 태블릿 세로. Tailwind `md` 경계 |
| **1280px** | 흔한 노트북. 최대 폭(`max-w-5xl`)이 잘 잡히는지 |

### ✍️ 따라 해 보기 — Step 1. 기기 모드로 320·768·1280 점검하기

⏱ 훈련생 실습 8분

1. `F12` → DevTools 위쪽의 기기 모양 아이콘(**Toggle device toolbar**)을 눌러요. (DevTools가 열린 상태에서 단축키 `Ctrl + Shift + M`도 같아요)
2. 화면 위 **Dimensions** 가 **Responsive** 인지 확인하고, 너비 칸에 `320` 입력 → `Enter`. (그 아래 막대의 **Mobile S** 를 눌러도 320px이에요)
3. 홈(`/`), 목록(`/items`), 상세(`/items/1`)를 차례로 보며 확인해요: 가로 스크롤, 잘린 글자, 겹친 요소.
4. 콘솔(**Console** 탭)에 아래 한 줄을 **쳐서** 넘침을 숫자로 확인해요.
```js
document.documentElement.scrollWidth > document.documentElement.clientWidth
```
5. 너비를 `768`, `1280`으로 바꿔 3~4를 반복하고 점검표 1절에 적어요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`pro-ready` 홈을 320px에서 볼 때 4번 콘솔 결과는 `true`일까요 `false`일까요? 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 4분

`false`가 나오면 가로 넘침이 **없다**는 뜻이에요. (`scrollWidth`=페이지 전체 폭, `clientWidth`=보이는 폭. 전체가 더 넓으면 `true`)
`pro-ready`는 세 너비 모두 `false`여야 해요. 실습 과제의 연습 사이트에서는 `true`가 나오는 곳을 찾게 될 거예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `document.documentElement` | `<html>` 요소 = 페이지 전체 |
| `.scrollWidth` | 스크롤해야 보이는 부분까지 합친 **전체 폭** |
| `.clientWidth` | 지금 화면에 보이는 폭 |

> 💡 `true`가 나왔을 때 **범인 찾기**: 콘솔에 아래를 쳐 보세요. 화면 오른쪽 밖으로 나간 요소 목록이 나와요. 맨 앞(가장 바깥) 요소부터 봐요.
> ```js
> [...document.querySelectorAll('body *')].filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth)
> ```

> ⚠️ 기기 모드는 **흉내**예요. Chrome 문서도 "실제 기기에서 확인하라"고 해요. 배포한 뒤(8장) 내 휴대폰으로도 꼭 열어 보세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

Dimensions 목록에서 실제 기기 하나(예: iPhone 계열)를 골라 보세요. 너비뿐 아니라 높이·화면 비율도 바뀌어요. 점검표에는 "320/768/1280 + 내 휴대폰" 정도면 충분해요.

---

## 2. Lighthouse — 점수보다 "항목"을 읽기

> ⏱ [첫날 1~2교시] 강사 설명 총 9분 · 훈련생 실습 총 11분 (합계 20분)

### ✍️ 따라 해 보기 — Step 2. Lighthouse 실행하고 읽기

⏱ 훈련생 실습 7분

1. 시크릿 창에서 http://localhost:3000 을 열고 `F12` → 위쪽 탭 중 **Lighthouse** (안 보이면 `»` 를 눌러 찾아요).
2. 설정을 이렇게 맞춰요. (화면 글자는 Chrome 버전·언어에 따라 조금 달라요)
   | 항목 | 고를 것 |
   |---|---|
   | Mode | **Navigation** (기본값, 새로 열면서 측정) |
   | Device | **Mobile** |
   | Categories | 4개 모두 (Performance, Accessibility, Best practices, SEO) |
3. **Analyze page load** → 30~60초 기다리면 보고서가 나와요.

### 🔍 결과 확인 — 우리가 실제로 받은 결과

⏱ 훈련생 실습 4분

R01을 막 끝낸 `pro-ready` 홈을 Lighthouse 13.6(모바일)으로 돌렸을 때 이런 결과가 나왔어요. 여러분 숫자는 컴퓨터마다 달라요.

| 분류 | 점수 | 통과 못 한 주요 항목 |
|---|---|---|
| Performance (성능) | 76 | **LCP request discovery**, Largest Contentful Paint 등 |
| Accessibility (접근성) | 100 | — |
| Best Practices (권장사항) | 100 | — |
| SEO (검색엔진 최적화) | 100 | — |

점수 색은 0–49 빨강, 50–89 주황, 90–100 초록이에요(Chrome 문서).

### 📖 보고서 읽는 순서

⏱ 강사 설명 4분

1. 분류 점수를 누르면 아래로 그 분류의 항목이 펼쳐져요.
2. 빨간 세모·주황 네모 항목을 눌러 펼치면 **어느 요소가** 문제인지 HTML 조각이 보여요. (예시는 3장에서 일부러 만들어 봐요)
3. 항목 설명의 **Learn …** 링크를 누르면 고치는 법 문서가 열려요.
4. 점검표 3절 표에 **영어 원문 그대로** 적어요. 나중에 검색하기 쉬워요.

### 💡 성능 점수가 들쭉날쭉해요

⏱ 강사 설명 5분

같은 페이지를 다시 돌려도 성능 점수가 10점 넘게 오르내릴 수 있어요. Chrome 문서도 점수 변동의 많은 부분은 Lighthouse 탓이 아니라 **컴퓨터 상태·네트워크·확장 프로그램** 때문이라고 해요.
- 2~3번 돌려 **가운데 값**을 적어요.
- 점수 숫자보다 **항목**을 고쳐요. "Reduce unused JavaScript" 같은 항목에는 Next.js가 넣은 코드도 섞여 있어서, 우리가 다 고칠 수는 없어요.
- 접근성·권장사항·SEO는 거의 변하지 않으니 **90 이상**을 목표로 해요.

---

## 3. 대비 — 보조 글자색은 흰 바탕에서만

> ⏱ [첫날 2~3교시] 강사 설명 총 17분 · 훈련생 실습 총 25분 (합계 42분)

### 개념 이해

⏱ 강사 설명 7분

스타터 토큰에는 보조 글자색 `--color-text-muted`(`#6b7280`)가 있어요. 이 색은 **바탕에 따라** 기준을 넘기도, 못 넘기도 해요.

| 글자색 | 흰 바탕 `bg-surface` (`#ffffff`) 위 | 회색 페이지 바탕 `bg-background` (`#f3f4f6`) 위 |
|---|---|---|
| `text-text-muted` (`#6b7280`) | 4.83 ✅ | **4.39 ❌** (기준 4.5) |
| `text-text` (`#111827`) | 17.74 ✅ | 16.12 ✅ |

그래서 우리 규칙은 **"보조 글자색은 흰 바탕(카드·헤더·모달 안)에서만, 회색 페이지 바탕 위 글자는 `text-text`"** 예요(스타터 README "디자인 토큰"과 같아요). 토큰 값은 바꾸지 않아요.

### 💥 일부러 만들어 보기 — Step 3. 대비 실패를 일부러 만들고 고치기

⏱ 훈련생 실습 9분

1. `app/page.tsx`의 설명 문장 `<p className="max-w-xl text-body text-text">`에서 `text-text`를 **`text-text-muted`로 바꾸고** 저장해요. 바로 위에 Step 주석도 쳐 두세요.
```tsx
      {/* ===== Step 3. 대비 실패를 일부러 만들고 고치기 ===== */}
      {/* 회색 페이지 바탕(bg-background) 위 글자는 text-text. text-text-muted 는 흰 바탕(bg-surface)에서만 */}
      <p className="max-w-xl text-body text-text-muted">
```
2. `Ctrl + C` → `npm run build` → `npm run start` → 시크릿 창에서 Lighthouse를 다시 돌려요.

### 🔍 결과 확인 — 접근성 항목 읽기

⏱ 훈련생 실습 4분

**Accessibility**가 100에서 떨어지고, 아래 항목이 생겨요. (우리가 같은 문장을 `text-text-muted`로 두고 돌렸을 때 접근성 96이었어요)
```
Background and foreground colors do not have a sufficient contrast ratio.
<p class="max-w-xl text-body text-text-muted">
Element has insufficient color contrast of 4.39 (foreground color: #6b7280,
background color: #f3f4f6, font size: 10.5pt (14px), font weight: normal).
Expected contrast ratio of 4.5:1
```
- `foreground color`(글자색) `#6b7280`, `background color`(바탕색) `#f3f4f6`, 둘의 대비 4.39.
- `Expected contrast ratio of 4.5:1` — 14px 보통 굵기 글자의 기준은 4.5예요.

### ✍️ 따라 해 보기 — DevTools로 대비 직접 보기

⏱ 훈련생 실습 7분

1. DevTools 왼쪽 위 **화살표 아이콘(Inspect)** 을 누르고, 그 설명 문장에 마우스를 올려요. 말풍선에 대비 숫자와 **경고 표시**가 보여요.
2. 문장을 클릭 → 오른쪽 **Styles** 에서 `color` 옆의 작은 색 네모를 눌러 **색 선택기(Color Picker)** 를 열어요.
3. **Contrast ratio** 를 펼치면 AA·AAA 기준을 넘었는지 보여요.

### ✍️ 고치기 — 두 가지 방법 중 하나

⏱ 강사 설명 6분

| 방법 | 코드 | 언제 |
|---|---|---|
| ① 글자색을 바꾸기 | `text-text-muted` → **`text-text`** (Step 3 주석 아래 원래대로) | 페이지 바탕에 바로 놓인 글. 우리 예시는 이걸로 |
| ② 바탕을 흰색으로 | 문장을 `bg-surface` 상자(카드) 안으로 옮기기 | 시안에서 그 글이 원래 카드 안에 있을 때 |

고친 뒤 다시 빌드 → Lighthouse → **Accessibility 100**으로 돌아오면 끝. 점검표 4절에 "어디서, 무엇을, 어떻게 고쳤는지" 적어요.

### 💡 왜 토큰을 바꾸지 않을까?

⏱ 강사 설명 4분

토큰 하나를 바꾸면 사이트 전체와 Figma 시안이 같이 바뀌어요. 이 색은 흰 바탕 위에서는 문제가 없으니, 토큰은 그대로 두고 **쓰는 자리의 규칙**으로 지켜요. 디자인 시스템 문서(F06 `ds-rules`)에도 "보조 글자색은 흰 바탕에서만"을 한 줄 적어 두면 시안과 코드가 같이 지켜져요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

홈 `<h1>`에 `text-text-muted`를 줘 보고 Lighthouse를 돌려 보세요. `text-heading`(32px)은 **큰 글자**라 기준이 3:1로 낮아서 4.39도 통과해요. 큰 제목과 본문 글자의 기준이 다르다는 걸 확인했으면 원래대로 돌려요.

---

## 4. 이미지 — 먼저 받을 것, 알맞은 크기

> ⏱ [첫날 3~4교시] 강사 설명 총 15분 · 훈련생 실습 총 32분 (합계 47분)

### 개념 이해

⏱ 강사 설명 4분

성능 항목 중 **LCP request discovery**를 펼쳐 보면 이런 체크 목록이 보였어요.
```
fetchpriority=high should be applied           ✗
Request is discoverable in initial document    ✗
LCP resources shouldn't use loading=lazy       ✗
<img alt="아침 산책 코스" loading="lazy" ...>
```
첫 화면의 큰 그림(LCP)이 **슬라이드의 첫 사진**인데, `next/image` 기본값인 `loading="lazy"`(나중에 받기)로 되어 있다는 뜻이에요. Next.js 공식 문서는 이런 그림에 대부분 **`loading="eager"` 또는 `fetchPriority="high"`** 를 쓰라고 해요. (예전 자료나 AI가 권하는 `priority`는 Next.js 16에서 권장하지 않아요)

### ✍️ 따라 치기 — Step 4. 첫 화면의 큰 사진 먼저 받기

⏱ 훈련생 실습 14분

`components/ImageSlider.tsx`의 `<Image` 속성에서 `height={450}` **아래**에 추가해요.
```tsx
            // ===== Step 4. 첫 화면의 큰 사진 먼저 받기 =====
            // 첫 화면에서 가장 큰 그림(LCP)이라 미루지 말고(eager) 먼저(high) 받아요
            loading="eager"
            fetchPriority="high"
```
상세 페이지 `app/items/[id]/page.tsx`의 `<Image`에도 `height={450}` **아래**에 추가해요. (R01 기본 과제로 `ImageZoomButton`을 넣었다면, 그 파일의 **버튼 안** `Image`에 넣어요)
```tsx
        // Step 4 — 상세 페이지 첫 화면의 큰 사진
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 992px, 100vw"
```
> ⚠️ JSX 속성 사이의 `//` 주석은 그대로 쳐도 돼요. (우리가 빌드로 확인했어요) 헷갈리면 주석은 빼고 속성만 쳐도 돼요.

### ✍️ 따라 치기 — Step 5. 실제 보이는 크기 알려 주기(sizes)

⏱ 훈련생 실습 11분

`sizes`가 없으면 브라우저는 "이 사진은 화면 폭 가득(100vw)"이라고 가정해서, 작게 보이는 사진도 큰 파일을 받을 수 있어요(Next.js 문서). 실제 폭을 알려 줘요.

`components/ImageSlider.tsx`의 `fetchPriority="high"` **아래**에:
```tsx
            // ===== Step 5. 실제 보이는 크기 알려 주기(sizes) =====
            // 슬라이드는 최대 672px(max-w-2xl), 그보다 좁은 화면에서는 화면 폭 가득
            sizes="(min-width: 704px) 672px, 100vw"
```
`components/Card.tsx`의 `height={450}` **아래**에:
```tsx
        // Step 5 — 목록 격자: 1024px 이상 3열, 640px 이상 2열, 그보다 좁으면 1열
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `(min-width: 704px) 672px` | 화면이 704px 이상이면 이 사진은 672px로 보여요 (672 + 좌우 여백 16×2) |
| `, 100vw` | 그 밖(좁은 화면)에는 화면 폭 가득 |
| `(min-width: 1024px) 33vw` | 3열 격자라 화면의 약 3분의 1 |
| 쉼표 순서 | 앞에서부터 처음 맞는 조건을 써요. 넓은 조건을 **먼저** |

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`npm run build` → `npm run start` 후 홈의 슬라이드 사진을 Elements 탭에서 보면, `<img>`의 `loading` 속성 값은 무엇일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 4분

`loading="eager" fetchPriority="high" sizes="(min-width: 704px) 672px, 100vw" srcSet="…640w, …750w, …"` 처럼 나와요. `sizes`를 넣자 `srcSet`에 `640w`, `750w`… 여러 크기가 생겼어요. Lighthouse를 다시 돌리면 **LCP request discovery** 항목이 통과 목록으로 옮겨가요(우리 결과에서도 사라졌어요).

### 💡 파일 자체도 가볍게

⏱ 강사 설명 4분

`next/image`는 받는 쪽에 맞게 크기를 줄여 주지만, **원본**이 너무 크면 빌드·배포가 무거워져요. 사진을 `public/images/`에 넣기 전에 Figma에서 실제로 쓰는 크기의 2배 정도로 내보내고(예: 화면 800px이면 1600px), 사진은 JPG·WebP로 내보내세요.

---

## 5. 움직임 줄이기 — Rendering 탭

> ⏱ [첫날 4교시] 강사 설명 총 4분 · 훈련생 실습 총 20분 (합계 24분)

### 개념 이해

⏱ 강사 설명 4분

어지럼증 등으로 운영체제에서 **"애니메이션 줄이기"** 를 켠 사람이 있어요. CSS의 `prefers-reduced-motion`으로 그 설정을 알 수 있어요. DevTools의 **Rendering** 탭에서 그 설정을 켠 것처럼 흉내 낼 수 있어요.

### ✍️ 따라 치기 — Step 6. 움직임 줄이기 설정 존중하기

⏱ 훈련생 실습 16분

`app/globals.css` **맨 아래**에 추가해요.
```css
/* ===== Step 6. 움직임 줄이기 설정 존중하기 ===== */
/* 운영체제에서 "애니메이션 줄이기"를 켠 사람에게는 전환 효과를 거의 0초로 */
@media (prefers-reduced-motion: reduce) {
  *,
  ::before,
  ::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

1. DevTools에서 `Ctrl + Shift + P` → `rendering` 입력 → **Show Rendering** → `Enter`. (또는 오른쪽 위 **⋮ More options → More tools → Rendering**)
2. **Emulate CSS media feature prefers-reduced-motion** 을 `prefers-reduced-motion: reduce`로.
3. 홈의 "목록 보기" 버튼에 마우스를 올려 보세요. 색이 **스르륵** 바뀌던 것(`transition-colors`)이 **바로** 바뀌어요.
4. 확인 후 **No emulation**으로 돌려놓아요.

> 💡 같은 곳의 **Emulate CSS media feature prefers-color-scheme** 으로 다크 모드도 흉내 낼 수 있어요. 다크 모드를 만들었다면 함께 점검하세요.

---

## 6. ESLint — 코드 습관 검사

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 10분 · 훈련생 실습 총 16분 (합계 26분)

### 개념 이해

⏱ 강사 설명 10분

Day 24에서 `npm run lint`를 처음 돌렸죠. Next.js 16부터는 `next lint` 명령이 없어지고 **ESLint를 직접**(`eslint`) 실행해요. 우리 설정(`eslint.config.mjs`)은 Next.js 공식 권장 설정 두 가지예요. `core-web-vitals`(성능·접근성·React 규칙)와 **`typescript`**(TypeScript 규칙, `@typescript-eslint`).

| 잡아 주는 것 (예) | 규칙 이름 |
|---|---|
| `<img>` 대신 `next/image`를 쓰라 | `@next/next/no-img-element` |
| `<img>`에 `alt`가 없다 | `jsx-a11y/alt-text` |
| 훅을 조건문 안에서 부른다 등 | `react-hooks/...` |
| `any`를 쓴다 (타입 검사를 꺼 버림) | `@typescript-eslint/no-explicit-any` — **error** |
| 만들고 쓰지 않은 변수·import | `@typescript-eslint/no-unused-vars` — warning |

> 💡 같은 `npm run lint`인데 심각도가 달라요. `any`는 **error**, 안 쓰는 변수는 **warning**이에요. `build`는 ESLint를 돌리지 않아서 error가 있어도 빌드는 통과해요(우리가 확인했어요). 그래서 배포 전에 `npm run lint`를 **따로** 돌려야 해요.

### 💥 일부러 틀려 보기 — Step 7. ESLint 경고 읽기

⏱ 훈련생 실습 7분

`app/page.tsx`의 `<h1 ...>` **바로 아래**에 한 줄을 넣고 저장 → 터미널에서 `npm run lint`.
```tsx
      <img src="/images/river.jpg" />
```
```
C:\...\pro-ready\app\page.tsx
  10:7  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. ...  @next/next/no-img-element
  10:7  warning  img elements must have an alt prop, either with meaningful text, or an empty string for decorative images  jsx-a11y/alt-text

✖ 2 problems (0 errors, 2 warnings)
```
- `10:7` = 10번째 줄 7번째 글자. (넣은 위치에 따라 숫자는 달라요)
- 한 줄에서 경고 **2개**: 하나는 성능(`next/image` 써라), 하나는 접근성(`alt` 넣어라).
- `warning`은 빌드를 막지 않지만, 점검표 기준은 **0개**예요.

확인했으면 그 줄을 지우고 `npm run lint`를 다시 → 아무것도 안 나오면 통과.

### 💥 일부러 틀려 보기 — Step 7½. TypeScript 규칙 경고 읽기

⏱ 훈련생 실습 9분

`app/page.tsx`의 `HomePage` **위**에 함수 하나와 변수 하나를 넣고 저장 → `npm run lint`.
```tsx
function formatHours(open: any, close: any) {
  return `${open} ~ ${close}`;
}
```
그리고 `HomePage` 함수 안 맨 위에 `const maxSellers = 30;`을 넣어요. (쓰지 않을 변수예요)
```
app\page.tsx
   5:28  error    Unexpected any. Specify a different type          @typescript-eslint/no-explicit-any
   5:40  error    Unexpected any. Specify a different type          @typescript-eslint/no-explicit-any
  10:9   warning  'maxSellers' is assigned a value but never used   @typescript-eslint/no-unused-vars

✖ 3 problems (2 errors, 1 warning)
```
(실제 출력은 칸 사이가 더 넓고 파일 전체 경로가 맨 위에 나와요. 줄·칸 숫자는 넣은 위치에 따라 달라요)
- `5:28` = 5번째 줄 28번째 글자. `any`가 **두 번** 있어서 두 개예요.
- `any`는 "이 값은 아무거나"라며 타입 검사를 **끄는** 표기예요([읽기 사전](../../docs/shared/ts-reading.md) 3절). 고치는 법: 실제 타입(`string`)으로 바꾸기. `maxSellers`는 쓰지 않는 값이니 **지우기**.
- `error`와 `warning`의 차이: error가 있으면 `npm run lint`가 **실패**(종료 코드 1)로 끝나요. 우리 점검표 기준은 둘 다 **0개**예요.

확인했으면 두 줄을 지우고 `npm run lint`를 다시 → 아무것도 안 나오면 통과.

---

## 7. 배포하고 HTML 검사

> ⏱ [둘째 날 1교시] 강사 설명 총 7분 · 훈련생 실습 총 13분 (합계 20분)

### 개념 이해

⏱ 강사 설명 4분

W3C 검사기는 **인터넷 주소**를 받아 검사해요. `localhost`는 내 컴퓨터 안 주소라 검사기가 못 들어와요. 그래서 먼저 배포해요. Next.js가 **실제로 만든 HTML**을 검사하는 거라, JSX만 봐서는 모르는 문제(예: 목록 안에 `<div>`, 링크 안에 버튼)를 찾아요.

### ✍️ 따라 해 보기 — Step 8. 배포하고 W3C 검사기로 검사하기

⏱ 훈련생 실습 8분

1. 오늘 작업을 커밋·푸시해요(맨 아래 "오늘 작업 커밋하기").
2. **Vercel 배포** — Day 24 6장 순서 그대로: vercel.com → **Add New… → Project** → `pro-ready` **Import** → **Deploy**. 주소(`https://pro-ready-○○.vercel.app`)를 점검표 맨 위에 적어요.
3. https://validator.w3.org/nu/ 을 열어요. 검사 방식이 **address**(주소)인지 확인하고 **Document URL** 칸에 배포 주소를 넣고 검사 버튼을 눌러요. (화면 글자·버튼 위치는 검사기 버전에 따라 조금 달라요)
4. `/items/1` 같은 다른 페이지 주소도 하나 더 검사해요.
5. **배포 주소로 Lighthouse를 한 번 더** 돌려요. 시크릿 창에서 배포 주소를 열고 Step 2와 같은 설정(Navigation, Mobile, 4개 분류)으로. 로컬(`npm run start`) 결과와 함께 점검표 3절에 적고, 점검표 맨 위 "점검한 주소"는 배포 주소로 써요. (배포된 사이트는 네트워크를 거쳐서 성능 숫자가 로컬과 달라요. 그래서 둘 다 적어요)

### 🔍 결과 확인 — 메시지 읽기

⏱ 훈련생 실습 5분

R01을 막 끝낸 `pro-ready` 상세 페이지(Step 4 전)를 validator.w3.org로 검사했을 때 **Error는 0개**, 대신 이런 **Info**가 여러 줄 나왔어요.
```
Info: Trailing slash on void elements has no effect and interacts badly with unquoted attribute values.
… <meta charSet="utf-8"/><meta …
```
- `<meta ... />`처럼 끝에 `/`를 붙인 건 **Next.js가 만든 HTML**이에요. 동작에 문제가 없는 참고(Info)라 넘어가요.
- **Error**가 나오면 `extract`(문제 부분 HTML)를 보고 **우리 코드에서 온 것인지** 확인해요. 우리 코드면 고치고, Next.js가 자동으로 만든 `<link>`·`<script>` 줄이면 점검표에 적기만 해요.
- 체크박스 **errors & warnings only** 를 켜면 Info를 숨길 수 있어요.
- 검사기 판에 따라 표준 속성 `fetchpriority`·`imagesrcset` 이 Error로 나올 수 있어요. 이 두 가지는 기록만 하고 예외로 둬요. (우리가 다른 판의 Nu 검사기로 확인했을 때 나왔어요. Step 4에서 일부러 넣은 `fetchPriority`와, Next.js가 만든 `<link rel="preload">` 줄이에요. 같은 줄에 붙어 나오는 `imagesizes`, `missing … "href"` 메시지도 같은 원인이에요)

### 💡 휴대폰으로도

⏱ 강사 설명 3분

배포 주소를 휴대폰으로 열어 1장 점검을 한 번 더 해요. 기기 모드에서 못 본 문제(글자 크기, 손가락으로 누르기 어려운 버튼)가 보여요.

---

## 8. 점검표 채우기

> ⏱ [둘째 날 1교시] 훈련생 실습 7분

### ✍️ 따라 해 보기 — Step 9. 점검표 채우기

⏱ 훈련생 실습 7분

`docs/quality-checklist.md`의 1~8절을 오늘 결과로 채워요. 고친 것은 "고친 방법"과 "다시 돌린 결과"까지. 못 고친 것은 맨 아래 "다음에 고칠 것"에.

> 💡 이 점검표는 R05(개인 실습)와 프로젝트 1·2에서 **그대로** 다시 써요. 프로젝트 1·2에서는 기능 동결 뒤 한 번, 발표 전 한 번 채우는 걸 권해요.

---

## 실습 과제

> ⏱ [둘째 날 1~4교시] 훈련생 실습 144분

### 기본 과제 — 문제를 숨겨 둔 사이트 고치기

⏱ 훈련생 실습 91분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/quality-lab/`은 **문제를 일부러 숨겨 둔** 작은 Next.js 사이트("동네 플리마켓")예요.
1. `exercises/quality-lab` 폴더를 내 작업 폴더로 **복사** → VS Code로 열기 → `npm install` → `npm run build` → `npm run start`.
2. 오늘 순서(기기 모드 → Lighthouse → ESLint → HTML 검사)로 문제를 찾아 `quality-checklist.md`(이 폴더 것을 복사)에 적어요.
   - HTML 검사는 이 사이트를 배포하지 않으니, 검사기에서 **text input**(직접 입력) 방식을 골라, 브라우저에서 `Ctrl + U`(페이지 소스 보기) → 전체 복사 → 붙여 넣기로 검사해요.
3. 찾은 문제를 고치고 다시 돌려서 **접근성·SEO 100, 320px 가로 넘침 없음, `npm run lint` 0개**를 만들어요.

할 일 요약 — 숨겨 둔 문제는 **11개**예요 (`app/layout.tsx` 2개, `app/page.tsx` 9개):
1. 검색 결과에 보일 설명이 없다 (SEO)
2. 문서 언어가 없다 (접근성·HTML 검사)
3. 이미지가 `<img>`이고 `alt`가 없다 (ESLint 2개·접근성)
4. 제목 순서가 건너뛴다 (접근성)
5. 목록 안에 목록 항목이 아닌 것이 있다 (접근성·HTML 검사)
6. 320px에서 가로 스크롤이 생긴다 (기기 모드)
7. 회색 글자 대비가 부족하다 (접근성)
8. 링크 안에 버튼이 있다 (HTML 검사)
9. 아이콘 버튼에 이름이 없고 너무 작다 (접근성 — 이 사이트에서는 Lighthouse `Touch targets do not have sufficient size or spacing.`도 실제로 떴어요. 고칠 때 기준은 F06 터치 크기 규칙 44px)
10. `any`를 썼다 (ESLint error 2개 — `@typescript-eslint/no-explicit-any`, 타입 검사를 꺼 버림)
11. 쓰지 않는 변수가 있다 (ESLint warning — `@typescript-eslint/no-unused-vars`)

### 도전 과제 — 내 R01 결과물 점검표 완성

⏱ 훈련생 실습 28분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

R01 기본·도전 과제(사진 크게 보기, 탭)까지 넣은 `pro-ready`의 **모든 페이지**를 오늘 순서로 점검하고, 배포 주소 기준으로 점검표를 끝까지 채우세요. 특히 탭과 모달을 넣은 상세 페이지를 W3C 검사기로 검사해 보세요. 모달이 두 개인데 `id`가 겹치지 않는지(R01 `useId`)도 확인 포인트예요.

정답: `solutions/quality-lab/`(고친 사이트, 고친 곳마다 "고침 ①~⑪" 주석)과 `solutions/quality-checklist-example.md`(채운 점검표 예시). `examples/`는 오늘 Step 1~9를 마친 `pro-ready`예요.

### 🤖 AI 실무 — 품질 점검을 스킬로 묶기

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **6단계 · 팀 AI 운영** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) — 스킬 | 자동화 설정자 | 반복 점검을 **스킬 하나로** 표준화 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) `.claude/skills/quality-check/SKILL.md` 를 만들어요.
2. **사양(파일 내용)**: 아래 내용을 그 파일에 **직접 쳐요**(AI에게 붙여 넣는 글이 아니에요).

```text
---
name: quality-check
description: 배포 전 품질 점검을 할 때 쓴다
---
1. npm run build
2. npm run lint
3. 결과의 오류·경고를 표로 정리
고치지 말고 보고만.
```

3. **검증**: `/quality-check` 는 **계획 모드에서** 불러요 — 스킬 안의 "고치지 말고"는 부탁이고, 계획 모드는 파일 편집을 실제로 막아요. 결과를 내가 직접 돌린 build·lint 결과와 비교하고, Lighthouse·기기 모드는 **사람이** 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.
---
name: quality-check
description: 배포 전 품질 점검을 할 때 쓴다
---
1. npm run build
2. npm run lint
3. 결과의 오류·경고를 표로 정리
고치지 말고 보고만.
```

3. **검증**: `/quality-check` 는 **계획 모드에서** 불러요 — 스킬 안의 "고치지 말고"는 부탁이고, 계획 모드는 파일 편집을 실제로 막아요. 결과를 내가 직접 돌린 build·lint 결과와 비교하고, Lighthouse·기기 모드는 **사람이** 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.
---
name: quality-check
description: 배포 전 품질 점검을 할 때 쓴다
---
1. npm run build
2. npm run lint
3. 결과의 오류·경고를 표로 정리
고치지 말고 보고만.
```

3. **검증**: `/quality-check` 결과를 내가 직접 돌린 결과와 비교하고, Lighthouse·기기 모드는 **사람이** 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| Lighthouse 성능 점수가 30~60점대로 낮게 나옴 | `npm run dev`로 연 주소를 검사함, 또는 확장 프로그램 | `npm run build` → `npm run start`, 시크릿 창 |
| `Background and foreground colors do not have a sufficient contrast ratio.` | 글자·배경 대비 4.5 미만 (예: 회색 페이지 바탕 위 `text-text-muted`) | 바탕 위 글자는 `text-text`, 보조 글자색은 흰 바탕(`bg-surface`) 안에서만 (Step 3) |
| `Image elements do not have [alt] attributes` | `alt` 없음 | `alt="내용 설명"`, 꾸밈용은 `alt=""` |
| `Heading elements are not in a sequentially-descending order` | `h1` 다음에 `h3` | 순서대로 `h2`. 크기는 클래스로 |
| `Lists do not contain only <li> elements …` / 검사기 `Element "div" not allowed as child of element "ul" in this context.` | `<ul>` 바로 안에 `<div>` | `<li>`로 바꾸거나 목록 밖으로 |
| 검사기 `The element "button" must not appear as a descendant of the "a" element.` | `<a>` 안에 `<button>` | 둘 중 하나만. 이동이면 `Link`, 동작이면 `button` |
| `Buttons do not have an accessible name` | 아이콘만 있는 버튼 | `aria-label="…"` |
| `Unexpected any. Specify a different type` (`@typescript-eslint/no-explicit-any`, error) | `any`로 타입 검사를 꺼 둠 | 실제 타입(`string` 등)으로 |
| `'이름' is assigned a value but never used` (`@typescript-eslint/no-unused-vars`, warning) | 만들고 쓰지 않은 변수 | 지우기 |
| `Document does not have a meta description` | `metadata`에 `description` 없음 | `layout.tsx` 또는 페이지의 `metadata.description` |
| 고쳤는데 Lighthouse 결과가 그대로 | `npm run start`가 **예전 빌드**를 보여 줌 | `Ctrl + C` → `npm run build` → `npm run start` |
| 검사기에 `localhost` 주소를 넣었더니 못 가져옴 | 검사기는 내 컴퓨터 주소에 못 들어와요 | 배포 주소로, 또는 text input에 소스 붙여 넣기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 320·768·1280px에서 가로 넘침을 콘솔 한 줄로 확인할 수 있다
- [ ] Lighthouse 항목을 펼쳐 문제 요소와 영어 원문을 찾을 수 있다
- [ ] "보조 글자색은 흰 바탕에서만" 규칙으로 대비 문제를 고칠 수 있다
- [ ] 첫 화면 큰 사진에 `loading="eager"`·`fetchPriority="high"`, 폭이 바뀌는 사진에 `sizes`를 넣는다
- [ ] `npm run lint` 결과(error·warning, `any`·안 쓰는 변수 포함)를 읽고 0개로 만든다
- [ ] 배포 주소를 W3C 검사기로 검사하고 Error/Info를 구분한다
- [ ] `docs/quality-checklist.md`를 채웠다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

```bash
git add .
git commit -m "perf: 첫 화면 사진 우선 로딩과 움직임 줄이기 설정"
git push
```
```bash
git add .
git commit -m "docs: 품질 점검표 1차 기록"
git push
```
> 💡 Vercel에 연결한 뒤에는 `git push` 할 때마다 새로 배포돼요. 주소는 그대로이고, 내용이 새 배포로 바뀌어요. 고친 뒤 **배포 주소로** 다시 검사해서 점검표 "다시 돌린 결과" 칸을 채우세요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘은 도구가 알려 주는 문제를 고쳤어요. 다음 시간(R03)에는 **AI 코딩 도구**에게 일을 맡겨 봐요. 단, 오늘 배운 점검(빌드·린트·키보드)으로 **AI가 준 코드도 똑같이 검증**하는 게 핵심이에요.
