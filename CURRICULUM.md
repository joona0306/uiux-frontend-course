# UIUX 프론트엔드 과정 — 218일 계획 요약

- 대상: 비전공 UIUX 디자인 훈련생. 하루 4교시(교시마다 수업 50분 + 쉬는 시간 10분 = 수업 200분). (2026-11-17 하루 8시간 → 4시간으로 바뀌어, 총 시간은 같고 일수가 109일 → 218일이 됨. 옛 회차 하나 = 이틀)
- 흐름: **실무에서 일하는 순서** — 시안 → 웹 구현 → 동작 → 팀 관리 → 배포 → 데이터.
- 1–160일 수업, 161–217일 프로젝트 1·2 연속(강의 없음, 강사는 할 일·피드백), 218일 정리. 팀은 3명.
- 일차별 자료 폴더와 연결 규칙: [docs/109일-설계.md](docs/109일-설계.md) · 목차: [README.md](README.md) · 지금 기수(18일차부터): [docs/현재-기수-일정표.md](docs/현재-기수-일정표.md)

## 1. 전체 일정

| 단계 | 과정 일차 | 일수 | 끝나면 할 수 있는 것 |
|---|---|---|---|
| 1. 웹 기초 — HTML·CSS | 1–42 | 42 | 시맨틱 HTML, flex·grid·position, 모바일 우선 반응형, 움직임, CSS 변수(토큰)로 반응형 페이지 하나를 처음부터 끝까지 만들고 품질 점검 |
| 2. Figma·UX | 43–58 | 16 | 서비스 분석·리서치 → 사용자 여정·IA·와이어프레임 → 컴포넌트·Variables·반응형 프레임 → 프로토타입·사용성 테스트, AI 디자인 도구 기록 |
| 3. JavaScript | 59–90 | 32 | 변수~배열·객체, DOM·이벤트, 모바일 메뉴·탭·아코디언·슬라이드·`<dialog>` 모달·폼 검사, 모듈·fetch, 디버깅 — 퍼블리싱 페이지에 동작 붙이기 |
| 4. Git·GitHub 협업 | 91–96 | 6 | 버전 기록, GitHub·Pages 배포, 브랜치·PR·리뷰·충돌 해결 |
| 5. React (TypeScript) | 97–124 | 28 | 컴포넌트·props·state·폼·useEffect, Router, CSS Modules, Tailwind, 미니 포트폴리오 — 처음부터 TypeScript로(props·데이터 타입, 이벤트 타입, 타입 오류 읽기) |
| 6. Next.js · Figma → 코드 (TypeScript) | 125–140 | 16 | App Router, 동적 라우트, 서버/클라이언트 컴포넌트, Vercel 배포, Figma 토큰·컴포넌트를 코드로 + Dev resource 연결 |
| 7. 실무 준비 | 141–160 | 20 | 접근성 있는 React 인터랙션, 반응형·품질 점검(Lighthouse·린트), AI 코딩 도구, GA4 운영 데이터, 개인 실습(시안 → 배포), 팀 리허설, 프로젝트 준비 |
| 8. 프로젝트 1 · 상용 서비스 클론 | 161–182 | 22 | 흐름 분석 → 원본과 똑같이 클론(Figma·Next.js) → 리서치 → 개선 → 배포 → 발표 |
| 9. 프로젝트 2 · 반응형 웹사이트 | 183–217 | 35 | 자체 기획 → Figma → Next.js → 배포 → 운영 데이터·개선 → 발표 → 포트폴리오 |
| 정리 | 218 | 1 | 피드백 반영 마무리 |
| **합계** | | **218** | |

## 2. 단원 사이를 잇는 실

