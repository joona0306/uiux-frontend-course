# 8단원. 협업 프로젝트 (Day 28–35)

> 지금까지 혼자 배운 것(JavaScript → React → Next.js → Figma → 코드 → GitHub 협업)을 **4~5명이 한 팀으로** 한 번에 써 보는 8일입니다.
> Figma에서 여럿이 한 파일을 함께 만들듯, 이번에는 **한 저장소에서 함께 코드를 만듭니다.**

이 단원은 따라 치기 자료가 아니라 **팀이 스스로 진행하는 안내서**예요. 매일 아침 그날 폴더의 README를 열어 "오늘 할 일 체크리스트"부터 보세요.

## 단원 목표
- [ ] Figma 시안과 디자인 토큰을 Next.js + Tailwind 코드로 옮겨 **배포된 사이트**를 만든다.
- [ ] 이슈 → 브랜치 → Pull Request → 코드 리뷰 → 머지 흐름으로 팀원과 **충돌 없이** 일을 나눠 한다.
- [ ] 만든 결과와 협업 과정을 **근거(시안, 저장소 기록, 배포 주소)를 들어** 발표하고 회고한다.

## 무엇을 만드나요?
- 팀 주제 사이트 1개: **페이지 3~5개**, 목록 → 상세 흐름 포함, 데이터는 `data/` 폴더의 JSON
- 기술: Next.js 16 (App Router, JavaScript) · Tailwind CSS 4 · GitHub(Issues, Projects, Pull requests) · Vercel
- 시작점: 이 폴더의 [`starter/`](starter/) — 폴더 규칙, 디자인 토큰 자리, 공통 컴포넌트 예시, PR·이슈 양식이 들어 있는 Next.js 프로젝트
- 주제가 고민되면: [주제 예시 5개](topic-examples.md)

## 일정표

하루 8시간 기준(오전 09:00–12:00, 오후 13:00–18:00). 강사가 반 사정에 맞게 시간을 옮길 수 있어요.

| Day | 폴더 | 오전 | 오후 | 그날 끝에 있어야 할 것 |
|---|---|---|---|---|
| 28 | [day28-kickoff](day28-kickoff/) | 팀 구성, 평가표 공개, 주제 선정, 기획서 | 기능 명세·우선순위, 역할, 저장소·보드 만들기, 이슈 등록 | 기획서, 기능 명세, 역할표, 저장소, 이슈 |
| 29 | [day29-design-system](day29-design-system/) | Figma 와이어프레임 → 시안 | 디자인 토큰, 공통 컴포넌트 정의, 토큰 PR | 주요 화면 시안, `tokens.css` 토큰 머지 |
| 30 | [day30-dev-sprint-1](day30-dev-sprint-1/) | 스탠드업, 공통 컴포넌트·레이아웃 | 각자 페이지 시작, **첫 PR·리뷰·머지** | 레이아웃·공통 컴포넌트 머지, 1인 1 PR |
| 31 | [day31-dev-sprint-2](day31-dev-sprint-2/) | 스탠드업, 필수 기능 개발 | 리뷰·머지, 충돌 해결 | 필수 기능 절반 머지 |
| 32 | [day32-dev-sprint-3](day32-dev-sprint-3/) | 스탠드업, 필수 기능 마무리 | **중간 점검(강사 시연 확인)**, 범위 조정 | 필수 기능 전부 머지 |
| 33 | [day33-dev-sprint-4](day33-dev-sprint-4/) | 스탠드업, 중요 기능·반응형 | 다듬기, **17:00 기능 동결** | 기능 개발 끝 |
| 34 | [day34-integration-deploy](day34-integration-deploy/) | 통합 테스트, 버그 이슈 등록·수정 | Vercel 배포, README, 발표 자료·리허설 | 배포 주소, README, 발표 자료 |
| 35 | [day35-presentation](day35-presentation/) | 발표 | 회고(KPT), 평가 | 회고 문서 |

> 💡 **Day 29–34 매일 아침 첫 10분은 스탠드업**입니다([스탠드업 기록 양식](templates/standup-log.md)).

## 산출물 (제출물)

