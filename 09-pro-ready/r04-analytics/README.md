# R04. 운영 데이터 (GA4 이벤트)

> 📅 과정 147~148일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 83분 · 훈련생 실습 총 317분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 배포가 끝이 아니에요. 사람들이 **실제로 어떻게 쓰는지** 보고 고치는 것까지가 일이에요.
> F07에서 사용성 테스트로 "사람이 어디서 멈추는지" 봤다면, 오늘은 **Google 애널리틱스 4(GA4)** 로 "몇 명이, 무엇을, 몇 번 눌렀는지" 숫자로 봐요. 그리고 숫자와 관찰을 합쳐 **개선안**을 써요.

> 🔤 TypeScript 표기가 낯설면 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] GA4의 계정 → 속성 → 데이터 스트림 구조를 말하고, 측정 ID(`G-…`)를 찾아 팀원에게 권한을 줄 수 있다.
- [ ] `@next/third-parties/google`의 `GoogleAnalytics`로 GA4를 연결하고, `sendGAEvent`로 클릭 이벤트를 보낼 수 있다.
- [ ] 실시간 보고서에서 이벤트를 확인하고, 숫자와 관찰을 합쳐 개선안을 쓸 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| GA4 (Google 애널리틱스 4) | Google의 무료 방문 통계 도구. 사이트에 작은 스크립트를 넣으면 방문·클릭 기록이 모여요 |
| 계정 (Account) | GA4의 가장 바깥 상자. 보통 회사·팀 하나 |
| 속성 (Property) | 계정 안의 **사이트 하나**의 통계 상자. 보고서는 속성 단위로 봐요 |
| 데이터 스트림 (Data stream) | 속성으로 데이터가 들어오는 **입구**. 우리는 "웹" 스트림 하나 |
| 측정 ID (Measurement ID) | 웹 스트림의 이름표. `G-`로 시작. 코드에 넣는 값 |
| 이벤트 (Event) | 사용자가 한 **행동 하나**의 기록. 예: `page_view`(페이지 봄), `open_visit_guide`(안내 열기) |
| 매개변수 (Parameter) | 이벤트에 붙이는 추가 정보. 예: `place_name: '아침 산책 코스'` |
| 향상된 측정 (Enhanced measurement) | GA4가 **코드 없이** 자동으로 모으는 이벤트들 (페이지 조회, 스크롤, 바깥 링크 클릭 등) |
| 실시간 보고서 (Realtime) | **지난 30분** 동안 들어온 활동을 보여 주는 보고서 |
| DebugView (디버그 뷰) | 디버그 모드를 켠 **내 기기**의 이벤트를 하나씩 보여 주는 화면 |
| 환경 변수 (Environment variable) | 코드 밖에 두는 설정 값. `.env.local` 파일이나 Vercel 설정에 적어요 |
| `declare global` | "브라우저에 원래 있는 `window` 같은 전역 이름에 **칸을 더 붙여 달라**"고 TypeScript에 알리는 선언. 타입 선언 파일(`.d.ts`)에 써요 |
| `NEXT_PUBLIC_` | 이 글자로 시작하는 환경 변수만 **브라우저 코드**에서 쓸 수 있어요(Next.js 규칙) |
| 쿠키 (Cookie) | 사이트가 브라우저에 남기는 작은 기록. GA4는 같은 방문자를 알아보려고 써요 |
| 개인정보 (PII) | 이름·이메일·전화번호처럼 **한 사람을 알아볼 수 있는 정보**. GA4로 보내면 안 돼요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

1. R03까지 작업한 `pro-ready`를 VS Code로 열어요. R02에서 Vercel에 배포했다면 그 주소도 준비해요.
2. **본인 Google 계정**으로 https://analytics.google.com 에 로그인할 수 있는지 확인해요. (학원 정책상 개인 계정을 쓰기 어려우면 강사가 만든 실습 속성의 권한을 받아요)
3. 광고 차단 확장 프로그램은 GA4 요청을 막을 수 있어요. 확인할 때는 **확장 프로그램이 꺼진 창**(시크릿 창)을 써요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. GA4 만들기 — 계정·속성·데이터 스트림