- **MY SHOP**: 같은 쇼핑몰(상품 8개, `docs/shared/`)을 HTML·CSS(W 단원) → Figma(F 단원) → JavaScript(Day 05·08) → React(Day 14·16) → Next.js(Day 23) → Figma→코드(Day 25·26)로 여러 번 만든다. 같은 결과물을 여러 기술로 만들어 보며 기술마다 무엇이 달라지는지 체감한다.
- **퍼블리싱 실습(W18–W20) → JS 마무리 실습(day08c)**: 직접 만든 반응형 페이지에 나중에 메뉴·슬라이드·모달·FAQ 동작을 붙인다.
- **토큰 한 벌**: W17 CSS 변수 → F05 Figma Variables → Day 25 Tailwind `@theme static` 까지 같은 이름(`--color-primary`, `--spacing-md` …).
- **Figma 파일 한 개**: F01에서 Education 팀 안에 만든 `my-shop-design` 을 F 단원 내내 키우고, Day 25·26에서 다시 열어 코드로 옮긴다.
- **브레이크포인트**: 640 · 768 · 1024 (목록 1 → 2 → 3열, 머리글은 768에서 한 줄) — CSS·Figma·Tailwind 모두 같다.
- **언어**: JavaScript 기초(59–96일)는 Vanilla JS, React부터는 TypeScript. 실무·Figma Make·AI가 주는 코드를 읽을 수 있게, 실무에서 자주 보는 TS 표기(`interface`·제네릭·`Record`·`Omit`·`satisfies`·`PageProps` 등)를 **회차마다 만드는 프로젝트 코드 안에서 직접 쓴다**(`docs/TS-도입-설계.md`). 처음 보는 표기는 `docs/shared/ts-reading.md` 사전에서 찾아본다.
- **AI 실무 트랙**: 회차마다 도전 과제 뒤 "🤖 AI 실무" 소절. 대화형 AI를 리뷰어·튜터로(W·F) → 짝 디버깅(JS) → 협업 문서(Git) → Claude Code 에이전트(CLAUDE.md·계획 모드·스킬·플러그인·서브에이전트·훅, React·Next) → Figma MCP(Day 25·26) → 팀 AI 설정 묶음(R03·프로젝트). 따라 치기·기본 과제는 AI 없이. 도구·플랜 추천·출처는 `docs/AI-실무-설계.md`.
- **포트폴리오**: Day 20(React) → Day 24(Next.js, Vercel) → 프로젝트 1·2 결과물.

## 3. 프로젝트 운영 원칙

- 프로젝트 기간에는 새 기술을 가르치지 않는다. 필요한 기술은 160일 안에서 모두 익힌다.
- 날마다 카드: 오늘 할 일 · 산출물 · 완료 기준 · 강사 체크포인트 · 피드백 질문 · 막히면 볼 자료.
- 평가: 기획력 · 완성도 · 협업역량 · AI활용도 · 발표능력 + 문서화(기획안·회의록) + 성찰일지 ([08-team-project/templates/rubric.md](08-team-project/templates/rubric.md)).
- 협업 도구: GitHub(이슈·PR·Projects 보드), Notion(회의록·성찰일지·AI 사용 기록), Figma(Education 팀, Dev resource와 PR 시안 링크로 GitHub과 연결).

## 3-1. 자료 폴더 구조

```
uiux-frontend-course/
├─ README.md                  ← 218일 목차
├─ CURRICULUM.md              ← 이 요약
├─ docs/                      ← 과정 설계서(218일, 파일 이름은 109일-설계.md), 현재 기수 일정표, 작성가이드, 작성자 공통지시, shared/(공통 데이터·CSS·사진 24장)
├─ 00-web/                    ← W01–W21 HTML·CSS (1–42일)
├─ 00-figma-ux/               ← F01–F08 Figma·UX (43–58일)
├─ 01-javascript/             ← JS (Day 01–08 + 보강 회차, 59–90일)
├─ 02-git/ · 07-github-collab/ ← Git·협업 (91–96일)
├─ 03-react-basic/ · 04-react-advanced/ ← React (97–124일)
├─ 05-nextjs/ · 06-figma-to-code/       ← Next.js · Figma→코드 (125–140일)
├─ 08-team-project/           ← 팀 공통 자료(starter, templates, 평가표, 강사 가이드, 주제 예시)
├─ 09-pro-ready/              ← R01–R07 실무 준비 (141–160일)
├─ 10-project-1-clone/        ← 프로젝트 1 운영 자료 (161–182일)
└─ 11-project-2-web/          ← 프로젝트 2 운영 자료 (183–218일)
```

회차 폴더 안: `README.md`(강의 자료) · `examples/`(따라 치기 완성본) · `exercises/`(실습 시작 파일) · `solutions/`(정답). 일부 W 회차는 `start/`(시작 파일)를 더 둔다.

## 4. 회차 README.md 공통 틀

[docs/작성가이드.md](docs/작성가이드.md) 3절(회차 README.md 형식)을 참고하세요.

## 5. 제작·고침 순서

1. 수업 진도보다 1~2주 앞서 단원 단위로 손본다.
2. 쓰기 전에 공식 문서(MDN, web.dev, react.dev, nextjs.org, tailwindcss.com, help.figma.com 등)로 그 시점 방식을 확인한다.
3. 예제 코드는 모두 실제로 실행해 확인한 뒤 싣는다(HTML 검사, 린트, 빌드).
4. 단원마다 독립 검토(학습 가능성·사실·일관성) → 수정 → 단원 사이 연결 검토 순서로 마무리한다.
