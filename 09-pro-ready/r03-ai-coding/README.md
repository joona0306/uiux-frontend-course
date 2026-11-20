# R03. AI 코딩 도구 활용

> 📅 과정 145~146일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🟢 오늘은 AI를 직접 써요. 대신 AI가 준 코드는 **빌드·타입 검사로 확인하고, 한 줄씩 설명할 수 있을 때만** 써요. 단, 🔴 기본 과제는 AI 초안을 **판단하는** 연습이라 AI 없이 해요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 100분 · 훈련생 실습 총 300분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> AI는 **일 잘하는 신입 동료**예요. 빠르고 아는 것도 많지만, 우리 프로젝트 사정은 모르고, 가끔 자신 있게 틀려요.
> 오늘은 AI에게 **잘 묻고**, 받은 코드를 **직접 검증**하고, **무엇을 맡기고 무엇을 확인했는지 기록**하는 습관을 만들어요. F08(AI 디자인 도구)에서 시안 작업에 AI를 쓴 것처럼, 이번엔 코드 작업이에요.

> 🔤 TypeScript 표기가 낯설면 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)을 열어 두세요. 오늘은 특히 **3절 "조심해서 읽어야 하는 표기"**(`!`, `as`, `any`, `@ts-ignore`)가 검증의 재료예요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.)
> 오늘은 AI가 준 코드를 다루는 날이지만, **AI 코드도 붙여 넣지 말고 읽으면서 쳐요.** 읽으며 치는 동안 이상한 줄이 보여요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 상황·코드·오류 메시지·원하는 결과·지킬 규칙을 담아 AI에게 질문을 쓸 수 있다.
- [ ] AI가 준 코드를 실행·`npm run lint`·`npm run build`·키보드·공식 문서로 검증하고 고칠 수 있다.
- [ ] AI 사용 기록(맡긴 일 / 직접 검증한 것 / 고친 것)을 남길 수 있다.
- [ ] 팀 저장소에 AI 설정 묶음(CLAUDE.md·스킬·권한 설정·`.mcp.json`)을 만들고, 무엇을 git에 올리고 무엇을 안 올리는지 말할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 대화형 AI | 채팅창에 묻고 답을 받는 AI. ChatGPT, Claude, Gemini 등 |
| 에디터 AI | 코드 편집기 안에서 다음 코드를 **제안**하거나 질문에 답하는 AI. VS Code의 **GitHub Copilot** 등 |
| 에이전트 (Agent) | 프로젝트 파일을 직접 읽고 바꾸고 명령을 실행하는 AI. **Claude Code**, OpenAI Codex, Google Antigravity |
| 팀 AI 설정 묶음 | 저장소에 커밋하는 `CLAUDE.md`·`.claude/skills`·`.claude/settings.json`·`.mcp.json`. 팀 모두가 같은 규칙으로 AI를 써요 |
| 프롬프트 (Prompt) | AI에게 보내는 질문·지시 글 |
| 맥락 (Context) | AI가 모르는 **우리 사정**: 쓰는 기술·버전, 파일 위치, 팀 규칙 |
| 인라인 제안 (Inline suggestion) | 에디터 AI가 커서 뒤에 **흐린 글자**로 보여 주는 다음 코드. `Tab`으로 받고 `Esc`로 버려요 |
| 환각 (Hallucination) | AI가 **없는 기능·틀린 사실**을 그럴듯하게 지어내는 것 |
| 검증 | 받은 결과가 맞는지 **내가 직접** 확인하는 것: 실행, 린트, 빌드, 키보드, 공식 문서 |
| 비밀 값 (Secret) | API 키, 비밀번호, 토큰처럼 남이 알면 안 되는 값. `.env.local`에 두고 Git·AI에 올리지 않아요 |
| `any` | TypeScript의 **"타입 검사 끄기"**. AI 코드에 아주 많아요. 보이면 진짜 타입으로 바꿀 수 있는지 확인해요 |
| `!`(non-null) · `as`(단언) | "절대 null 아니야" / "이 타입이라고 치자" 하고 **TS에게 우기는** 표기. 틀려도 TS가 못 잡아요 |
| `@ts-ignore` | 다음 줄의 타입 오류를 **숨기는** 주석. 고친 게 아니라 가린 거예요 |
| `AGENTS.md` | AI 코딩 도구가 프로젝트를 열 때 읽는 **안내 파일**. AI 코딩 도구 안에서 `npm run dev` 를 켜면 Next.js 16.4가 만들어 줘요 (Day 21) |
| AI 사용 기록 | AI에게 맡긴 일과 내가 확인한 것을 적는 표. 프로젝트 평가 "AI활용도"의 근거가 돼요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 3분 (합계 5분)

1. R02까지 작업한 `pro-ready` 폴더를 VS Code로 열고 `npm run dev`.
2. 대화형 AI 하나를 브라우저에서 열어 두세요. 2026-11 기준 ChatGPT(chatgpt.com)와 Claude(claude.ai) 모두 **무료(Free) 플랜**이 있어요. 오늘 실습은 무료 플랜으로 충분해요.
   - 학원·회사에서 정한 도구가 있으면 그걸 써요. **유료 결제는 하지 않아도 돼요.**
   - 로그인이 어려우면 짝과 한 화면을 같이 봐도 돼요. 오늘 핵심은 "묻기 → 검증 → 기록"이에요.
3. `pro-ready` 안에 `docs` 폴더를 만들고, 강의 자료의 `09-pro-ready/r03-ai-coding/ai-log-template.md`를 `docs/ai-log.md`라는 이름으로 **복사**해 두세요. 오늘 내내 여기에 기록해요.

> ⚠️ AI 답은 같은 질문에도 **매번 조금씩 달라요.** 이 문서의 AI 답 예시와 글자가 달라도 괜찮아요. 대신 **검증 단계는 똑같이** 해요.

---

> 🟢 오늘은 여기부터 **AI를 직접 써요** — AI가 준 코드는 빌드·타입 검사로 확인하고, 한 줄씩 설명할 수 있을 때만 써요

## 1. AI에게 잘 묻기