| 산출물 | 언제까지 | 어디에 |
|---|---|---|
| 기획서 · 기능 명세 · 역할 분담표 | Day 28 | 팀 저장소 `docs/` |
| GitHub 이슈 · Projects 보드 | Day 28 (이후 매일 갱신) | 팀 저장소 |
| Figma 시안 · 디자인 토큰 · 공통 컴포넌트 정의 | Day 29 | Figma 파일 링크(README), `app/tokens.css` |
| 스탠드업 기록 | Day 28에 양식 복사, Day 29–34 매일 | `docs/standup-log.md` |
| 기능별 PR (리뷰 포함) | Day 30–34 | 팀 저장소 Pull requests |
| 배포된 사이트 · 팀 README | Day 34 | Vercel 주소, 저장소 `README.md` |
| 발표 자료 | Day 35 발표 전 | 강사에게 링크 |
| 회고 (팀 KPT + 개인) | Day 35 | `docs/retrospective.md` |

## 평가 기준 요약
자세한 기준은 [평가표](templates/rubric.md)를 보세요. **Day 28 첫 시간에 공개**합니다.

| 구분 | 항목 (배점) |
|---|---|
| 팀 60점 | 기능 완성도 15 · 디자인 구현 15 · 코드 구조 10 · 협업 과정 10 · 배포·문서 5 · 발표 5 |
| 개인 40점 | 맡은 기능 15 · PR 품질 8 · 리뷰 참여 8 · 팀 활동 5 · 회고 4 |

- 근거는 **GitHub 기록, 배포 사이트, 발표, 회고 문서**입니다. 그래서 일은 꼭 이슈·PR로 남겨 주세요.
- 협업 지표(머지된 PR, 남긴 리뷰, 닫은 이슈 각 1인 3개 이상 등)는 참고용 숫자예요. 숫자를 채우려고 PR을 잘게 쪼개는 것은 도움이 되지 않습니다.

## 폴더 안내

```
08-team-project/
├─ README.md                  이 문서 (단원 안내)
├─ topic-examples.md          주제 예시 5개
├─ instructor-guide.md        강사용 진행 가이드
├─ day28-kickoff/             Day 28 주제·기능·역할·이슈
├─ day29-design-system/       Day 29 Figma 시안·토큰·공통 컴포넌트
├─ day30-dev-sprint-1/        Day 30 개발 1일차
├─ day31-dev-sprint-2/        Day 31 개발 2일차
├─ day32-dev-sprint-3/        Day 32 개발 3일차 (중간 점검)
├─ day33-dev-sprint-4/        Day 33 개발 4일차 (기능 동결)
├─ day34-integration-deploy/  Day 34 통합·버그 수정·배포
├─ day35-presentation/        Day 35 발표·회고
├─ templates/                 문서 양식 + .github 양식
│  ├─ project-plan.md         기획서
│  ├─ feature-spec.md         기능 명세(우선순위)
│  ├─ roles.md                역할 분담표
│  ├─ standup-log.md          스탠드업 기록
│  ├─ code-review-checklist.md 코드 리뷰 체크리스트
│  ├─ presentation.md         발표 구성
│  ├─ retrospective.md        회고(KPT)
│  ├─ rubric.md               평가표
│  └─ .github/                PR 양식, 이슈 양식(기능·버그)
└─ starter/                   팀이 복제해 시작하는 Next.js 프로젝트
```

> `.github` 처럼 점(.)으로 시작하는 폴더는 Windows 탐색기·macOS Finder에서 숨겨져 보일 수 있어요. VS Code 탐색기에서는 보입니다.

## 이 단원에서 다시 쓰는 것 (복습 위치)

| 필요한 것 | 배운 곳 |
|---|---|
| `map`, 구조 분해, `import`/`export` | Day 04, 07 |
| 컴포넌트, props, `useState`, 목록과 `key` | Day 12–15 |
| `page.js`/`layout.js`, `Link`, 동적 주소 `[id]`, `Image` | Day 21–22 |
| `'use client'` (클릭·입력이 있는 컴포넌트) | Day 23 |
| Tailwind, Vercel 배포 | Day 19, 24 |
| Figma 변수 → `@theme static` 토큰, Variants → props, Dev Mode로 값 읽기, Dev resource로 컴포넌트에 코드 링크 | Day 25–26 |
| 브랜치, PR, 리뷰, 충돌 해결, Issues, Projects, PR·이슈에 Figma 시안 링크 | Day 27 |