> ⏱ [첫날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 15분 (합계 20분)

> 이 장은 **화면 흐름 설명**이에요. 버튼 이름은 Google 도움말(https://support.google.com/analytics/answer/9304153 , 한국어판)을 기준으로 적었어요. 화면 언어가 영어면 괄호 안 영어를 찾으세요.

### 개념 이해 — 상자 세 겹

⏱ 강사 설명 3분

```
계정 (예: "UIUX 과정 민지")
 └─ 속성 (예: "pro-ready")            ← 보고서를 보는 단위, 팀원 권한도 여기서
     └─ 데이터 스트림: 웹 (pro-ready-○○.vercel.app)
            측정 ID: G-ABC123XYZ9       ← 코드에 넣는 값
```
Figma로 치면 **팀 → 프로젝트 → 파일**처럼 큰 상자 안에 작은 상자가 들어 있어요.

### 🖱️ 따라 해 보기 — Step 1. 속성과 웹 스트림 만들고 측정 ID 찾기

⏱ 훈련생 실습 8분

1. https://analytics.google.com → 처음이면 **측정 시작**(Start measuring).
2. **계정 이름**을 적고(예: `UIUX 과정 민지`) 데이터 공유 설정을 확인한 뒤 **다음**.
3. **속성 이름** `pro-ready`, 보고 시간대 **대한민국**, 통화 **대한민국 원** → **다음** → 업종·규모·사용 목적을 골라 **만들기** → 서비스 약관에 동의.
   - 이미 계정이 있으면: 왼쪽 아래 **관리**(Admin) → **만들기**(Create) → **속성**(Property).
4. 데이터 스트림: **관리** → **데이터 수집 및 수정**(Data collection and modification) → **데이터 스트림**(Data streams) → **스트림 추가**(Add stream) → **웹**(Web).
5. 웹사이트 URL에 배포 주소(`pro-ready-○○.vercel.app`), 스트림 이름 `pro-ready web`. **향상된 측정**은 켠 채로 → **스트림 만들기**(Create stream).
6. 만든 스트림을 눌러 **스트림 세부정보**의 **측정 ID**(`G-`로 시작)를 복사해 메모장에 둬요.

> 💡 Google 도움말에 따르면 데이터가 모이기 시작하는 데 **최대 30분**이 걸릴 수 있어요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

데이터 스트림 목록에 `pro-ready web`이 있고, 측정 ID `G-…`를 복사해 뒀으면 끝.

### 👥 팀원에게 권한 주기 (프로젝트 2에서 꼭 써요)

⏱ 강사 설명 2분 · 훈련생 실습 4분

프로젝트에서는 **팀에 속성 하나**만 만들고, 만든 사람이 팀원을 초대해요.
1. **관리** → **속성** 쪽의 **액세스 관리**(Access management).
2. 오른쪽 위 **+** → **사용자 추가**(Add users).
3. 팀원의 Google 계정 이메일을 넣고, **신규 사용자에게 이메일로 알림** 체크 → 역할 선택 → **추가**.

| 역할 (Google 도움말) | 할 수 있는 것 | 누구에게 |
|---|---|---|
| 관리자 (Administrator) | 모든 것 + **사용자 관리** | 속성을 만든 사람 1명 |
| 편집자 (Editor) | 속성 설정 전부 (사용자 관리는 못 함) | 이벤트·맞춤 정의를 만질 팀원 |
| 뷰어 (Viewer) | 설정과 데이터 **보기** | 보기만 하는 팀원, 강사 |

> 사용자를 추가하려면 **관리자** 역할이 있어야 해요. 이메일은 Google 계정에 등록된 주소여야 해요.

---

## 2. Next.js에 GA4 연결하기

> ⏱ [첫날 1~3교시] 강사 설명 총 21분 · 훈련생 실습 총 51분 (합계 72분)

### 개념 이해

⏱ 강사 설명 8분

Next.js 공식 문서(Third Party Libraries 가이드)는 GA4를 **`@next/third-parties`** 패키지의 `GoogleAnalytics` 컴포넌트로 넣는 방법을 안내해요. 루트 레이아웃(`app/layout.tsx`)에 한 번 넣으면 **모든 페이지**에서 동작하고, 페이지를 옮겨 다닐 때의 페이지 조회(`page_view`)도 GA4가 알아서 세요(향상된 측정이 켜져 있을 때).

측정 ID는 코드에 바로 적지 않고 **환경 변수**에 둬요.
| 이유 | 설명 |
|---|---|
| 개발 중 데이터가 섞이지 않게 | 내 컴퓨터에서 `.env.local`을 안 만들면 GA가 꺼진 채로 개발돼요 |
| 사이트마다 다른 ID | 같은 코드로 연습용·실제 사이트를 나눌 수 있어요 |
| 습관 | API 키 같은 **비밀 값**도 같은 방법으로 다뤄요(R03). 측정 ID 자체는 페이지 소스에 보이는 값이라 비밀은 아니에요 |

### ✍️ 따라 치기 — 패키지 설치

⏱ 훈련생 실습 7분

개발 서버를 끄고(`Ctrl + C`) 설치해요. (Next.js 문서는 `@latest`를 권해요. 2026-11 기준 최신은 16.4.6이라 우리 Next.js와 같아요)
```bash
npm install @next/third-parties@latest
```
`package.json`의 `dependencies`에 `"@next/third-parties": "^16.4.6"` 줄이 생기면 성공.

### ✍️ 따라 치기 — Step 2. 측정 ID를 환경 변수에서 읽기

⏱ 훈련생 실습 10분

① 프로젝트 맨 위(`package.json`과 같은 곳)에 **`.env.local`** 파일을 새로 만들고 한 줄을 적어요. `G-…`는 Step 1에서 복사한 내 측정 ID로.
```
NEXT_PUBLIC_GA_ID=G-ABC123XYZ9
```
② `app/layout.tsx`의 `export const metadata: Metadata = { … };` **아래**에 추가해요.
```tsx
// ===== Step 2. 측정 ID를 환경 변수에서 읽기 =====
// .env.local(내 컴퓨터)이나 Vercel 설정에 NEXT_PUBLIC_GA_ID 가 있을 때만 값이 들어와요.
const gaId = process.env.NEXT_PUBLIC_GA_ID;
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `.env.local` | Next.js가 시작할 때 읽는 **내 컴퓨터 전용** 설정 파일. 스타터 `.gitignore`의 `.env*` 줄 때문에 GitHub에 **올라가지 않아요** |
| `NEXT_PUBLIC_GA_ID=G-…` | `이름=값`. 띄어쓰기·따옴표 없이 |
| `process.env.NEXT_PUBLIC_GA_ID` | 그 값을 꺼내요. 없으면 `undefined`. 그래서 TS는 이 값의 타입을 **`string \| undefined`**(글자거나 없음)로 알아요 (Day 16) |
| `NEXT_PUBLIC_` | Next.js는 이 글자로 시작하는 값만 **빌드할 때** 브라우저 코드에 넣어 줘요. 그래서 값을 바꾸면 **다시 빌드(배포)** 해야 해요 |

### ✍️ 따라 치기 — Step 3. GoogleAnalytics 컴포넌트 넣기

⏱ 훈련생 실습 12분

① `app/layout.tsx` 맨 위 import들 **아래**에:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google';
```
② `</body>` **바로 아래**, `</html>` **위**에 추가해요. (Next.js 문서 예시와 같은 자리예요)
```tsx
      </body>
      {/* ===== Step 3. GoogleAnalytics 컴포넌트 넣기 ===== */}
      {/* 측정 ID가 있을 때만 GA 스크립트를 불러와요 (없으면 아무것도 안 그려요) */}
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `gaId && <GoogleAnalytics gaId={gaId} />` | `gaId`가 있을 때만(`&&`) 그려요. 그리고 `&&` 오른쪽에서는 TS가 `gaId`를 **글자(`string`)로 좁혀서** 알아요 (narrowing) |

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 4분

`const gaId = process.env.NEXT_PUBLIC_GA_ID;` 와 `{gaId && <GoogleAnalytics gaId={gaId} />}` 두 줄이 하는 일을, TS의 눈으로 "`gaId`는 ○○일 수 있어서 ○○"라는 한 문장으로 적어 보세요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`npm run dev`를 다시 켜면 터미널 맨 위쪽에 무엇이 새로 보일까요? (힌트: 방금 만든 파일)

### 🔍 결과 확인

⏱ 훈련생 실습 4분

1. `npm run dev` → 터미널에 `- Environments: .env.local` 줄이 보여요. Next.js가 파일을 읽었다는 뜻이에요.
2. 브라우저에서 `F12` → **Network** 탭 → 새로 고침 → 필터 칸에 `gtag` → `gtag/js?id=G-…` 요청이 보이면 GA 스크립트가 불러와진 거예요.
3. Elements 탭에서 `Ctrl + F` → `googletagmanager` 검색해도 `<script src="https://www.googletagmanager.com/gtag/js?id=G-…">`가 보여요.

### 💥 일부러 틀려 보기 — 타입 오류: `gaId &&`를 빼면?

⏱ 훈련생 실습 6분

`{gaId && <GoogleAnalytics gaId={gaId} />}`를 `<GoogleAnalytics gaId={gaId} />`로 바꾸고 저장한 뒤 `npm run build`를 해 보세요.
```
app/layout.tsx(54,24): error TS2322: Type 'string | undefined' is not assignable to type 'string'.
Failed to type check.
```
- 읽는 법: **파일(줄,칸) → 오류 번호 → 설명**. `GoogleAnalytics`의 `gaId` 자리에는 글자(`string`)만 올 수 있는데, 우리 `gaId`는 "글자거나 없음(`undefined`)"이라는 뜻이에요.
- 측정 ID가 **정말 없을 때**(`.env.local`이 없는 팀원 컴퓨터)를 TS가 미리 알려 준 거예요. `gaId &&`로 "있을 때만" 그리면 오류가 사라져요. `gaId!`(없을 리 없어!)로 우기면 오류는 사라지지만, 정말 없을 때 **실행 중에** 문제가 생겨요([읽기 사전](../../docs/shared/ts-reading.md) 3절).

확인했으면 `gaId &&`를 다시 넣으세요.

### 💥 일부러 틀려 보기 — 측정 ID가 없으면?

⏱ 훈련생 실습 5분

`.env.local`의 이름을 잠깐 `.env.local.off`로 바꾸고 개발 서버를 **다시 켜요**(환경 변수는 켤 때 읽어요). 다음 Step 4를 마친 뒤 "방문 전 확인하기"를 누르면 콘솔에 노란 경고가 나와요.
```
@next/third-parties: GA has not been initialized
```
- `GoogleAnalytics`가 그려지지 않았는데(측정 ID 없음) 이벤트를 보내려고 해서 나는 **경고**예요. 화면은 멀쩡히 동작해요.
- 확인했으면 이름을 `.env.local`로 되돌리고 서버를 다시 켜요.

---

## 3. 클릭을 이벤트로 보내기

> ⏱ [첫날 3~4교시] 강사 설명 총 13분 · 훈련생 실습 총 51분 (합계 64분)

### 개념 이해

⏱ 강사 설명 5분

페이지 조회는 자동이지만, "방문 전 확인하기를 **눌렀다**" 같은 우리 사이트만의 행동은 직접 보내야 해요. `sendGAEvent`를 버튼의 클릭 함수 안에서 불러요.
```js
sendGAEvent('event', '이벤트_이름', { 매개변수_이름: 값 });
```

**이벤트 이름 규칙** (GA4 도움말 "Event naming rules")
- 글자로 시작, **글자·숫자·밑줄(`_`)만**, 띄어쓰기 없음. 대소문자를 구분해요(`open_guide` ≠ `Open_Guide`).
- `page_view`, `session_start` 같은 **예약된 이름**은 쓰지 않아요.
- 우리 규칙: **영어 소문자 + 밑줄**, `동사_대상` 모양 (`open_visit_guide`, `copy_link`, `change_slide`). 프로젝트 2 `ga4-plan.md`와 같아요.

### ✍️ 따라 치기 — Step 4. 버튼 클릭을 이벤트로 보내기

⏱ 훈련생 실습 14분

`components/VisitGuideButton.tsx`를 고쳐요.

① `import Modal ...` **위**에:
```tsx
import { sendGAEvent } from '@next/third-parties/google';
```
② `function closeModal() {` **위**에 새 함수를 추가해요.
```tsx
  // ===== Step 4. 버튼 클릭을 이벤트로 보내기 =====
  function openModal() {
    setIsOpen(true);
    // sendGAEvent('event', 이벤트 이름, { 매개변수 }) — 이름은 영어 소문자와 밑줄
    sendGAEvent('event', 'open_visit_guide', { place_name: placeName });
  }
```
③ 버튼의 `onClick={() => setIsOpen(true)}`를 아래로 바꿔요.
```tsx
        onClick={openModal}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `sendGAEvent(...)` | GA4로 보낼 기록을 브라우저의 `dataLayer`(GA 전용 대기 줄)에 넣어요. `GoogleAnalytics`가 있어야 동작해요 |
| `'event'` | "이벤트를 보낸다"는 종류. 늘 이 글자 그대로 |
| `'open_visit_guide'` | 이벤트 이름 |
| `{ place_name: placeName }` | 매개변수. 어느 장소의 안내를 열었는지 |
| `onClick={openModal}` | 함수 **이름만** 넘겨요. `openModal()`처럼 괄호를 쓰면 그리는 순간 실행돼 버려요 (Day 13) |

### 🔍 결과 확인 — 내 브라우저에서 먼저

⏱ 훈련생 실습 4분

`/items/1`에서 "방문 전 확인하기"를 누른 뒤, 콘솔에 **쳐 보세요**.
```js
window.dataLayer
```
배열 맨 끝에 `Arguments(3) ['event', 'open_visit_guide', {place_name: '아침 산책 코스'}]` 같은 항목이 보이면, 이벤트가 GA로 보낼 줄에 들어간 거예요. (우리가 확인했을 때 `dataLayer`에는 `js`, `config`, `event` 순서로 3개가 쌓였어요)

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

매개변수에 `page_path: window.location.pathname`을 하나 더 넣어 보세요: `{ place_name: placeName, page_path: window.location.pathname }`. `dataLayer`에 `page_path: '/items/1'`이 함께 보여요. (`window`는 클릭 함수 안이라 괜찮아요 — R03)

### ✍️ 따라 치기 — Step 4b. `window.gtag` 직접 부르기와 전역 타입 선언

⏱ 훈련생 실습 21분

튜토리얼과 AI는 `sendGAEvent` 대신 **`window.gtag('event', …)`** 를 직접 부르는 코드를 자주 줘요(GA4 공식 안내의 기본 모양이에요). TypeScript에서는 `window`에 `gtag`가 있다고 **알려 줘야** 제대로 검사해요. 프로젝트 맨 위에 `types` 폴더를 만들고 `types/gtag.d.ts`를 새로 칩니다.
```ts
// ===== Step 4b. window.gtag 전역 타입 선언 =====
// export {} 가 있어야 이 파일이 "모듈"이 되고, 모듈 안에서만 declare global 을 쓸 수 있어요.
export {};
```
이어서 칩니다.
```ts
declare global {
  interface Window {
    // gtag 는 GoogleAnalytics 컴포넌트가 브라우저에서 만들어 줘요. 아직 없을 수도 있어서 ? (선택)
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, string | number | boolean>,
    ) => void;
  }
}
```

| 코드 | 뜻 |
|---|---|
| `declare global { … }` | 이 파일 안이지만 **전역(브라우저 전체)** 에 선언해요 |
| `interface Window { … }` | 브라우저의 `window` 타입에 같은 이름으로 칸을 **덧붙여요**. `interface`는 이렇게 이어 붙일 수 있어요(Day 26) |
| `gtag?: (…) => void` | `gtag`는 있을 수도 없을 수도(`?`) 있는 **함수**. 첫 인자는 `'event'`만, 둘째는 글자, 셋째는 선택(`?`)인 값 묶음 |
| `Record<string, string \| number \| boolean>` | 열쇠는 글자, 값은 글자·숫자·참거짓인 객체 ([읽기 사전](../../docs/shared/ts-reading.md) 2절) |

**써 보기(확인용)** — `VisitGuideButton.tsx`의 `sendGAEvent(...)` 줄을 아래로 **잠깐** 바꿔 보세요. (`?.`는 `gtag`가 아직 없으면 건너뛰어요)
```ts
    window.gtag?.('event', 'open_visit_guide', { place_name: placeName });
```
`npm run build`는 통과하고, 콘솔 `window.dataLayer`에는 `sendGAEvent`와 같은 항목이 생겨요.

### 💥 일부러 틀려 보기 — 선언이 하는 일 확인하기

⏱ 훈련생 실습 7분

위 줄에서 `?.`를 빼서 `window.gtag('event', …)`로 바꾸고 `npm run build`를 하면:
```
components/VisitGuideButton.tsx(20,5): error TS2722: Cannot invoke an object which is possibly 'undefined'.
Failed to type check.
```
- 선언에서 `gtag?`라고 했으니, TS가 "없을 수도 있는 함수를 바로 부르면 안 돼요"라고 막아요. `?.`가 답이에요.
- 이번엔 `'event'`를 `'evnt'`로 틀리게 써 보세요.
```
components/VisitGuideButton.tsx(20,19): error TS2345: Argument of type '"evnt"' is not assignable to parameter of type '"event"'.
```
- 선언 덕분에 **인자 모양**까지 검사해 줘요. 선언이 없으면 TS가 `window.gtag`를 모양 없는 값(`any`)으로 보고 아무것도 검사하지 못해요. (`@next/third-parties`가 `window`에 "아무 이름이나 OK" 칸을 넣어 두어서, 선언이 없어도 **오류 없이** 빌드돼요. 그래서 더 위험해요.)
- 한계: `window.gtagg`처럼 **이름** 오타는 위 이유로 못 잡아요. 선언은 "이름이 맞을 때" 모양을 지켜 줘요.

확인했으면 `sendGAEvent(...)` 줄로 **되돌려요.** `types/gtag.d.ts`는 그대로 둬요(AI가 준 `window.gtag` 코드를 붙여 넣을 때 쓰는 선언이에요).

---

## 4. 개인정보·쿠키 고지 기본 — 배포 전에

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 8분 · 훈련생 실습 총 24분 (합계 32분)

### 개념 이해

⏱ 강사 설명 8분

GA4를 켠 사이트를 **배포하기 전에** 고지 페이지부터 만들어요. 방문자가 처음 들어온 순간부터 쿠키가 쓰이니까요.

| 규칙 | 근거 |
|---|---|
| 이름·이메일·전화번호 같은 **개인정보를 GA4로 보내지 않아요** (이벤트 이름, 매개변수, **주소(URL)** 모두) | Google 애널리틱스 이용약관 7절, 도움말 "Best practices to avoid sending PII" — URL 경로와 매개변수에도 개인정보가 없어야 해요 |
| **개인정보 처리방침**을 게시하고, **쿠키**와 **Google 애널리틱스 사용**, 그리고 그것이 데이터를 어떻게 모으고 처리하는지 알려요 | Google 애널리틱스 이용약관 7절 |
| 법이 요구하는 곳에서는 쿠키 저장에 대한 **안내와 동의**를 받아요 | 같은 약관 7절 ("법이 요구하는 경우") |

> ⚠️ 오늘 만드는 문구는 **수업용 기본 예시**예요. 실제 서비스는 나라·서비스마다 법이 달라서(우리나라는 개인정보 보호법 등) 회사·기관의 법무 검토를 받아요. 이 자료는 법률 조언이 아니에요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

아래 이벤트 중 GA4로 보내면 **안 되는** 것은? (읽기만 하세요)
```js
sendGAEvent('event', 'submit_contact', { email: inputEmail });      // A
sendGAEvent('event', 'select_category', { category: '카페' });       // B
sendGAEvent('event', 'search', { keyword: searchText });            // C
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

A는 **안 돼요**(이메일 = 개인정보). B는 괜찮아요. C는 **조심**해야 해요. 사람이 검색창에 자기 이름이나 전화번호를 칠 수도 있어서, 입력창에 쓴 글은 보내지 않는 게 안전해요(프로젝트 2 `ga4-plan.md` 규칙과 같아요).

### ✍️ 따라 치기 — Step 5. 개인정보 처리방침 링크

⏱ 훈련생 실습 15분

① `app/privacy/page.tsx`를 새로 만들어요. 길어서 `examples/app/privacy/page.tsx`를 열어 놓고 **읽으며 쳐요.** 핵심 문장은 이 4가지예요.
- GA4로 방문 통계를 모은다
- 무엇을 모으는지(본 페이지, 누른 버튼, 대략적 지역, 기기·브라우저)
- GA4가 **쿠키**를 쓴다, 브라우저에서 지우거나 막을 수 있다
- 개인정보는 보내지 않는다 + Google의 데이터 사용 안내 링크(`https://policies.google.com/technologies/partner-sites`)

② `app/layout.tsx`에 `import Link from 'next/link';`를 추가하고, `</main>` **아래**에 푸터를 넣어요.
```tsx
        {/* ===== Step 5. 개인정보 처리방침 링크 ===== */}
        <footer className="border-t border-border bg-surface">
          <div className="mx-auto flex max-w-5xl justify-between px-md py-md text-caption text-text-muted">
            <p>© 팀 프로젝트</p>
            <Link href="/privacy" className="hover:text-primary">
              개인정보 처리방침
            </Link>
          </div>
        </footer>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

모든 페이지 아래에 "개인정보 처리방침" 링크가 있고, 누르면 `/privacy`가 열려요. `npm run build` 결과 표에 `○ /privacy`가 생겨요.

---

## 5. 배포하고 실시간 보고서로 확인하기

> ⏱ [둘째 날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 14분 (합계 23분)

### ✍️ 따라 해 보기 — Step 6. 배포하고 실시간 보고서 보기

⏱ 훈련생 실습 9분

1. **Vercel에 환경 변수 넣기** — `.env.local`은 GitHub에 안 올라가니 Vercel은 측정 ID를 몰라요. (Vercel 문서 "Managing environment variables")
   1. Vercel 대시보드에서 `pro-ready` 프로젝트 → **Settings** → 왼쪽 **Environment Variables**.
   2. 이름(Key/Name) `NEXT_PUBLIC_GA_ID`, 값(Value) `G-…`(내 측정 ID).
   3. 적용할 환경은 **Production**(필요하면 Preview도) → **Save**.
   4. **다시 배포(Redeploy)** 해야 적용돼요. Vercel 문서: "환경 변수를 바꾸면 **새 배포**에만 적용". 가장 쉬운 방법은 아래 커밋을 `git push` 하는 거예요.
2. 맨 아래 "오늘 작업 커밋하기"의 **첫 번째 커밋**(GA4 연결 + 개인정보 처리방침)을 푸시하고, Vercel **Deployments**에서 새 배포가 **Ready**가 될 때까지 기다려요. 환경 변수를 넣은 **뒤에** 만든 배포라 측정 ID가 들어가요.
3. 시크릿 창으로 **배포 주소**를 열고 홈 → 상세 → "방문 전 확인하기"를 2~3번 눌러요.
4. GA4 → 왼쪽 **보고서**(Reports) → **실시간**(Realtime).
   - **지난 30분 동안의 활성 사용자 수**에 1 이상
   - **이벤트 이름별 이벤트 수**(Event count by event name) 카드에 `page_view`, `open_visit_guide`가 보여요.
   - `open_visit_guide`를 누르면 매개변수 `place_name` 값별 수도 볼 수 있어요.
5. 화면을 캡처해 `docs/images/ga4-realtime.png`로 저장해요(프로젝트 2 산출물과 같은 방식).

### 💡 언제 어디서 보이나요?

⏱ 강사 설명 7분

| 보고서 | 보이는 때 | 쓰는 때 |
|---|---|---|
| **실시간** | 보통 1분 안. **지난 30분만** 보여요 | 오늘처럼 "들어오는지" 확인 |
| **DebugView** | 디버그 모드를 켠 **내 기기**만, 거의 바로 | 매개변수까지 하나하나 확인할 때 |
| 일반 보고서 (참여도 → 이벤트 등) | 처리에 **24–48시간** 걸릴 수 있어요 | 며칠 모은 뒤 개선안 쓸 때 |

> Google 도움말 "Data freshness" 기준이에요. 30분이 지나면 실시간 보고서에서 사라지니, **확인하고 바로 캡처**해요.

### 🐞 DebugView 쓰기 (선택)

⏱ 강사 설명 2분 · 훈련생 실습 5분

기본은 실시간 보고서로 충분해요. 이벤트 하나하나의 매개변수까지 보고 싶을 때만:
1. https://tagassistant.google.com 에서 배포 주소를 넣고 연결해요. Google 도움말에 따르면 Tag Assistant가 주소에 매개변수를 붙여 **내 기기에서만** 디버그 모드를 켜요.
2. 연결된 창에서 버튼을 눌러요.
3. GA4 **관리** → **데이터 표시**(Data display) → **DebugView**. 초 단위 목록에 `open_visit_guide`가 나타나고, 누르면 `place_name`이 보여요.
> 코드의 `GoogleAnalytics`에 `debugMode` 옵션을 켜는 방법도 있지만(Next.js 문서), 그러면 **모든 방문자**가 디버그 모드가 돼요. 수업에서는 Tag Assistant나 실시간 보고서를 써요.

> 💡 매개변수(`place_name`)를 **일반 보고서**에서 보려면 GA4 **관리 → 맞춤 정의**에서 이벤트 범위의 맞춤 측정기준으로 등록해야 해요. 등록하고 24–48시간 뒤부터 보여요(Google 도움말). 실시간·DebugView에서는 등록 없이 보여요.

---

## 6. 숫자 → 개선안

> ⏱ [둘째 날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 6분 (합계 12분)

### 개념 이해

⏱ 강사 설명 6분

숫자는 **무엇이** 일어났는지만 알려 줘요. **왜**는 관찰(사용성 테스트, F07)에서 와요. 둘을 같이 놓고 개선안을 써요.
```
데이터 (숫자) + 관찰 (행동·말) → 추측한 이유 → 개선안 (작고 구체적으로) → 다시 확인할 방법 (어떤 이벤트·숫자로)
```
| ❌ 이렇게 쓰지 않아요 | ✅ 이렇게 써요 |
|---|---|
| "방문자가 적으니 디자인을 예쁘게" | "상세 610번 중 안내 열기 48번(약 8%). 테스트에서 3명 중 2명이 버튼을 늦게 찾음 → 버튼을 사진 바로 아래로 옮김 → `open_visit_guide` 비율 비교" |
| "사람들이 슬라이드를 좋아함" | "넘김 90번 중 81번이 next. 끝까지 넘긴 비율은 모름 → `slide_title` 매개변수 추가로 확인" |

### ✍️ 따라 해 보기

⏱ 훈련생 실습 6분

`exercises/ga4-insight.md`(가상 데이터)를 `docs/ga4-insight.md`로 복사해 1·2절을 채워요. 오늘 내 사이트의 실제 숫자는 아직 적으니, 읽는 연습은 가상 데이터로 해요.

---

## 실습 과제

> ⏱ [둘째 날 1~4교시] 훈련생 실습 142분

### 기본 과제 — "링크 복사" 성공 이벤트

⏱ 훈련생 실습 90분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/components/ShareButton.tsx`의 TODO 1~3을 보고, 내 `pro-ready/components/ShareButton.tsx`(R03에서 고친 것)에 **직접** 넣으세요.

할 일 요약:
1. `sendGAEvent` 불러오기
2. 복사에 **성공했을 때만** `copy_link` 이벤트 보내기 (매개변수 `page_path`)
3. 그 매개변수에 개인정보가 들어갈 수 있는지 주석으로 답하기

확인: `window.dataLayer`에 `['event', 'copy_link', {page_path: '/items/1'}]`가 생기고, 배포 뒤 실시간 보고서에 `copy_link`가 보이면 성공.

### 도전 과제 — 슬라이드 이벤트 설계하고 심기

⏱ 훈련생 실습 27분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md`를 읽고, **설계표를 먼저** 쓴 다음 `change_slide` 이벤트를 심어 보세요. 그리고 `exercises/ga4-insight.md`의 개선안을 완성하세요.

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev`로 실행되는 프로젝트)의 `components/ShareButton.tsx`, `components/ImageSlider.tsx`, `docs/ga4-plan.md`, `docs/ga4-insight-example.md`에 있어요. (`.env.local`은 들어 있지 않아요. 내 측정 ID로 직접 만들어요)

### 🤖 AI 실무 — GA4 이벤트 설계 리뷰 — 개인정보

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **6단계 · 팀 AI 운영** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) 또는 Claude Code (VS Code 터미널에서 `claude`) | 리뷰어 | **개인정보 관점** 리뷰 |

1. **맥락 주기**: 이벤트 설계표(이름·매개변수)를 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 GA4 이벤트 설계에서 개인정보(이름·이메일·전화)가 들어갈 수 있는 매개변수를 찾아 줘. 이름 규칙(snake_case)도 점검.
[설계표]
```

3. **검증**: 실시간 보고서로 보내진 값을 **직접** 확인해 개인정보가 없는지 봐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 콘솔 `@next/third-parties: GA has not been initialized` | `.env.local`이 없거나 이름이 틀려서 `GoogleAnalytics`가 안 그려짐 | 파일 이름 `.env.local`, 변수 이름 `NEXT_PUBLIC_GA_ID` 확인 → **서버 다시 켜기** |
| `.env.local`을 고쳤는데 그대로 | 환경 변수는 서버를 켤 때(빌드할 때) 읽어요 | `Ctrl + C` → `npm run dev` 다시 |
| 로컬은 되는데 **배포 사이트**에서 GA 요청이 없음 | Vercel에 환경 변수를 안 넣었거나, 넣고 **다시 배포하지 않음** | Vercel **Settings → Environment Variables** → Save → Redeploy(또는 새 커밋 push) |
| 변수 이름이 `GA_ID`라서 브라우저에서 `undefined` | `NEXT_PUBLIC_`이 없으면 브라우저 코드에 안 들어가요 | `NEXT_PUBLIC_GA_ID` |
| 실시간 보고서에 아무것도 없음 | 광고 차단 확장이 막음, 다른 속성을 보고 있음, 30분이 지남 | 시크릿 창으로 다시, 측정 ID가 맞는 속성인지 확인, 바로 다시 눌러 보기 |
| 일반 보고서에 오늘 이벤트가 없음 | 처리에 24–48시간 걸릴 수 있음 | 오늘은 실시간 보고서로, 일반 보고서는 며칠 뒤 |
| `error TS2322: Type 'string \| undefined' is not assignable to type 'string'.` (`GoogleAnalytics gaId=…`) | `process.env…`는 없을 수도 있어서 `string \| undefined` | `gaId && <GoogleAnalytics gaId={gaId} />` |
| 같은 클릭에 이벤트가 2번 | `sendGAEvent`를 두 곳(예: 버튼 `onClick`과 다른 함수)에서 부름 | 한 함수 안에서 한 번만 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 계정 → 속성 → 데이터 스트림 → 측정 ID 순서를 말할 수 있다
- [ ] 팀원을 **액세스 관리**에서 편집자·뷰어로 추가하는 법을 안다
- [ ] 측정 ID를 `.env.local`과 Vercel 환경 변수에 넣고, 바꾸면 다시 배포해야 하는 이유를 안다
- [ ] `sendGAEvent('event', '이름', { … })`로 이벤트를 보내고 `window.dataLayer`로 확인할 수 있다
- [ ] `declare global { interface Window { … } }`가 무슨 일을 하는지 말할 수 있다
- [ ] 실시간 보고서(지난 30분)에서 이벤트 이름을 찾고 캡처했다
- [ ] 개인정보를 이벤트·매개변수·URL에 넣지 않는다
- [ ] 개인정보 처리방침 페이지와 링크가 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

`.env.local`은 `.gitignore`에 있어서 `git add .`을 해도 올라가지 않아요. `git status`로 목록에 없는지 한 번 확인하세요.
```bash
git status
git add .
git commit -m "feat: GA4 연결, 방문 안내 이벤트, 개인정보 처리방침"
git push
```
↑ Step 6에서 Vercel 환경 변수를 넣은 **다음에** 이 푸시를 하면, 이 배포에 측정 ID가 들어가요.
```bash
git add .
git commit -m "docs: GA4 실시간 확인 캡처와 개선안 연습"
git push
```

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

R01~R04에서 인터랙션·품질 점검·AI 활용·운영 데이터까지 익혔어요. 다음 사흘(R05)은 **혼자서 처음부터 끝까지**: 내 Figma 시안 한 화면을 Next.js + Tailwind로 만들고, 점검표로 점검하고, Vercel에 배포하고, Figma에 Dev resource로 코드를 연결해요. 프로젝트 전의 마지막 개인 리허설이에요.