> ⏱ [첫날 1교시] 강사 설명 총 7분 · 훈련생 실습 총 20분 (합계 27분)

### 개념 이해

⏱ 강사 설명 7분

AI는 우리 화면을 못 보고, 우리 폴더도 몰라요. Figma 시안을 개발자에게 넘길 때 **스펙(크기·색·상태)** 을 같이 주듯이, AI에게도 스펙을 줘야 해요.

| 질문에 넣을 것 | 예 |
|---|---|
| ① 상황 (기술·버전) | Next.js 16.4 App Router, TypeScript, Tailwind CSS 4 |
| ② 위치·코드 | `components/VisitGuideButton.tsx` 전체 코드 |
| ③ 오류 메시지 (있으면 **전체를 그대로**) | 터미널·브라우저에 나온 빨간 글 |
| ④ 원하는 결과 | "버튼을 누르면 모달이 열리고, Esc로 닫히면 포커스가 버튼으로" |
| ⑤ 지킬 규칙 | "색·간격은 `tokens.css` 토큰 클래스(`bg-primary`, `p-md`)만", "새 라이브러리 설치 없이" |
| ⑥ 답의 모양 | "고친 부분만, 이유를 한 줄씩" |

### ✍️ 따라 치기 — Step 1. 질문 틀 만들기

⏱ 훈련생 실습 10분

`docs/ai-log.md`의 `## 질문 틀` **아래 일곱 줄(템플릿에 들어 있던 것)을 지우고**, 그 자리에 아래를 직접 쳐요. 치면서 각 줄이 왜 필요한지 위 표와 맞춰 보세요. 앞으로 질문할 때마다 이 틀을 복사해 채워요.
```markdown
- 상황: Next.js 16.4 App Router, TypeScript, Tailwind CSS 4 (팀 스타터 구조)
- 파일: (파일 경로)
- 코드: (관련 코드 전체)
- 오류: (메시지 전체, 줄 번호 포함)
- 원하는 결과: (화면에서 무엇이 어떻게 되어야 하는지)
- 규칙: 토큰 클래스만, 새 패키지 설치 없이, 'use client' 는 필요한 조각에만
- 답 모양: 바뀐 부분만 + 이유 한 줄씩
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

아래 두 질문 중 어느 쪽이 **우리 프로젝트에 바로 쓸 수 있는** 답을 받을까요? 이유도 적어 보세요. (읽기만 하세요)
```
A: 모달 만드는 법 알려줘
B: Next.js 16.4 App Router + Tailwind 4 프로젝트예요. components/Modal.tsx 에서
   <dialog>를 useRef와 useEffect로 열고 닫는데, Esc로 닫은 뒤 다시 열리지 않아요.
   (코드 붙임) 새 패키지 없이 고치는 방법을, 바뀐 줄만 이유와 함께 알려 주세요.
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

B예요. A로 물으면 AI는 흔히 **다른 환경**(예: 다른 UI 라이브러리 설치, 예전 Next.js 방식, `<div>`로 만든 모달)의 답을 줘요. 그 답을 우리 프로젝트에 맞추느라 시간이 더 들어요. 직접 A와 B를 각각 새 대화에서 물어보고, 답이 어떻게 다른지 `docs/ai-log.md`에 한 줄 적어 보세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

Step 1 틀의 `규칙:` 줄에 여러분 팀 규칙 하나를 더 적어 보세요. 예: `- 규칙: 컴포넌트 파일은 PascalCase, components/ 에` (스타터 README의 폴더 규칙). 규칙이 많을수록 고칠 거리가 줄어요.

---

## 2. 오류 메시지로 묻기

> ⏱ [첫날 1~2교시] 강사 설명 총 4분 · 훈련생 실습 총 9분 (합계 13분)

### 💥 일부러 틀려 보기 — Step 2. 오류를 내고 그대로 묻기

⏱ 훈련생 실습 6분

