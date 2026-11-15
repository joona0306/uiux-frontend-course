# AI 사용 기록 — 민지 (예시)

> R03~R05 연습용 기록장이에요. `pro-ready/docs/ai-log.md` 로 복사해서 씁니다.
> **프로젝트 1·2에서는 Notion에 개인별로 기록해요.** 공통 양식은 `08-team-project/templates/ai-log.md` 의 **3칸**(무엇을 맡겼나 · 무엇을 고쳤나·버렸나 · 무엇으로 확인했나·설명할 수 있나)이에요. 오늘은 검증 습관을 익히려고 아래 **자세한 표**로 써 보고, 프로젝트에서는 그중 핵심만 3칸으로 줄여 Notion에 적어요.
> 평가의 "AI활용도"는 많이 썼는가가 아니라 **무엇을 맡기고 무엇을 직접 확인·수정했는가**를 봐요(F08, R03).
> 비밀 값(API 키·비밀번호·토큰)과 개인정보는 질문에도, 이 기록에도 적지 않아요.

## 질문 틀
<!-- ===== Step 1. 질문 틀 만들기 ===== -->
- 상황: Next.js 16.4 App Router, TypeScript, Tailwind CSS 4 (팀 스타터 구조)
- 파일: (파일 경로)
- 코드: (관련 코드 전체)
- 오류: (메시지 전체, 줄 번호 포함)
- 원하는 결과: (화면에서 무엇이 어떻게 되어야 하는지)
- 규칙: 토큰 클래스만, 새 패키지 설치 없이, 'use client' 는 필요한 조각에만
<!-- ===== Step 7. AGENTS.md와 내장 문서 열어 보기 ===== -->
- 규칙: Next.js 는 16.4 기준으로. 확실하지 않으면 nextjs.org 공식 문서 링크와 함께 답해 줘
- 답 모양: 바뀐 부분만 + 이유 한 줄씩

## 기록

| 날짜 · #이슈 | 도구 | 맡긴 것 | 받은 결과 | 직접 확인한 것 | 고친 것 · 버린 것 | 들어간 곳 | 저작권·개인정보 |
|---|---|---|---|---|---|---|---|
<!-- ===== Step 6. 오늘 한 일 기록하기 ===== -->
| 11/14 | 대화형 AI | 'use client' 오류 원인 (오류 원문 붙임) | 맨 위에 'use client' 추가하라는 답 | dev 화면, build 통과 | 없음 | components/VisitGuideButton.tsx | 개인정보 없음 ✅ |
| 11/14 | 대화형 AI | 공유 버튼 컴포넌트 초안 | useState·clipboard 코드 | build 오류 3번(서버 컴포넌트·타입 TS2345·window), lint(any·@ts-ignore), 키보드, 토큰 | 비밀 키 삭제, any→타입, @ts-ignore·`!`·`as` 제거(null 확인으로), window 위치, div→button, 토큰 클래스 | components/ShareButton.tsx | 비밀 키 지움 ✅ |
| 11/14 | (주어진 AI 초안) | 맨 위로 버튼 초안 검토 (기본 과제) | ScrollTopButton 초안 | build: window is not defined 재현, 키보드 Tab/Enter, lint 0 | 'use client', any→MouseEvent(안 쓰는 인자는 삭제), scrollY 를 useEffect+scroll 이벤트로, span→button, 토큰 클래스, 움직임 줄이기 설정 반영 | components/ScrollTopButton.tsx | 해당 없음 ✅ |
| 11/14 | 대화형 AI | 카테고리 필터 (도전 과제, 질문 원문은 아래) | 필터 버튼 + 목록 코드 | build·lint 통과, 320px, 키보드, aria-pressed 확인(Elements) | 거른 목록을 useEffect 로 state 에 넣던 부분 → 계산으로 바꿈, bg-blue-600 → bg-primary, 'use client' 를 페이지에서 떼어 컴포넌트로 | components/CategoryFilter.tsx, app/items/page.tsx | 개인정보 없음 ✅ |

### 도전 과제 질문 원문
- 상황: Next.js 16.4 App Router, TypeScript, Tailwind CSS 4 (팀 스타터 구조)
- 파일: app/items/page.tsx (서버 컴포넌트), components/Card.tsx
- 코드: (두 파일 전체를 붙였어요)
- 오류: 없음
- 원하는 결과: 카드 목록 위에 전체·산책·카페·행사·전시 버튼. 누르면 그 카테고리만. 고른 버튼은 aria-pressed="true" 와 bg-primary text-on-primary. 목록 위에 "6곳"처럼 개수, role="status".
- 규칙: app/items/page.tsx 는 서버 컴포넌트 그대로, 상태는 components/CategoryFilter.tsx('use client')에만. 토큰 클래스만(bg-primary, text-on-primary, px-md …). 새 패키지 설치 없이.
- 답 모양: 새 파일 전체 + page.tsx 바뀐 줄 + 이유 한 줄씩

> ⚠️ 위 기록은 **쓰는 법을 보여 주는 예시**예요(AI가 흔히 주는 답의 문제를 가정해 적었어요). AI 답은 매번 달라요. 여러분은 **실제로 받은 답**과 **실제로 고친 것**을 적어요.

### 칸 쓰는 법
| 칸 | 예 |
|---|---|
| 도구 | 대화형 AI(ChatGPT, Claude 등), Copilot 인라인, Copilot Chat, Figma AI … |
| 맡긴 것 | 프롬프트 핵심 한두 줄: "공유 버튼 컴포넌트 초안", "'use client' 오류 원인" |
| 받은 결과 | "useState·clipboard 코드 20줄", "원인 설명 + 1줄 수정" |
| 직접 확인한 것 | **무엇으로**: `npm run build` 통과 · `npm run lint` 0 · 키보드 Tab/Enter/Esc · 320/768/1280px · 공식 문서 링크 |
| 고친 것 · 버린 것 | "비밀 키 삭제, window 위치 이동, div→button, 토큰 클래스" / 없으면 "없음" |
| 들어간 곳 | 파일·화면·커밋·PR: `components/ShareButton.tsx` |
| 저작권·개인정보 | "개인정보 넣지 않음 ✅", "출처 모르는 긴 코드 없음 ✅" |
