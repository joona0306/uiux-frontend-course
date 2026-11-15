# 템플릿 모음

팀 프로젝트에서 쓰는 문서 양식입니다. **복사해서 채워 쓰는** 파일이에요. 원본은 고치지 마세요.

## 어떻게 쓰나요?

1. 팀 저장소(스타터를 복제한 저장소)에 `docs/` 폴더를 만듭니다.
2. 아래 표에서 필요한 파일을 `docs/` 에 복사합니다.
3. `[ ]` 와 `____` 로 표시된 칸을 채우고, `docs/` 브랜치에서 커밋·푸시한 뒤 PR로 머지합니다.

> 💡 문서도 코드처럼 저장소에 두면, 누가 언제 무엇을 바꿨는지 기록이 남고 팀원 모두가 같은 최신본을 봅니다.
> 팀 저장소의 `main` 은 보호 규칙(PR 필수, 승인 1명)이 켜져 있어서, 문서도 `docs/할일-설명` 브랜치 → PR로 올립니다(Day 27 규칙). Notion에 두는 양식은 [R06 C절](../../09-pro-ready/r06-team-rehearsal/README.md)대로 데이터베이스 템플릿으로 만들어요.

## 파일 목록

R06 팀 리허설, 프로젝트 1(서비스 클론), 프로젝트 2(반응형 웹)에서 **같이 쓰는 양식**이에요. 프로젝트 전용 양식은 각 프로젝트의 `templates/` 에 있어요([프로젝트 1](../../10-project-1-clone/templates/), [프로젝트 2](../../11-project-2-web/templates/)).

| 파일 | 어디에 두나 | 언제 | 누가 | 하는 일 |
|---|---|---|---|---|
| [rubric.md](rubric.md) | — | R07 공개, 각 프로젝트 마지막 날 사용 | 강사 | 평가표(팀/개인, P1·P2 배점, 협업 지표) |
| [roles.md](roles.md) | 저장소 `docs/` | 프로젝트 첫날 | 팀 전체 | 역할 분담표 — 3명 역할, 페이지 담당, 공통 파일 "주인", 팀 약속 |
| [project-plan.md](project-plan.md) | 저장소 `docs/` | 프로젝트 2 D01–D02 | 팀 전체 | 기획서 — 주제, 사용자, 페이지 구성, 데이터, 일정 |
| [feature-spec.md](feature-spec.md) | 저장소 `docs/` | 프로젝트 2 D02 (프로젝트 1은 전용 요구사항 명세서) | 팀 전체 | 기능 명세 — 기능 목록, 우선순위(필수/중요/선택), 담당자 |
| [meeting-notes.md](meeting-notes.md) | Notion 회의록 템플릿 | 매일 | 그날 진행자 | 회의록 — 정한 것, 할 일, 강사 피드백 (+ 스탠드업 표) |
| [standup-log.md](standup-log.md) | Notion 회의록 (종류: 스탠드업) | 매일 아침 | 진행자(돌아가며) | 스탠드업 진행 순서와 기록 |
| [reflection-journal.md](reflection-journal.md) | Notion 성찰일지 템플릿 | 매일 5분 | 개인 | 성찰일지 — 오늘 한 일·배운 것·막힌 것·내일, 마무리 칸 |
| [ai-log.md](ai-log.md) | Notion AI 사용 기록 템플릿 | 결과물에 AI 도움을 넣을 때마다 | 개인 | 3칸: 맡긴 것 · 고친 것·버린 것 · 무엇으로 확인했나·설명할 수 있나 |
| [code-review-checklist.md](code-review-checklist.md) | — | 구현 기간 | 리뷰어 | 코드 리뷰할 때 보는 목록 |
| [test-scenarios.md](test-scenarios.md) | 저장소 `docs/` | 기능 동결 뒤 | 팀 전체 | 테스트 시나리오(375/768/1440·휴대폰), 버그 우선순위 |
| [presentation.md](presentation.md) | 저장소 `docs/` | 발표 전날·당일 | 팀 전체 | 발표 구성(문제 → 근거 → 해결 → 결과) |
| [peer-feedback.md](peer-feedback.md) | Notion 회의록(종류: 피드백) | 발표·중간 발표·리허설·교차 테스트 | 듣는 팀 | 상호 피드백 카드 |
| [retrospective.md](retrospective.md) | 저장소 `docs/` | 프로젝트 마지막 날 (R06은 미니 회고) | 팀 전체 + 개인 | 회고(KPT) |

## 저장소에 그대로 넣는 GitHub 양식 — `.github/`

`.github/` 폴더는 이름이 점(.)으로 시작해서 **파일 탐색기에서 숨겨져 보일 수 있어요.** VS Code 왼쪽 탐색기에서는 보입니다.

```
.github/
├─ pull_request_template.md   PR을 만들 때 본문에 자동으로 채워지는 양식
└─ ISSUE_TEMPLATE/
   ├─ feature.yml             "기능 만들기" 이슈 양식
   └─ bug.yml                 "버그 알리기" 이슈 양식
```

- `starter/` 에 **이미 같은 파일이 들어 있어요.** 스타터로 시작한 팀은 따로 복사할 필요가 없습니다.
- 양식은 **기본 브랜치(`main`)에 들어가 있어야** GitHub 화면에 나타납니다.
- 이슈 양식의 `labels` 에 쓴 `enhancement`, `bug` 는 새 저장소에 GitHub가 기본으로 만들어 주는 라벨이에요. 라벨을 지웠다면 **Issues → Labels → New label** 로 같은 이름을 다시 만드세요. (양식이 라벨을 자동으로 만들어 주지는 않아요.)
- 이슈 양식의 "필수 입력"(`required: true`)은 **공개(public) 저장소에서만** 강제됩니다.

### 이슈 양식이 어떻게 보이나요?
저장소 **Issues** 탭 → **New issue** 를 누르면 "기능 만들기 / 버그 알리기" 중 하나를 고르는 화면이 나오고, 고르면 칸이 나뉜 입력 양식이 열립니다. 양식으로 만든 이슈는 제목 앞에 `[기능]` 또는 `[버그]` 가 붙고 라벨이 자동으로 달려요.