① `components/VisitGuideButton.tsx` 맨 위의 `'use client';` 줄을 **지우고** 저장 → 브라우저에서 `/items/1`을 열어요. 화면과 터미널에 오류가 나와요. 핵심 줄은 이거예요. (import 줄의 첫 번째 훅 이름이 들어가서, 이 파일은 `useRef`예요)
```
You're importing a module that depends on `useRef` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
```
② `docs/ai-log.md`의 질문 틀을 복사해 채우고 AI에게 보내요. **오류는 요약하지 말고** 나온 그대로 붙여요. (경로에 내 이름이 들어 있으면 `C:\Users\○○\` 처럼 가려도 돼요.)
```markdown
- 상황: Next.js 16.4 App Router, TypeScript, Tailwind CSS 4
- 파일: components/VisitGuideButton.tsx
- 코드: (파일 전체)
- 오류: You're importing a module that depends on `useRef` into a React Server Component module. ...
- 원하는 결과: 상세 페이지에서 '방문 전 확인하기' 버튼이 모달을 연다
- 답 모양: 바뀐 부분만 + 이유 한 줄씩
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

대부분의 AI는 "파일 맨 위에 `'use client';`를 추가하라"고 답해요. 그대로 고치고 저장 → 오류가 사라지고 버튼이 다시 동작하면 끝. 이 질문과 결과를 기록 표에 한 줄 남겨요(4장).

### 💡 왜 오류를 그대로 붙일까?

⏱ 강사 설명 4분

오류 메시지 안에 **답이 이미 들어 있는 경우가 많아요** (`To fix, mark the file ... with the "use client" directive.`). AI도 사람도 원문을 봐야 정확히 고쳐요. "빨간 오류 나요"만 쓰면 AI는 추측으로 답해요.

> 💡 그리고 **AI에게 묻기 전에 오류 마지막 줄을 먼저 읽어 보세요.** JS 디버깅 연습(DevTools·오류 읽기) 시간에 연습한 것처럼, 스스로 고칠 수 있는 오류가 많아요. AI는 그다음이에요.

---

## 3. AI가 준 코드 검증하기

> ⏱ [첫날 2~4교시] 강사 설명 총 30분 · 훈련생 실습 총 90분 (합계 120분)

### 개념 이해

⏱ 강사 설명 8분

AI 코드를 받으면 **바로 붙여 넣지 않고** 아래 순서로 확인해요. Figma에서 플러그인이 만든 레이어를 그대로 넘기지 않고 이름·Auto Layout·토큰을 점검하는 것과 같아요.

| 순서 | 무엇을 | 어떻게 |
|---|---|---|
| 1 | **읽기** — 모르는 줄이 있나? | 모르는 줄에 표시하고 AI에게 "이 줄이 무슨 뜻이에요?" 되묻기. 설명할 수 없는 코드는 넣지 않아요 |
| 2 | **위험한 줄** — 비밀 값, 모르는 주소, 새 패키지, **`any`·`!`·`as`·`@ts-ignore`** | 키·토큰 문자열은 지우고, 새 패키지는 팀과 상의. TS 표기는 [읽기 사전](../../docs/shared/ts-reading.md) 3절로 하나씩 확인 |
| 3 | **실행** | `npm run dev`로 화면에서 직접 눌러 보기 |
| 4 | **린트·빌드** | `npm run lint`(`any`·`@ts-ignore`를 잡아요), `npm run build`(타입 오류를 잡아요) |
| 5 | **접근성** | R01의 ⌨️ 키보드 점검표 |
| 6 | **팀 규칙** | 토큰 클래스, 파일 위치·이름, 서버/클라이언트 나누기 |
| 7 | **공식 문서** | 처음 보는 함수·옵션은 nextjs.org, react.dev, MDN에서 이름을 찾아 확인 |

### 오늘의 재료 — AI가 준 "공유 버튼" 초안

⏱ 강사 설명 7분 · 훈련생 실습 13분

누군가 AI에게 "Next.js 상세 페이지에 지금 주소를 복사하는 공유 버튼 컴포넌트를 TypeScript로 만들어 줘"라고 물어서 받은 코드예요. `exercises/ai-draft/ShareButton.tsx`에 있어요. **읽기만 하세요.**
```tsx
import { useState } from 'react';

const API_KEY = 'sk-test-1234567890abcdef'; // 공유 횟수 통계용 키

export default function ShareButton(props: any) {
  const [message, setMessage] = useState(null);
  const url = window.location.href;
  const title = document.querySelector('h1')!.textContent;

  function handleClick() {
    navigator.clipboard.writeText(`${title as string} ${url}`);
    setMessage('복사 완료!');
    // @ts-ignore
    document.getElementById('share-count').textContent = '1';
    props.onCopy(url);
  }
```
```tsx
  return (
    <div
      onClick={handleClick}
      className="cursor-pointer rounded-md bg-[#2563eb] px-4 py-2 text-white"
    >
      {message ?? '링크 복사'}
    </div>
  );
}
```
> 💡 AI가 TypeScript로 써 줬는데도 **타입이 약한 줄**이 여러 개예요. AI는 "오류 없이 돌아가는 코드"를 내려고 `any`, `!`, `as`, `@ts-ignore`를 쉽게 써요. 타입 검사를 **끄거나 우겨서** 지나가게 만드는 표기들이에요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

위 표의 1~7 순서로 읽으면서, 문제가 될 줄을 **최소 6개** 적어 보세요. (힌트: 서버/클라이언트, 비밀 값, 키보드, 토큰, 그리고 [읽기 사전](../../docs/shared/ts-reading.md) 3절의 `any`·`!`·`as`·`@ts-ignore`)

### ✍️ 따라 치기 — Step 3. 초안을 넣고 빌드로 확인하기

⏱ 훈련생 실습 8분

일부러 초안을 **그대로** 넣어서 도구가 무엇을 잡는지 봐요.
1. `exercises/ai-draft/ShareButton.tsx`를 `pro-ready/components/ShareButton.tsx`로 복사해요. (오늘 유일하게 **복사하는** 파일이에요. 검증 연습 재료라서요.)
2. `app/items/[id]/page.tsx`에서 `import VisitGuideButton ...` **아래**에 import를 넣고,
```tsx
import ShareButton from '@/components/ShareButton';
```
`<VisitGuideButton placeName={item.title} />` **바로 아래**에 한 줄을 넣어요.
```tsx
        <ShareButton />
```
3. 개발 서버를 `Ctrl + C`로 끄고 빌드해요.
```bash
npm run build
```

### 🔍 결과 확인 — 첫 번째 오류

⏱ 훈련생 실습 3분

빌드가 실패해요. Step 2(2장)에서 본 그 오류예요. (이번 파일은 `useState`만 불러와서 훅 이름이 `useState`로 나와요)
```
./components/ShareButton.tsx:3:10
Error: You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
```
AI는 우리 파일이 **서버 컴포넌트 페이지 안에** 들어간다는 걸 몰랐어요. 질문에 "App Router"를 안 썼으니까요. (이 단계는 TypeScript 검사 **전**이라 타입 오류는 아직 안 보여요.)

### ✍️ 따라 치기 — Step 4. 'use client'를 넣고 다시 빌드하기

⏱ 훈련생 실습 7분

`components/ShareButton.tsx` **맨 첫 줄**에 추가하고 다시 빌드해요.
```tsx
// ===== Step 4. 'use client'를 넣고 다시 빌드하기 =====
'use client';
```
```bash
npm run build
```

### 💥 두 번째 오류 — 타입 오류 읽기

⏱ 강사 설명 4분 · 훈련생 실습 7분

이번엔 컴파일은 통과하고 **TypeScript 검사**(`Running TypeScript ...`)에서 멈춰요. 핵심 줄은 이거예요.
```
components/ShareButton.tsx(15,16): error TS2345: Argument of type '"복사 완료!"' is not assignable to parameter of type 'SetStateAction<null>'.
Failed to type check.
```
(줄·칸 숫자는 내 파일 위쪽 주석 줄 수에 따라 조금 달라요)
- 읽는 법(Day 11): **파일(줄,칸) → 오류 번호 → 설명**. `setMessage('복사 완료!')` 줄에서, 글자(`"복사 완료!"`)를 `SetStateAction<null>` 자리에 넣을 수 없다는 뜻이에요.
- 원인은 위쪽 `useState(null)`이에요. 처음 값이 `null`뿐이라 TS가 "이 state에는 `null`만 들어가요"라고 **추론**했어요. 글자도 담으려면 `useState<string | null>(null)`이나 `useState('')`가 맞아요 (Day 16).
- ⚠️ AI가 흔히 하는 "고침"이 있어요. 이 줄 위에 `// @ts-ignore`를 붙이면 빌드가 통과해요. 하지만 **오류를 고친 게 아니라 가린 거예요.** 초안에도 이미 그런 줄이 하나 있어요(아래 표에서 찾아요).

먼저 `useState(null)`을 `useState('')`로 고치고 다시 빌드해 보세요. 이번에는 타입 검사는 통과하고, 페이지를 미리 만드는 단계(`Generating static pages`)에서 실패해요.
```
Error occurred prerendering page "/items/1". Read more: https://nextjs.org/docs/messages/prerender-error
ReferenceError: window is not defined
> 10 |   const url = window.location.href;
Export encountered an error on /items/[id]/page: /items/1, exiting the build.
```
> 줄 번호(`> 10 |`)는 파일 위쪽 주석 줄 수에 따라 조금 다를 수 있어요.
- `'use client'` 컴포넌트도 **처음 HTML은 서버(빌드)에서 한 번 그려요**(Day 23). 서버에는 브라우저 창(`window`)이 없어요.
- `const url = window.location.href;`가 컴포넌트 **본문**(그리는 중)에 있어서 서버에서도 실행된 거예요. 바로 아래 `document.querySelector(...)`도 같은 문제예요.
- 고치는 법: `window`는 **클릭했을 때** 실행되는 함수 안에서만 써요. 클릭은 브라우저에서만 일어나니까요.

> 💡 이 오류는 `npm run dev`에서는 화면을 열어 봐야 보이고, `npm run build`에서는 바로 드러나요. AI 코드는 **빌드까지** 돌려 봐야 하는 이유예요. 그리고 타입 오류를 **가린 줄**(`@ts-ignore`)이나 **우긴 줄**(`!`, `as`)은 빌드가 못 잡아요. 그래서 다음의 린트와 눈으로 읽기가 필요해요.

### ✍️ 따라 해 보기 — Step 4½. 린트와 눈으로 타입을 약하게 만든 줄 찾기

⏱ 훈련생 실습 12분

초안 상태(`'use client'`와 `useState('')`만 고친 채)에서 `npm run lint`를 돌려요.
```
components/ShareButton.tsx
   6:7   warning  'API_KEY' is assigned a value but never used
   8:44  error    Unexpected any. Specify a different type          @typescript-eslint/no-explicit-any
  16:5   error    Use "@ts-expect-error" instead of "@ts-ignore", as "@ts-ignore" will do nothing if the following line is error-free

✖ 3 problems (2 errors, 1 warning)
```
(실제 출력은 줄 끝에 규칙 이름이 한 칸씩 더 붙어요. 여기서는 줄여 적었어요. 줄·칸 숫자는 내 파일에 따라 한두 줄 달라요 — Step 4에서 맨 위에 줄을 더했다면 그만큼 밀려요)
- `any`와 `@ts-ignore`는 **린트가** 잡아 줘요. 하지만 `!`와 `as`는 린트도 안 잡아요(우리 설정 기준). **눈으로** 읽어야 해요.
- `API_KEY`는 쓰이지도 않는 비밀 값이에요(경고). 비밀 값은 코드에 두지 않아요.

AI 초안에서 [읽기 사전](../../docs/shared/ts-reading.md) 3절의 표기를 하나씩 확인해요.
| 초안의 줄 | 무슨 일이 생길 수 있나 | 고치는 방향 |
|---|---|---|
| `props: any` | props 검사를 **껐어요.** `props.onCpy(url)`처럼 오타를 내도 TS가 몰라요 | 쓰는 props가 없으면 지우기, 있으면 `type ShareButtonProps = { … }` |
| `document.querySelector('h1')!.textContent` | `!`로 "h1은 반드시 있어"라고 우겼어요. 없는 페이지에서는 **실행 중에 터져요** | 쓰지 않거나, `?.`·`if`로 확인 |
| `` `${title as string} ...` `` | `textContent`는 `string \| null`인데 `as string`으로 `null` 가능성을 **지웠어요.** `null`이면 "null"이라는 글자가 복사돼요 | `as` 없이 `?? ''`처럼 값을 정하기 |
| `// @ts-ignore` + `getElementById('share-count').textContent = ...` | "`null`일 수 있음" 오류를 숨겼어요. 그런 id가 없으면 **실행 중에** `TypeError` | 지우기. 필요하면 `if (el) el.textContent = …` |
| `useState(null)` | 위 💥에서 본 타입 오류의 원인 | `useState('')` |
| `props.onCopy(url)` | `props`가 `any`라서 `onCopy`가 없어도 TS가 몰라요 | 쓰지 않으니 지우기 |

### ✍️ 따라 치기 — Step 5. 직접 고치기 — 비밀 값·타입·window·버튼

⏱ 훈련생 실습 27분

`components/ShareButton.tsx`의 `'use client';` **아래를 모두 지우고** 다시 칩니다. 위에서부터 차례로.
```tsx
// ===== Step 5. 직접 고치기 — 비밀 값·window·버튼 =====
import { useState } from 'react';

// 비밀 키 줄은 지웠어요. 쓰지도 않는 값이었고, 비밀 값은 코드에 두지 않아요.
export default function ShareButton() {
  const [message, setMessage] = useState('');
```
이어서 칩니다.
```tsx
  // window 는 클릭했을 때(브라우저에서만) 읽어요
  async function handleClick() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage('링크를 복사했어요.');
    } catch {
      setMessage('복사하지 못했어요. 주소창의 주소를 직접 복사해 주세요.');
    }
  }
```
이어서 칩니다.
```tsx
  return (
    <div className="flex items-center gap-sm">
      <button
        type="button"
        onClick={handleClick}
        className="rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary hover:bg-primary-strong"
      >
        링크 복사
      </button>
      <p role="status" className="text-caption text-text">
        {message}
      </p>
    </div>
  );
}
```

### 한 줄씩 뜯어보기 — 초안과 비교

⏱ 강사 설명 11분

| 초안 | 고친 코드 | 왜 |
|---|---|---|
| `const API_KEY = 'sk-...'` | 지움 | 비밀 값은 코드·GitHub·AI 대화에 두지 않아요. 필요하면 `.env.local` (R04) |
| `props: any` | 지움 | 타입 검사를 끈 `any`. 받는 값이 없으면 안 받아요 |
| `useState(null)` | `useState('')` | 처음 값으로 TS가 타입을 **추론**해요. `null`이면 `null`만 담는 state가 돼요 (타입 오류의 원인) |
| `!` · `as string` · `@ts-ignore` | 모두 지움 | 오류를 우기거나 가린 것. 쓰지 않는 기능(제목·카운트)이라 코드째 지웠어요 |
| 본문의 `window.location.href` | 클릭 함수 안 | 서버에서 그릴 때는 `window`가 없어요 |
| `navigator.clipboard.writeText(url);` | `await` + `try { } catch { }` | 복사는 시간이 걸리고 **실패할 수도** 있어요(권한·보안 환경). `async`/`await`는 Day 07 |
| `<div onClick>` | `<button type="button">` | `<div>`는 `Tab`으로 못 가고 `Enter`로 못 눌러요. 버튼은 진짜 `<button>` (R01) |
| `bg-[#2563eb] px-4 py-2 text-white` | `bg-primary px-md py-sm text-on-primary` | 팀 규칙: 토큰 클래스만 (스타터 README) |
| `'복사 완료!'`로 버튼 글자 바꾸기 | 옆에 `role="status"` 문장 | 버튼 이름은 그대로 두고, 결과는 상태 문장으로. `role="status"`는 `aria-live="polite"`와 같은 효과라 낭독기가 읽어 줘요 |
| `catch {` | (새 문법) | 오류 내용을 쓰지 않을 때는 `catch (error)`의 괄호를 생략할 수 있어요 |

### 🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로

⏱ 훈련생 실습 3분

`const [message, setMessage] = useState('');` — 이 줄에서 TS는 `message`를 어떤 타입으로 알고 있을까요? 한 문장으로 적어 보세요. (힌트: 처음 값이 `''`)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

1. `npm run build` → 통과, `npm run lint` → 아무 경고 없이 끝.
2. `npm run dev` → `/items/1`에서 "링크 복사"를 누르면 옆에 "링크를 복사했어요."가 보여요. 메모장에 `Ctrl + V` → `http://localhost:3000/items/1`이 붙어요.
3. 키보드로: `Tab`으로 "링크 복사"에 가서 `Enter` → 같은 문장이 보여요.

> 💡 `navigator.clipboard`는 **보안 연결(https)** 이나 `localhost`에서만 써요(MDN). Vercel 주소는 https라 배포한 뒤에도 돼요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

Step 5의 `setMessage('링크를 복사했어요.');`를 `setMessage('주소를 복사했어요. 친구에게 붙여 넣어 보세요!');`로 바꿔 보세요. 버튼 이름("링크 복사")은 그대로이고 상태 문장만 바뀌어요.

---

## 4. AI 사용 기록 남기기

> ⏱ [첫날 4교시] 강사 설명 총 7분 · 훈련생 실습 총 7분 (합계 14분)

### 개념 이해

⏱ 강사 설명 3분

프로젝트 평가표에는 **AI활용도**가 있어요. "AI를 많이 썼다"가 아니라 **"AI에게 무엇을 맡겼고, 나는 무엇을 확인했는가"** 를 봐요. 기록이 있으면 발표 때 근거가 되고, 같은 실수를 반복하지 않아요.

### ✍️ 따라 치기 — Step 6. 오늘 한 일 기록하기

⏱ 훈련생 실습 7분

`docs/ai-log.md`의 `## 기록` 표에서 비어 있는 줄(`|  |  | …`)을 지우고, 그 자리에 오늘 두 건을 적어요. (표 머리 줄은 템플릿에 이미 있어요. 아래는 **예시**이니 여러분 말로 쓰세요.)
```markdown
| 11/14 | 대화형 AI | 'use client' 오류 원인 (오류 원문 붙임) | 맨 위에 'use client' 추가하라는 답 | dev 화면, build 통과 | 없음 | components/VisitGuideButton.tsx | 개인정보 없음 ✅ |
| 11/14 | 대화형 AI | 공유 버튼 컴포넌트 초안 | useState·clipboard 코드 | build 오류 2개, 키보드, 토큰 | 비밀 키 삭제, window 위치, div→button, 토큰 클래스 | components/ShareButton.tsx | 비밀 키 지움 ✅ |
```

### 💡 기록할 때 기준

⏱ 강사 설명 4분

- **맡긴 일**은 질문 요약 한 줄. 비밀 값·개인정보가 들어간 질문은 애초에 하지 않아요.
- **확인한 것**은 "봤다"가 아니라 **무엇으로**: `build 통과`, `lint 0`, `키보드 Tab/Enter/Esc`, `nextjs.org Image 문서`.
- **고친 것**이 "없음"이어도 괜찮아요. 확인했다는 기록이 중요해요.
- 디자인 작업(F08)에서 AI를 쓴 것도 같은 표에 적어요.
- **프로젝트 1·2에서는 Notion에 개인별로** 기록해요. 공통 양식은 `08-team-project/templates/ai-log.md`의 **3칸**(무엇을 맡겼나 · 무엇을 고쳤나·버렸나 · 무엇으로 확인했나·설명할 수 있나)이에요. 오늘 쓴 자세한 표를 줄인 모양이라, "맡긴 것", "고친 것·버린 것", "직접 확인한 것" 칸을 옮겨 적으면 돼요. AI 도움을 받은 PR이면 PR 본문 "리뷰어에게"에 "AI 도움: ○○, 직접 확인: ○○"를 적어요.

---

## 5. 에이전트 코딩 — Claude Code로 팀 AI 설정 묶기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 20분 · 훈련생 실습 총 28분 (합계 48분)

⏱ 바로 아래 본문 — 강사 설명 3분

> 공식 문서(2026-11-20 확인): [Claude Code 문서](https://code.claude.com/docs/en/setup) · 도구 비교·플랜 추천·출처는 [AI 실무 설계](../../docs/AI-실무-설계.md)에 모아 두었어요.

### 개념 이해 — 대화형 AI와 에이전트

⏱ 강사 설명 11분

| | 대화형 AI (W~Git 단원) | 에이전트 (Day 11~, 오늘) |
|---|---|---|
| 맥락 | 내가 붙여 넣은 것만 | 프로젝트 폴더를 **직접 읽음** |
| 결과 | 답 글 | 파일을 **직접 바꾸고** 명령(빌드 등)을 실행 |
| 사람이 할 일 | 붙여 넣고 고치기 | **계획 승인 · diff 읽기 · 검증** |
| 팀 규칙 | 각자 지침 | 저장소에 **설정 묶음**을 커밋해 모두 같은 규칙 |

오늘은 지금까지 회차마다 하나씩 써 본 기능(Day 11 CLAUDE.md, Day 16a 스킬, Day 19a 플러그인, Day 20 서브에이전트, Day 24 훅, Day 25 MCP)을 **팀 저장소 하나에 묶어요.** 프로젝트 1·2 첫날 이 묶음을 그대로 가져가요.

| 파일 | 하는 일 | git에 올리나 |
|---|---|---|
| `CLAUDE.md` | 프로젝트 규칙·명령. **맥락이지 강제가 아님** | 올림 |
| `.claude/skills/<이름>/SKILL.md` | 팀이 반복하는 작업(품질 점검 등) | 올림 |
| `.claude/agents/<이름>.md` | 점검 담당 서브에이전트 | 올림 |
| `.claude/settings.json` | 팀 권한·훅. 예: `.env` 읽기 막기 | 올림 |
| `.claude/settings.local.json`, `CLAUDE.local.md` | 내 컴퓨터만의 설정 | **안 올림** |
| `.mcp.json` | 팀이 같이 쓰는 MCP 서버(Figma 등). 키는 `${변수}` 로 | 올림 |
| `.env.local` | 비밀 키 | **절대 안 올림** |

### ✍️ 따라 해 보기 — 팀 설정 ① CLAUDE.md 에 팀 규칙 쓰기

⏱ 훈련생 실습 10분

1. VS Code 터미널에서 오늘 프로젝트 폴더로 이동해 `claude` 를 실행하고 `/init` 만 입력해요. 이미 CLAUDE.md 가 있으면 고칠 점을 제안해요.
2. Claude Code는 **CLAUDE.md 가 있으면 AGENTS.md 를 읽지 않아요**(공식 문서). 그리고 우리 팀 스타터는 다음 6장에서 볼 `AGENTS.md` 를 git에 올리지 않아요. 그래서 AGENTS.md 를 불러오는 대신, 같은 안내(Next.js 내장 문서 기준)를 CLAUDE.md 에 **직접 한 줄로** 적어요. 끝나면 CLAUDE.md 에 아래를 쳐요.

```markdown
# 팀 규칙
- Next.js 코드는 node_modules/next/dist/docs 의 문서를 기준으로 쓴다.
- TypeScript, 함수 컴포넌트, Tailwind 토큰 클래스만 쓴다.
- 파일을 바꾸기 전에 계획을 보여 준다.
- 끝나면 npm run lint, npm run build 로 확인한다.
- .env 파일은 읽지도 고치지도 않는다.
```

### ✍️ 따라 해 보기 — 팀 설정 ② 비밀 값 막기 (권한 설정)

⏱ 훈련생 실습 9분

CLAUDE.md 의 "읽지 않는다"는 부탁일 뿐이에요. **반드시** 막으려면 권한 설정에 적어요. `.claude/settings.json` 을 만들고:

```json
{
  "permissions": {
    "deny": ["Read(./.env)", "Read(./.env.*)"]
  }
}
```

### ✍️ 따라 해 보기 — 팀 설정 ③ 스킬·MCP 함께 올리기

⏱ 훈련생 실습 6분

1. R02 AI 실무에서 만든 `.claude/skills/quality-check/` 를 이 저장소로 옮겨요. `/quality-check` 로 불러지는지 확인해요.
2. Figma MCP를 **팀 범위**로 추가해요. 이 명령은 프로젝트 맨 위에 `.mcp.json` 을 만들어요.

```bash
claude mcp add --transport http --scope project figma https://mcp.figma.com/mcp
```

3. `.mcp.json` 을 열어 내용을 **읽어요.** 팀원이 처음 열면 Claude Code가 이 서버를 써도 되는지 물어요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`git status` 에 `CLAUDE.md`, `.claude/skills/…`, `.claude/settings.json`, `.mcp.json` 이 보이고, **`.env.local` 은 보이지 않으면** 성공이에요. Claude Code에게 "`.env.local` 내용을 보여 줘"라고 해 보세요. 권한 설정 때문에 **거절**되면 ②가 잘 된 거예요.

### 💡 프로젝트에서 더 쓰는 것 (강사 시연)

⏱ 강사 설명 6분

| 기능 | 하는 일 | 주의 |
|---|---|---|
| GitHub Actions (`/install-github-app`) | 이슈·PR 댓글에 `@claude` 를 쓰면 일을 맡길 수 있어요 | 저장소 관리자 권한과 비밀 키 등록이 필요해요. 키는 저장소에 직접 쓰지 않아요 |
| `/code-review` | 브랜치 변경을 버그 중심으로 리뷰 | AI 리뷰는 **보조**. 머지 승인은 사람이 해요 |
| 플러그인 마켓플레이스 | 팀이 쓰는 스킬·서브에이전트를 묶어 배포 | 플러그인은 내 권한으로 코드를 실행해요. 출처를 확인하고 설치해요 |

> 💡 다른 도구로 옮겨도 생각은 같아요. OpenAI Codex는 `AGENTS.md`·스킬(`SKILL.md`)·`codex mcp`, Google Antigravity는 `GEMINI.md`·`AGENTS.md`·스킬을 써요. 에디터 안 자동 완성은 GitHub Copilot도 있어요(수업 필수 아님).

---

## 6. AGENTS.md — AI 도구용 안내 파일

> ⏱ [둘째 날 1~2교시] 강사 설명 총 4분 · 훈련생 실습 총 19분 (합계 23분)

### 개념 이해

⏱ 강사 설명 4분

Day 21에서 AI 코딩 도구 안에서 `npm run dev`를 켜면 `AGENTS.md`가 생긴다고 했죠. 오늘 그 정체를 알아봐요. Next.js 공식 문서(AI Coding Agents 가이드, `agentRules`)의 설명을 쉽게 옮기면:
- AI는 **예전 Next.js로 공부한 상태**일 수 있어요. 그래서 이미 없어진 방법을 권하기도 해요.
- Next.js 16.2부터 설치된 버전과 **똑같은 문서**가 `node_modules/next/dist/docs/` 안에 같이 들어 있어요.
- `AGENTS.md`에는 "답하기 전에 그 문서를 먼저 읽어라"는 안내가 적혀 있고, Claude Code·Codex·Cursor·GitHub Copilot 같은 **코딩 에이전트**가 작업을 시작할 때 이 파일을 읽어요.

### ✍️ 따라 치기 — Step 7. AGENTS.md와 내장 문서 열어 보기

⏱ 훈련생 실습 15분

1. VS Code 탐색기에서 `pro-ready/AGENTS.md`가 있으면 열어 보세요. `<!-- BEGIN:nextjs-agent-rules -->`로 시작하는 짧은 안내가 보여요. 파일이 없으면 AI 코딩 도구 안에서 실행한 적이 없는 거예요. 그럴 땐 `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/agentRules.md` 를 열면 같은 안내 문구를 볼 수 있어요.
   파일이 없어도 괜찮아요. Next.js가 넣어 주는 안내 문구(관리 블록)는 아래와 같아요. (Next.js 16.4에 들어 있는 `agentRules.md`의 원문 그대로예요. **읽기만 하세요.**)
```md
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
```
   | 문장 | 쉬운 뜻 |
   |---|---|
   | This is NOT the Next.js you know | "네가 아는 Next.js가 아니야" — AI가 공부한 예전 판과 다르다는 경고 |
   | Read the relevant guide in `node_modules/next/dist/docs/` … before writing any code | 코드를 쓰기 **전에** 설치된 판의 내장 문서부터 읽어라 |
   | Heed deprecation notices | "더 이상 권장하지 않음(deprecated)" 표시를 지켜라 |
   | This block is written and re-added by `next dev` | 이 덩어리는 `next dev`가 쓰고, 지워도 다시 넣는다 |
   | `<!-- BEGIN … -->` ~ `<!-- END … -->` | Next.js는 이 표시 **사이만** 고치고, 바깥에 적은 내용은 그대로 둬요 |

   > 💡 이 블록은 "커밋하면 깔끔하다"고 하지만, 우리 강의 저장소와 팀 스타터는 `.gitignore`로 `AGENTS.md`를 올리지 않기로 정했어요(아래 💡). 팀 규칙을 따라요.
2. `node_modules/next/dist/docs/` 폴더를 펼쳐 보세요. `01-app` 폴더 안에 nextjs.org/docs와 같은 구조의 문서가 있어요.
3. `docs/ai-log.md`의 질문 틀 `규칙:` 줄 **아래**에 한 줄 더 적어요.
```markdown
- 규칙: Next.js 는 16.4 기준으로. 확실하지 않으면 nextjs.org 공식 문서 링크와 함께 답해 줘
```

### 🔍 결과 확인 — AI가 예전 방식을 권할 때

⏱ 훈련생 실습 4분

대화형 AI는 `AGENTS.md`를 못 보니, 이런 **예전 방식**을 권하면 공식 문서로 확인하세요.
| AI가 권할 수 있는 것 | 지금(16.4) | 확인한 공식 문서 |
|---|---|---|
| `next lint` 명령 | Next.js 16에서 **없어짐** → `eslint` 직접 (`npm run lint`) | nextjs.org/docs/app/api-reference/config/eslint |
| `<Image priority />` | 16에서 **권장 안 함(deprecated)** → `preload`, 대부분은 `loading="eager"`나 `fetchPriority="high"` | nextjs.org/docs/app/api-reference/components/image |
| `pages/` 폴더, `getServerSideProps` | 우리는 **App Router**(`app/` 폴더)를 써요 | nextjs.org/docs/app |
| `tailwind.config.js`에 색 등록 | Tailwind 4는 CSS의 `@theme`에 (Day 24·25) | tailwindcss.com/docs/theme |

> 💡 `AGENTS.md`는 강의 저장소와 팀 스타터의 `.gitignore`에 들어 있어서 **GitHub에 올리지 않아요**(AI 도구를 쓰는 팀원 컴퓨터에만 생겨서 충돌하지 않게). 생겼다면 지우지 말고 그대로 두세요.

---

## 7. 하지 말 것 — AI 안전 수칙

> ⏱ [둘째 날 2교시] 강사 설명 7분

| 하지 말 것 | 왜 | 대신 |
|---|---|---|
| API 키·비밀번호·토큰을 질문에 붙이기 | 대화 내용이 서비스 쪽에 저장될 수 있어요 | `sk-...` 같은 값은 `(비밀 키)`로 바꿔서 묻기 |
| 개인정보(이름·전화·이메일·주소) 붙이기 | 남의 정보를 동의 없이 넘기는 일 | 예시 값(`홍길동`, `010-0000-0000`)으로 |
| 설명할 수 없는 코드를 PR로 올리기 | 리뷰어도 나도 모르는 코드는 고칠 수 없어요 | 모르는 줄은 되묻고, 그래도 모르면 넣지 않기 |
| AI 코드를 검증 없이 `main`에 머지 | 빌드가 깨지면 팀 전체 배포가 멈춰요 | 3장 검증 순서 + PR 체크리스트 |
| 출처 모르는 긴 코드·이미지를 그대로 쓰기 | 저작권·라이선스 문제가 생길 수 있어요 | 짧게 참고하고 직접 쓰기, 이미지는 강의 자료·팀 시안 것만 |
| AI로 과제 전체를 만들기 | 손이 기억하지 못해요. 프로젝트 기간엔 새 기술을 안 가르쳐요 | 막힌 **한 지점**만 묻기 |

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 114분

### 기본 과제 — "AI 코드 검토" 연습

⏱ 훈련생 실습 72분

> 🔴 이 과제는 **AI 없이** 해요 — AI가 만든 초안을 **내 눈으로 판단하는** 연습이에요. 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/ai-draft/ScrollTopButton.tsx`는 AI가 만든 "맨 위로 가기" 버튼 초안이에요.
1. 파일을 **읽고**, 문제라고 생각하는 줄 옆에 `// 문제:` 주석으로 이유를 적으세요. (TODO 1~5가 힌트예요)
2. `pro-ready/components/ScrollTopButton.tsx`로 복사한 뒤 고치고, `app/layout.tsx`의 `</main>` **아래**에 `<ScrollTopButton />`을 넣어 확인하세요. (import도 잊지 말고요)
3. `npm run lint`·`npm run build` 통과 + 키보드로 눌러지는지 확인.
4. `docs/ai-log.md`에 한 줄 기록.

할 일 요약 (TODO 5개):
1. 서버/클라이언트 — 이 파일에 필요한 첫 줄
2. 서버에서 그릴 때 없는 것을 본문에서 쓰는 줄
3. 키보드로 누를 수 없는 요소
4. 토큰을 안 쓴 클래스
5. 타입 검사를 꺼 버린 곳(`any`) — `npm run lint`가 알려 줘요. 쓰지 않는 값은 지우세요

### 도전 과제 — 질문부터 기록까지 혼자

⏱ 훈련생 실습 42분

> 🟢 **AI 써요** — 질문 원문·고친 곳·검증 결과까지 기록해요

`exercises/challenge.md`를 읽고, **처음부터 AI에게 질문을 써서** "카드 목록 카테고리 필터 버튼"을 만들어 보세요. 질문 원문·받은 답에서 고친 곳·검증 결과를 모두 기록하는 것까지가 과제예요.

정답은 `solutions/` 폴더(그대로 `npm install` → `npm run dev`로 실행되는 프로젝트)의 `components/ScrollTopButton.tsx`, `components/CategoryFilter.tsx`, `docs/ai-log.md`(기록 예시)에 있어요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| ``You're importing a module that depends on `useState` into a React Server Component module. ...`` | AI 코드에 `'use client'`가 없음 (AI가 App Router인 걸 모름) | 파일 첫 줄에 `'use client';`, 질문 틀 `상황:`에 "App Router" |
| `error TS2345: Argument of type '"…"' is not assignable to parameter of type 'SetStateAction<null>'.` (빌드 `Running TypeScript` 단계) | `useState(null)`이라 TS가 "`null`만 담는 state"로 추론함 | `useState('')` 또는 `useState<string \| null>(null)`. `@ts-ignore`로 가리지 않기 |
| `Unexpected any. Specify a different type` (`npm run lint`, `@typescript-eslint/no-explicit-any`) | AI 코드의 `any` | 실제 타입으로. 안 쓰는 값이면 지우기 |
| `ReferenceError: window is not defined` (빌드의 `Generating static pages` 단계) | `window`·`document`·`localStorage`를 컴포넌트 **본문**에서 씀 | 클릭 함수나 `useEffect` 안으로 옮기기 |
| `npx next lint` → `Invalid project directory provided, no such directory: C:\...\pro-ready\lint` | AI가 알려 준 `next lint`는 Next.js 16에서 없어져서, `lint`를 **폴더 이름**으로 알아들음 | `npm run lint` (`eslint`) |
| `Module not found: Can't resolve 'framer-motion'` 처럼 처음 보는 패키지 | AI가 설치 안 된 패키지를 씀 | 질문 규칙에 "새 패키지 설치 없이". 꼭 필요하면 팀과 상의 후 설치 |
| AI 답의 클래스가 화면에서 아무 효과 없음 (`bg-brand-500` 등) | 우리 `tokens.css`에 없는 이름을 지어냄(환각) | `app/tokens.css`의 이름만. 질문에 토큰 표를 붙이기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 질문 틀(상황·파일·코드·오류·원하는 결과·규칙·답 모양)로 AI에게 물을 수 있다
- [ ] AI 코드를 검증 순서 1~7로 확인하고, 적어도 `lint`와 `build`는 꼭 돌린다
- [ ] `window is not defined`가 왜 나는지 설명할 수 있다
- [ ] AI 코드에서 `any`·`!`·`as`·`@ts-ignore`를 찾고 왜 위험한지 말할 수 있다
- [ ] 비밀 값·개인정보를 AI에 붙이지 않는다
- [ ] `docs/ai-log.md`에 오늘 두 건 이상 기록했다
- [ ] `git status` 에 AI 설정 묶음은 보이고 `.env.local` 은 보이지 않는다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

```bash
git add .
git commit -m "feat: 링크 복사 버튼 추가 (AI 초안 검증 후 수정)"
git push
```
```bash
git add .
git commit -m "docs: AI 사용 기록 시작"
git push
```
> 💡 `docs/ai-log.md`도 커밋해요(연습 기록). 프로젝트 1·2에서는 3칸 공통 양식으로 줄여 **Notion에 개인별로** 기록하고, 그 기록이 평가 근거가 돼요.
> Vercel에 연결해 두었다면(R02) push할 때마다 새로 배포돼요. 주소는 그대로이고, 내용이 새 배포로 바뀌어요. 배포 주소에서 "링크 복사"를 눌러 `https://...vercel.app/items/1`이 복사되는지도 확인해 보세요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

사이트를 배포했으면, 사람들이 **실제로 어떻게 쓰는지** 궁금해지죠. 다음 시간(R04)에는 **Google Analytics 4(GA4)** 를 연결해서 페이지를 몇 번 봤는지, "방문 전 확인하기" 버튼을 몇 번 눌렀는지 **숫자로** 보고, 그 숫자로 개선안을 써 봐요.
