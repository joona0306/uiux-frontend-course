# 팀 작업 공통 자료

> 🤖 **AI 사용**: 🟢 써도 돼요. 대신 결과는 직접 확인하고(빌드·lint·원래 자료), **한 줄씩 설명할 수 있어야** 해요. 결과물에 넣었으면 [AI 사용 기록](../08-team-project/templates/ai-log.md)에, 코드는 PR "AI 도움" 칸에도 남겨요. 개인정보는 AI에 넣지 않아요 ([왜?](../00-web/w01-start/README.md#ai를-쓰는-규칙))

> R06 팀 리허설(과정 155–158일차), 프로젝트 1 · 상용 서비스 클론(161–182일차), 프로젝트 2 · 반응형 웹사이트(183–218일차)에서 **같이 쓰는 자료**를 모아 둔 곳이에요.
> 일차별 진행 카드는 여기 없고, 각 회차·프로젝트 폴더에 있어요.

## 어디서 시작하나요?

| 과정 일차 | 무엇 | 폴더 |
|---|---|---|
| 155–158 | R06. 팀 리허설 — 3명이 이슈 → 브랜치 → PR → 리뷰 → 머지 → Vercel 배포 한 바퀴, Notion 회의록 시작 | [09-pro-ready/r06-team-rehearsal](../09-pro-ready/r06-team-rehearsal/README.md) |
| 159~160 | R07. 프로젝트 준비 — 진행 방식, 평가 기준, 팀 편성, Notion, 발표 구성법, 저작권 규칙 | [09-pro-ready/r07-project-prep](../09-pro-ready/r07-project-prep/README.md) |
| 161–182 | 프로젝트 1 · 상용 서비스 클론 (22일) | [10-project-1-clone](../10-project-1-clone/README.md) |
| 183–218 | 프로젝트 2 · 반응형 웹사이트 (35일 + 마지막 218일차 과정 정리) | [11-project-2-web](../11-project-2-web/README.md) |

- 팀은 **3명**, 두 프로젝트를 같은 팀이 이어서 하는 것이 기본이에요(R07 3절).
- 두 프로젝트 모두 이 폴더의 [`starter/`](starter/)로 **새 저장소**를 만들어 Next.js + Tailwind로 구현하고 Vercel로 배포해요.
- 프로젝트 기간에는 **강의가 없어요.** 강사는 그날 할 일을 알려 주고 피드백만 해요. 필요한 기술은 80일 안에서 모두 배웠어요.

## 이 폴더에 있는 것

```
08-team-project/
├─ README.md                  이 문서
├─ instructor-guide.md        강사용 공통 가이드 (사전 준비, 운영 원칙, 설정 주의, 평가 운영)
├─ topic-examples.md          프로젝트 2 주제 예시 5개
├─ templates/                 공통 문서 양식 + .github 양식
│  ├─ rubric.md               평가표 (프로젝트 1·2 배점)
│  ├─ roles.md                역할 분담표 (3명)
│  ├─ project-plan.md         기획서
│  ├─ feature-spec.md         기능 명세 (우선순위)
│  ├─ meeting-notes.md        회의록 (Notion 템플릿 내용)
│  ├─ standup-log.md          스탠드업
│  ├─ reflection-journal.md   성찰일지 (개인)
│  ├─ ai-log.md               AI 사용 기록 (개인)
│  ├─ code-review-checklist.md 코드 리뷰 체크리스트
│  ├─ test-scenarios.md       테스트 시나리오·버그 우선순위
│  ├─ presentation.md         발표 구성
│  ├─ peer-feedback.md        상호 피드백 카드
│  ├─ retrospective.md        회고(KPT)
│  └─ .github/                PR 양식, 이슈 양식(기능·버그) — starter/.github 와 늘 똑같이
└─ starter/                   팀이 복사해 시작하는 Next.js 16 + Tailwind 4 프로젝트
```

> `.github` 처럼 점(.)으로 시작하는 폴더는 Windows 탐색기·macOS Finder에서 숨겨져 보일 수 있어요. VS Code 탐색기에서는 보입니다.
> 강의 자료를 고칠 때: `templates/.github` 와 `starter/.github` 는 **두 곳을 늘 똑같이** 유지해요.

## 스타터 (`starter/`)

- 폴더 규칙, 디자인 토큰 자리(`app/tokens.css` 의 `@theme static`), 공통 컴포넌트 예시(`Header`, `Button`, `Card`), 목록 → 상세 예시(`/items`, `/items/[id]`), 예시 데이터(`data/items.ts`, 이미지 6장), PR·이슈 양식이 들어 있어요.
- 기술: Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · GitHub(Issues, Projects, Pull requests) · Vercel
- 저장소 만드는 법: [R06 A절](../09-pro-ready/r06-team-rehearsal/README.md). 팀 README·브랜치 규칙·커밋 규칙은 [`starter/README.md`](starter/README.md)에 있어요.

## 평가 기준 요약
자세한 기준은 [평가표](templates/rubric.md)를 보세요. **R07(159~160일차)에 공개**합니다.

| 구분 | 항목 (프로젝트 1 / 프로젝트 2 배점) |
|---|---|
| 팀 60점 | 기획력 15 / 10 · 완성도(소스코드·배포 사이트) 20 / 25 · 협업역량 10 · AI활용도 5 · 발표능력 5 · 문서화(기획안·회의록) 5 |
| 개인 40점 | 맡은 일 15 · PR 품질 8 · 리뷰 참여 7 · 성찰일지 6 · AI 사용 기록 4 |
| 참고 | 팀 상호 피드백(점수화하지 않음), 포트폴리오 확인(통과/보완) |

- 근거는 **GitHub 기록, 배포 사이트, Figma, Notion(기획 문서·회의록·성찰일지·AI 사용 기록), 발표**예요. 그래서 일은 꼭 이슈·PR로, 결정은 회의록으로 남겨 주세요.

## 팀 작업에서 다시 쓰는 것 (복습 위치)

| 필요한 것 | 배운 곳 |
|---|---|
| `map`, 구조 분해, `import`/`export` | Day 04, 07 |
| 컴포넌트, props, `useState`, 목록과 `key` | Day 12–15 |
| `page.tsx`/`layout.tsx`, `Link`, 동적 주소 `[id]`, `Image` | Day 21–22 |
| `'use client'` (클릭·입력이 있는 컴포넌트), 여러 페이지가 함께 쓰는 값(Context) | Day 17, 23 |
| 타입 표기(`type Props`, 유니언), 타입 오류 읽기 | Day 11–12, 14 |
| Tailwind, Vercel 배포 | Day 19, 24 |
| Figma 변수 → `@theme static` 토큰, Variants → props, Dev Mode로 값 읽기, Dev resource로 컴포넌트에 코드 링크 | Day 25–26, F04–F06 |
| 브랜치, PR, 리뷰, 충돌 해결, Issues, Projects, PR·이슈에 Figma 시안 링크 | Day 27, R06 |
| 모바일 메뉴·모달·슬라이드, 품질 점검, AI 코딩, GA4 | R01–R04 |
