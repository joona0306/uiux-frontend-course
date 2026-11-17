# R06. 팀 리허설 (3명, 4일)

> 📅 과정 155–158일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🟢 써도 돼요. AI가 쓴 부분은 PR "AI 도움" 칸에 적고, 리뷰에서 "이 줄은 왜?"에 답할 수 있어야 해요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> 공연 전에 무대에서 한 번 맞춰 보는 리허설처럼, 프로젝트 전에 **3명이 한 저장소에서 협업 한 바퀴**를 미리 돌아 보는 이틀이에요.
> 이슈 → 브랜치 → PR → 리뷰 → 머지 → Vercel 배포, 그리고 Notion 회의록까지. 프로젝트 1·2에서 매일 쓰는 흐름을 여기서 손에 익힙니다.

> 🔤 팀 스타터는 **TypeScript**예요(`.tsx`/`.ts`). 낯선 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보고, 타입 오류가 나면 `npm run build`의 메시지를 **파일(줄,칸) → 오류 번호 → 설명** 순서로 읽어요(Day 11).

과정 155–158일차. 새 기술은 없어요. Day 27(브랜치·PR·리뷰·충돌), Day 24(Vercel 배포), Day 25–26(토큰·컴포넌트)에서 배운 것을 **팀으로** 해 보는 실습 회차입니다.
주제·디자인은 하지 않아요. 팀 스타터(`08-team-project/starter`)의 예시 화면을 그대로 두고 **일하는 방식만** 연습합니다.

> 이 문서의 A~I절은 프로젝트 1·2 기간에도 계속 펴 보는 **절차 모음**이에요. 프로젝트 카드에서 "R06 D절"이라고 하면 이 문서의 D절을 뜻해요.

## 오늘의 목표 (이틀)
- [ ] 스타터로 팀 저장소를 만들고, 보드·이슈·Notion 팀 공간을 갖출 수 있다.
- [ ] 1인 2개 이상의 PR을 이슈 → 브랜치 → PR → 리뷰 → 머지로 올리고, 충돌을 한 번 이상 풀 수 있다.
- [ ] 팀 사이트를 Vercel에 배포하고, 팀원 커밋으로도 배포되는지 시험해 결과를 기록할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 리허설 | 실제 프로젝트 전에 같은 순서로 미리 해 보는 연습 |
| 이슈 (Issue) | GitHub에 올리는 "할 일 카드" 한 장. 번호(#12)가 붙는다 (Day 27) |
| Projects 보드 | 이슈 카드를 Todo → In Progress → Done 칸으로 옮기며 진행을 보는 판 (Day 27) |
| Collaborator (콜라보레이터) | 내 저장소에 쓰기 권한을 받은 팀원 |
| 머지 (Merge) | PR의 변경을 `main` 에 합치는 것 |
| Approve (어프루브) | 리뷰어가 "머지해도 좋아요"라고 승인하는 것 |
| 스탠드업 (Stand-up) | 매일 아침 10분, 어제·오늘·막힌 것만 말하는 회의 |
| 회의록 | 회의에서 **정한 것**과 **누가 언제까지 할지**를 적은 기록. 이 과정에서는 Notion에 쓴다 |
| 충돌 (Conflict) | 같은 파일의 같은 줄을 두 브랜치가 다르게 고쳐서 Git이 자동으로 합치지 못한 상태 |
| Production / Preview | Vercel 용어. `main` 의 배포 = Production(실제 주소), PR·다른 브랜치의 배포 = Preview(미리보기 주소) |

## 역할 (3명)

이틀 동안 맡은 역할은 프로젝트 1·2에서도 이어 쓸 수 있어요(바꿔도 됩니다). 역할은 **추가로 챙기는 일**이고, 세 명 모두 PR을 올립니다. 자세한 표는 [역할 분담표](../../08-team-project/templates/roles.md).

| 역할 | 리허설에서 하는 일 |
|---|---|
| 팀장 | 스탠드업·회의 진행, Notion 팀 공간 만들기, 보드 정리 |
| 디자인 리드 | 토큰 PR(E절), 공통 컴포넌트 담당 정하기 |
| 깃 관리자 | 저장소 만들기·초대·보호 규칙(A절), 보드(B절), Vercel 연결(H절) |

---

## 1일차 카드 (과정 155~156일차) — 저장소·보드·Notion, 그리고 첫 PR 한 바퀴

### 오늘 할 일
| 교시 · 시간 | 할 일 | 누가 | 볼 곳 |
|---|---|---|---|
| 첫날 1교시 · 강사 설명 20분 | 강사 안내: 이틀 목표, 팀 발표, 역할 정하기 | 모두 | 위 "역할" |
| 첫날 1~2교시 · 훈련생 실습 70분 | 저장소 만들기 → 초대 수락 → 전원 클론·실행 (`npm install` 에 6분 넘게 걸릴 수 있어요) | 깃 관리자 → 모두 | A절 |
| 첫날 2~3교시 · 훈련생 실습 40분 | Projects 보드 만들기, 리허설 이슈 4개 등록 | 깃 관리자 + 모두 | B절 |
| 첫날 3~4교시 · 훈련생 실습 50분 | Notion 팀 공간·회의록 만들기, **첫 회의록**(오늘 정한 역할·약속) | 팀장 + 모두 | C절 |
| 첫날 4교시 · 강사 설명 20분 | 한 바퀴 흐름 함께 읽기 | 모두 | D절 |
| 둘째 날 1~2교시 · 훈련생 실습 95분 | 각자 이슈 1개 → PR (아래 "리허설 이슈") | 각자 | D·E절 |
| 둘째 날 2~3교시 · 훈련생 실습 40분 | 서로 리뷰 → 리뷰 반영 → 머지 → 모두 `git pull` | 모두 | D절, [코드 리뷰 체크리스트](../../08-team-project/templates/code-review-checklist.md) |
| 둘째 날 3~4교시 · 강사 설명 20분 | 강사 체크포인트 | — | — |
| 둘째 날 4교시 · 훈련생 실습 30분 | 남은 PR 머지, 보드 정리 | 모두 | — |
| 둘째 날 4교시 · 훈련생 실습 15분 | 회의록 정리, 개인 성찰일지 5분 | 모두 | C절 |

### 리허설 이슈 (1일차, 1인 1개)
| 이슈 | 담당 | 바뀌는 파일 | 볼 곳 |
|---|---|---|---|
| `[기능] 디자인 토큰 색 바꾸기` | 디자인 리드 | `app/tokens.css` | E절 |
| `[기능] 소개 페이지(/about) 만들기` | 팀장 | `app/about/page.tsx` (새 파일) | D절 Step "새 페이지" |
| `[기능] 푸터 컴포넌트 만들기` | 깃 관리자 | `components/Footer.tsx` (새 파일), `app/layout.tsx` | D절 Step "새 컴포넌트" |
| `[문서] 회의록 링크를 README에 적기` | 누구나 (2일차로 미뤄도 됨) | `README.md` | C절 |

### 완료 기준
- [ ] 저장소가 Public이고 `main` 보호 규칙(PR 필수, 승인 1명, bypass 금지)이 켜져 있다
- [ ] 팀원 3명이 Collaborator로 수락했고(**Settings → Collaborators** 에 Pending 없음), 모두 `npm run dev` 로 스타터 화면을 봤다
- [ ] 보드가 저장소에 연결되어 있고, 이슈마다 담당자가 있다
- [ ] Notion 팀 공간에 회의록 데이터베이스와 템플릿이 있고, 첫 회의록이 있다. 강사도 그 페이지를 열 수 있다
- [ ] 세 명이 각자 PR 1개를 올렸고, 리뷰(Approve) 1개 이상을 남겼고, 최소 2개가 머지되었다
- [ ] 모두 `git pull` 후 바뀐 색·소개 페이지·푸터가 화면에 보인다

### 강사 체크포인트
| 시각 | 확인할 것 | 미달이면 |
|---|---|---|
| 첫날 2교시 중 | 전원 클론·실행, 보호 규칙 | 초대 Pending이면 메일·알림 확인부터. 실행 안 되는 PC는 `npm install` 여부 확인 |
| 첫날 4교시 중 | 보드·이슈 4개, Notion 회의록에 강사 접근 | 이슈는 둘째 날 시작 전까지. Notion이 막히면 오늘은 저장소 `docs/meeting-notes.md` 로 대신 |
| 둘째 날 3교시 중 | `is:pr is:merged` 2개 이상, 리뷰 없이 머지된 PR 없음 | PR이 없는 사람과 바로 작은 이슈를 골라 PR까지 같이 |

### 피드백 질문
- PR 본문의 "무엇을 했나요?"만 읽고 리뷰어가 무엇을 확인할지 알 수 있나요?
- 리뷰 댓글에 "잘한 점 1개 + 제안 1개"가 있었나요? Approve만 누르지 않았나요?
- 회의록에 "정한 것"과 "누가 언제까지"가 분명히 적혀 있나요?

### 막히면 볼 자료
- 브랜치·PR·리뷰·보호 규칙: [Day 27](../../07-github-collab/day27-branch-pr/)
- 토큰 이름 규칙: [Day 25](../../06-figma-to-code/day25-tokens-layout/), [F05](../../00-figma-ux/f05-variables-styles/)
- 새 페이지(`page.tsx`): [Day 21](../../05-nextjs/day21-next-start/)
- 이 문서 I절 "자주 생기는 문제와 해결"

---

## 2일차 카드 (과정 157~158일차) — 기능·충돌·배포, 그리고 미니 회고

### 오늘 할 일
| 교시 · 시간 | 할 일 | 누가 | 볼 곳 |
|---|---|---|---|
| 첫날 1교시 · 훈련생 실습 10분 | 스탠드업 (Notion 회의록에 기록) | 팀장 진행 | C절, [스탠드업 양식](../../08-team-project/templates/standup-log.md) |
| 첫날 1~3교시 · 훈련생 실습 115분 | 각자 이슈 1개씩 (아래 "리허설 이슈") → PR | 각자 | D·F절 |
| 첫날 3교시 · 훈련생 실습 25분 | 리뷰 시간 → 머지 | 모두 | D절 |
| 첫날 4교시 · 훈련생 실습 50분 | **충돌 연습**: 두 명이 같은 줄을 고쳐 일부러 충돌 내고 풀기 | 모두 | G절 |
| 둘째 날 1~2교시 · 훈련생 실습 75분 | Vercel 연결 → 배포 → **팀원 커밋 배포 시험** | 깃 관리자 + 팀원 1명 | H절 |
| 둘째 날 2교시 · 훈련생 실습 25분 | 배포 주소로 서로 확인, README에 배포 주소·Notion 링크 | 모두 | H절 |
| 둘째 날 3교시 · 훈련생 실습 25분 | 미니 회고(KPT 20분) → 프로젝트에 가져갈 Try 2개 | 모두 | [회고 양식](../../08-team-project/templates/retrospective.md) |
| 둘째 날 3교시 · 강사 설명 25분 | 강사 체크포인트 | — | — |
| 둘째 날 4교시 · 훈련생 실습 50분 | 남은 PR 정리, 회의록·성찰일지, 내일(R07) 준비 | 모두 | — |

### 리허설 이슈 (2일차, 1인 1개)
| 이슈 | 담당 | 볼 곳 |
|---|---|---|
| `[기능] 목록에서 카테고리 버튼으로 거른다` | 팀장 | F절 Step 1–4 |
| `[기능] 예시 주소 /items 를 /places 로 바꾼다` (링크 포함) | 깃 관리자 | F절 "예시 주소를 팀 주소로 바꾸기" |
| `[기능] 헤더 메뉴에 소개·장소 링크 정리` | 디자인 리드 | G절 충돌 연습과 같이 |

> 💡 거르기(F절)와 주소 바꾸기는 둘 다 `app/items/page.tsx` 를 건드려요. **먼저 머지된 쪽을 다른 사람이 `git merge main` 으로 받아** 이어 가세요. 이것도 충돌 연습이 됩니다.

### 완료 기준
- [ ] 1인 머지된 PR 2개 이상, 남긴 리뷰 2개 이상 (`is:pr is:merged author:아이디`, `is:pr reviewed-by:아이디`)
- [ ] 충돌을 한 번 이상 풀고, 어떻게 풀었는지 PR 댓글에 한 줄 남겼다
- [ ] 배포 주소에서 홈·목록(거르기)·상세·소개가 열린다. 저장소 **About** 에 배포 주소가 있다
- [ ] 팀원 커밋 배포 시험 결과(됨/막힘)와 "앞으로 머지는 누가"를 회의록과 README 메모에 적었다
- [ ] 미니 회고 Try 2개가 회의록에 있다
- [ ] 세 명 모두 이틀치 성찰일지가 있다

### 강사 체크포인트
| 시각 | 확인할 것 | 미달이면 |
|---|---|---|
| 첫날 3교시 끝 | 1~3교시 PR 리뷰가 실제로 달림 ("LGTM"만 있는 PR이 많지 않은가) | [코드 리뷰 체크리스트](../../08-team-project/templates/code-review-checklist.md)의 "좋은 댓글 쓰는 법"을 다시 안내 |
| 둘째 날 1교시 시작 | 팀마다 충돌을 한 번 풀었는가 | 화면 공유로 같이 풀고, 팀 전체가 과정을 보게 한다 |
| 둘째 날 3교시 중 | 배포 주소, Vercel 시험 결과 기록, Try 2개 | 시험 결과는 반 전체 표로 모아 프로젝트 기간 머지 담당을 정한다(아래 H절 4) |

### 피드백 질문
- 충돌이 났을 때 "누구 코드를 남길지" 어떻게 정했나요? 혼자 지우지 않았나요?
- 배포 주소에 마지막으로 머지한 화면이 보이나요? 어떻게 확인했나요?
- 프로젝트 1 첫날 바로 할 행동(Try)은 무엇인가요? 지켰는지 확인할 수 있게 쓰였나요?

### 막히면 볼 자료
- `'use client'`, 서버·클라이언트 컴포넌트: [Day 23](../../05-nextjs/day23-server-client/)
- 동적 주소 `[id]`: [Day 22](../../05-nextjs/day22-dynamic-routes/)
- 충돌: [Day 27](../../07-github-collab/day27-branch-pr/) Step 13
- Vercel 배포: [Day 24](../../05-nextjs/day24-deploy/)
- 이 문서 I절

---

## A. 저장소 만들기와 팀원 초대

> 프로젝트 1·2에서도 **새 저장소**를 이 순서로 만들어요. 리허설 저장소 이름 예: `team3-rehearsal`.

### A-1. 스타터로 저장소 만들기 — 깃 관리자

> 💡 AI 코딩 도구 안에서 `npm run dev` 를 켜면 `AGENTS.md` 파일이 생길 수 있어요(Day 21). 스타터의 `.gitignore` 에 이미 넣어 두어서 **Git에는 올라가지 않아요.** 팀원마다 생겨도 충돌하지 않으니 신경 쓰지 않아도 돼요.

1. 강의 자료의 `08-team-project/starter` 폴더를 **통째로 복사**해 바탕화면(또는 수업 폴더)에 붙여 넣고, 폴더 이름을 프로젝트 이름으로 바꿉니다. 예: `team3-rehearsal` (영어 소문자, 하이픈)
   > ⚠️ 붙여 넣는 곳이 **이미 Git 저장소 안**(예: Day 09에 `git init` 한 폴더 안)이면 안 돼요. 바탕화면처럼 Git 저장소가 아닌 폴더에서 시작하세요.
2. VS Code **File → Open Folder…** 로 그 폴더를 엽니다. 왼쪽 탐색기에 `.github` 폴더가 보이는지 확인하세요. (안 보이면 복사할 때 빠진 것이니 `starter/.github` 를 따로 복사)
3. VS Code 터미널(**Terminal → New Terminal**)에서 `npm install` 을 먼저 한 번 실행합니다. ⏱️ 교육장 네트워크에서는 **6분 이상** 걸릴 수 있어요(수업 자료 점검 때 실제로 약 9분 걸렸어요). 멈춘 것처럼 보여도 끄지 말고 기다리는 동안 B절 보드 만들기를 읽어 두세요. 패키지 버전을 기록한 **`package-lock.json`** 이 만들어지고, 이 파일을 첫 커밋에 넣어 팀원 모두가 같은 버전을 쓰게 해요. (`node_modules/` 는 `.gitignore` 에 있어서 올라가지 않아요.)

```bash
npm install
git init
git add .
git commit -m "feat: 팀 스타터로 프로젝트 시작"
git branch -M main
```

| 명령 | 뜻 |
|---|---|
| `npm install` | 패키지를 설치하고 `package-lock.json`(설치한 정확한 버전 목록)을 만든다 |
| `git init` | 이 폴더를 Git 저장소로 만든다 (Day 09) |
| `git branch -M main` | 기본 브랜치 이름을 `main` 으로 맞춘다. 이미 `main` 이면 아무 일도 안 일어난다 |

4. GitHub에서 **+ → New repository** 로 새 저장소를 만듭니다(Day 27 Step 7과 같아요).
   - Repository name: 폴더 이름과 같게
   - **Public** 선택 (무료 계정은 Public 저장소에서만 `main` 보호 규칙을 쓸 수 있어요(Day 27). 이슈 양식의 필수 입력도 공개 저장소에서만 강제되고, Figma Dev resource 링크도 공개여야 팀 밖에서 열려요)
   - README, .gitignore, license 는 **추가하지 않음** (이미 스타터에 있어요)
5. 만든 저장소 화면에 나온 주소로 연결하고 푸시합니다(Day 10).

```bash
git remote add origin https://github.com/깃관리자아이디/team3-rehearsal.git
git push -u origin main
```

6. 팀원 초대: 저장소 **Settings** → 왼쪽 **Access** 묶음의 **Collaborators** → **Add people** → 팀원 아이디 검색 → **Add 아이디 to 저장소이름**. 팀원 수만큼 반복합니다.
7. `main` 보호 규칙 켜기(Day 27 Step 8과 똑같이): **Settings** → **Branches** → **Add classic branch protection rule** → Branch name pattern `main` → **Require a pull request before merging** 체크 → **Require approvals** 체크, 승인 수 `1` → 아래쪽 **Do not allow bypassing the above settings** 체크 → **Create**.
   - bypass 금지를 체크해야 저장소 주인(깃 관리자)도 규칙을 건너뛸 수 없어요. 이제부터 문서도 PR로 올립니다.

### A-2. 초대 수락하고 내려받기 — 팀원 전원

1. 메일(또는 GitHub 알림)로 온 초대를 **수락**합니다. 수락해야 푸시할 수 있어요.
2. 저장소 페이지의 **Code** 버튼에서 주소를 복사해 클론하고 실행합니다.

```bash
git clone https://github.com/깃관리자아이디/team3-rehearsal.git
cd team3-rehearsal
npm install
npm run dev
```

   - 팀원은 `npm install` 만 쓰면 됩니다. 저장소의 `package-lock.json` 에 적힌 버전 그대로 설치돼요.
   - 설치 끝에 `vulnerabilities`(취약점) 경고가 나와도 **무시**하세요. 특히 `npm audit fix --force` 는 **실행하지 마세요** — 패키지 버전을 크게 바꿔 프로젝트가 깨질 수 있어요.
3. 브라우저에서 http://localhost:3000 을 열어 "팀 프로젝트 스타터" 화면과 **목록 보기** 버튼 → 카드 목록이 보이면 성공입니다.

## B. Projects 보드와 이슈

### B-1. 보드 만들기 — 깃 관리자
1. 오른쪽 위 프로필 사진 → **Your profile** → **Projects** 탭 → **New project**
2. **Board** 를 고르고, 프로젝트 이름을 적고 **Create project**
3. 저장소로 돌아와 **Projects** 탭 → **Link a project** → 방금 만든 보드를 고릅니다. (사용자 소유 보드는 **같은 사용자가 가진 저장소에만** 연결할 수 있어서, 보드도 깃 관리자 계정으로 만들어요.)
4. 보드 오른쪽 위 **…(More options) → Settings → Manage access** 에서 팀원을 **Write** 권한으로 초대합니다. (안 하면 팀원이 카드를 옮길 수 없어요)
5. 새 이슈가 보드에 자동으로 올라가게: 보드 오른쪽 위 **…(More options) → Workflows** → 왼쪽 **Auto-add to project** → **Edit** → Filters에서 팀 저장소를 고르고 `is:issue,pr` 를 입력 → **Save and turn on workflow**. (안 되면 Day 27처럼 이슈 주소를 보드 맨 아래 **+** 입력줄에 붙여 넣기)

> 💡 새 보드는 "이슈가 닫히거나 PR이 머지되면 Done 으로 옮기기" 자동화가 기본으로 켜져 있어요.

### B-2. 이슈 등록 — 각자 자기 이슈를
1. 저장소 **Issues** 탭 → **New issue** → **기능 만들기** 를 고릅니다. (스타터의 `.github/ISSUE_TEMPLATE/feature.yml` 양식)
2. 제목 예: `[기능] 소개 페이지(/about) 만들기`. **완료 조건**을 화면으로 확인할 수 있게 씁니다.
   - **Figma 시안 링크** 칸: 리허설에는 시안이 없으니 비워 둡니다. 프로젝트에서는 시안을 만든 뒤 이슈를 **Edit** 해 채워요(Figma에서 프레임을 선택한 채로 **Share → Copy link**).
3. 오른쪽 **Assignees** 에 담당자, **Projects** 에 팀 보드를 지정하고 **Submit new issue**(버튼 문구는 화면에 따라 조금 다를 수 있어요).
4. 이슈에 라벨이 안 붙으면 저장소에 `enhancement` 라벨이 없는 것이에요. **Issues → Labels → New label** 로 만듭니다(양식이 라벨을 자동으로 만들지는 않아요).

## C. Notion 팀 공간과 회의록

이 과정에서 **할 일은 GitHub(이슈·보드)**, **회의록·기획 공유·성찰일지·AI 사용 기록은 Notion**, **코드와 바로 이어지는 문서(README, 기능 명세, 디자인 시스템 정의표, 테스트 시나리오)는 저장소 `docs/`** 에 둡니다. 같은 내용을 두 곳에 쓰지 않으려는 약속이에요.

### C-1. 팀 공간 만들기 — 팀장
1. 팀장이 자기 Notion 워크스페이스에 새 페이지를 만들고 제목을 `팀이름 — 팀 공간` 으로 적습니다.
2. 오른쪽 위 **Share** → 팀원 이메일 입력 → 권한(편집 가능)을 고르고 **Invite**. 팀원을 워크스페이스 멤버로 넣을지 묻는 창이 나오면 **Skip for now** 를 골라 **게스트**로 초대합니다. 강사도 같은 방법으로 초대해요(강사가 회의록을 확인합니다).
   - 💡 게스트로 초대하는 까닭: Notion 무료(Free) 플랜은 멤버가 2명 이상인 워크스페이스에서 블록을 제한된 수만큼만 쓸 수 있다고 요금제 안내에 적혀 있어요. 게스트는 그 페이지에만 들어오는 방식이라, 한 사람의 워크스페이스에 팀 페이지를 두고 나머지를 게스트로 부르면 이 제한을 피할 수 있어요. 기관이 Notion 팀 플랜을 주면 그 안내를 따르세요.
   - 게스트 수에는 요금제별 한도가 있어요(요금제 표에 External guest 10명). 팀원 2명 + 강사 1명이면 충분해요.
3. 팀 공간 안에 아래 페이지를 만듭니다.

| 페이지 | 만드는 법 | 쓰는 사람 |
|---|---|---|
| 회의록 | 데이터베이스(Table). 속성: 날짜(Date), 종류(Select: 스탠드업/회의/피드백), 참석자, 결정 사항 | 회의 진행자 |
| 성찰일지 | 데이터베이스(Table). 속성: 날짜, 이름(Select). 한 사람이 하루 한 장 | 개인 |
| AI 사용 기록 | 데이터베이스(Table). 속성: 날짜, 이름, 도구, 용도. 본문은 [3칸 양식](../../08-team-project/templates/ai-log.md) | 개인 |
| 링크 모음 | 일반 페이지. 저장소·보드·Figma·배포 주소 | 팀장 |
| 기획 공유 | 일반 페이지. 프로젝트 기간에 분석·리서치·여정 문서를 붙임 | 모두 |

### C-2. 회의록 템플릿 넣기
1. 회의록 데이터베이스 오른쪽 위 **New** 옆의 아래 화살표 → **+ New template**
2. 템플릿 제목 `회의록` 을 적고, 본문에 [회의록 양식](../../08-team-project/templates/meeting-notes.md)의 내용을 옮깁니다.
3. 이제 **New** 옆 화살표에서 `회의록` 템플릿을 고르면 양식이 채워진 새 회의록이 생겨요. 성찰일지([양식](../../08-team-project/templates/reflection-journal.md)), AI 사용 기록([양식](../../08-team-project/templates/ai-log.md))도 같은 방법으로 템플릿을 만들어 둡니다.
4. (선택) 템플릿의 **•••** → **Repeat** 에서 매일 반복을 고르면 매일 새 페이지가 자동으로 생겨요. 주말에도 생길 수 있으니 팀이 정해서 쓰세요.

### C-3. GitHub 링크를 Notion에 붙이기 (Notion ↔ GitHub)
- 링크 모음·회의록에 GitHub 이슈·PR 주소를 붙여 넣으면 붙여 넣기 방식을 고르는 메뉴가 나와요. **Paste as: Preview**(미리보기 카드) 또는 **Paste as: Mention**(짧은 글자 링크)을 고릅니다. 처음 한 번은 GitHub 계정을 연결하라는 창이 나와요. (메뉴 이름은 화면 버전에 따라 다를 수 있어요.)
- GitHub 이슈·PR을 Notion 표로 자동 동기화하는 기능(GitHub Database sync)은 Notion 공식 도움말 기준 **Business 플랜 전용**이라 이 과정에서는 쓰지 않아요. 할 일의 기준은 **GitHub 보드 하나**입니다.
- 반대 방향: 저장소 `README.md` 의 링크 칸에 Notion 팀 공간 주소를 적어요(1일차 4번째 이슈).

### C-4. 첫 회의록 쓰기 (1일차 카드 첫날 3~4교시)
- 종류: 회의. 정할 것: 역할, 팀 약속(스탠드업 시각, 리뷰는 요청받고 몇 시간 안에, 막히면 몇 분 고민 후 묻기), 오늘 이슈 담당.
- "결정 사항"과 "할 일(누가·언제까지)"를 꼭 채웁니다. 이야기 내용을 다 받아 적을 필요는 없어요.
- ⚠️ 회의록·성찰일지에 다른 사람의 개인정보(전화번호, 주소)나 비밀번호·토큰을 적지 않아요.

## D. 하루 한 바퀴: 이슈 → 브랜치 → PR → 리뷰 → 머지

프로젝트 기간에 매일 여러 번 도는 흐름이에요. **Day 27에서 연습한 흐름 그대로**이고, 팀 저장소 `README.md`(스타터에서 온 것)의 "브랜치 규칙"과도 같습니다.

```
보드에서 내 이슈를 진행 중 칸으로 → 최신 main 에서 브랜치 → 작업·커밋 → 최신 main 을 내 브랜치로 합치기 → build 확인
→ 푸시 → PR(Closes #번호) → 리뷰 요청 → 리뷰 반영 → Approve → 머지 → 브랜치 삭제 → main 최신화
```

```bash
# ① 항상 최신 main 에서 출발
git switch main
git pull

# ② 이슈 #3(소개 페이지) 를 위한 브랜치
git switch -c feature/about-page

# ③ 작업하면서 의미 있는 단위로 커밋
git add .
git commit -m "feat: 소개 페이지 추가"

# ④ 올리기 직전, 그사이 머지된 main 을 내 브랜치로 합치고 빌드 확인
git switch main
git pull
git switch feature/about-page
git merge main
npm run build

# ⑤ 푸시
git push -u origin feature/about-page
```

⑥ GitHub의 **Compare & pull request** 로 PR을 만들고(제목은 커밋 규칙대로 `feat: 소개 페이지 추가`), 오른쪽 **Reviewers** 에 팀원 1명을 지정합니다. 본문 양식을 채우고 `Closes #3` 을 꼭 적어요.

⑦ 리뷰어가 **Approve** 하면 **Merge pull request** → **Confirm merge** → **Delete branch**. (`main` 보호 규칙 때문에 승인 전에는 머지 버튼이 눌리지 않아요. 머지 버튼을 누가 누를지는 H절 시험 결과로 정해요.)

⑧ 내 컴퓨터를 정리하고 다음 이슈로:

```bash
git switch main
git pull
git branch -d feature/about-page
```

| 명령 | 뜻 |
|---|---|
| `git merge main` (내 브랜치에서) | 그사이 다른 사람이 머지한 내용을 **내 브랜치로 가져와 합친다.** 충돌이 나면 여기서 납니다 — 내 컴퓨터에서 풀고 올리는 게 PR에서 막히는 것보다 낫다 (Day 27 Step 13) |
| `npm run build` | 배포할 때와 같은 검사. 개발 서버(`dev`)에서는 보이던 화면도 여기서 오류가 날 수 있어요 |
| `git branch -d 이름` | 머지가 끝난 내 컴퓨터의 브랜치 지우기 |

> 💡 **작은 PR이 좋은 이유**: 리뷰어가 10분 안에 볼 수 있고, 충돌이 적고, 문제가 생기면 원인을 찾기 쉬워요. 기준: **이슈 하나, 바뀐 파일 5개 안팎.**
> 💡 **리뷰 시간을 하루 두 번** 정해 두면(예: 첫날 끝, 둘째 날 3교시) "리뷰가 안 와서 기다리는" 시간이 줄어요. 리뷰 시간에는 개발을 멈추고 리뷰만 합니다. 리뷰는 [코드 리뷰 체크리스트](../../08-team-project/templates/code-review-checklist.md)로, 한 PR에 15분 이내, **잘한 점 1개 + 제안 1개**.

### Step "새 페이지" — 소개 페이지 `/about` (1일차 팀장)
`app` 폴더 안에 `about` 폴더를 만들고 그 안에 `page.tsx` 를 만들어 직접 칩니다(Day 21). 스타터의 `app/items/page.tsx` 를 열어 놓고 비교하며 쳐요.

```tsx
import type { Metadata } from 'next';

// Metadata: 페이지 제목·설명의 모양(타입). 이름을 틀리게 쓰면(예: titel) 빨간 줄이 생겨요.
export const metadata: Metadata = {
  title: '소개 | 팀 프로젝트',
};

// 소개 페이지 ( /about )
export default function AboutPage() {
  return (
    <section className="flex flex-col gap-md">
      <h1 className="text-heading font-bold">소개</h1>
      <p className="text-body text-text">우리 팀과 이 사이트를 소개하는 페이지입니다.</p>
    </section>
  );
}
```

🔍 결과 확인: `npm run dev` 상태에서 http://localhost:3000/about 을 열면 헤더 아래에 "소개" 제목이 보입니다. 헤더는 `layout.tsx` 에 있어서 따로 넣지 않아도 나와요.

- 페이지 안에서만 쓰는 조각은 `components/about/` 처럼 페이지 이름 폴더에 만듭니다. 공통 `components/` 바로 아래는 주인 구역이에요.
- 공통 컴포넌트는 `import Button from '@/components/Button';` 처럼 `@/` 로 불러옵니다. `@/` 는 프로젝트 맨 위 폴더를 뜻해요(`tsconfig.json` 의 `paths` 에 설정).

### Step "새 컴포넌트" — 푸터 (1일차 깃 관리자)
`components/Footer.tsx` 를 새로 만들어 칩니다. (받는 값이 없는 컴포넌트라서 props 타입도 필요 없어요)

```tsx
// 모든 페이지 아래에 보이는 공통 푸터 (app/layout.tsx 에서 한 번만 사용)
export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <p className="mx-auto max-w-5xl px-md py-md text-caption text-text-muted">
        © 2026 팀 이름. 교육용 프로젝트입니다.
      </p>
    </footer>
  );
}
```

그다음 `app/layout.tsx` 에서 두 군데를 고칩니다.
- 맨 위 `import Header from '@/components/Header';` 바로 아래에 `import Footer from '@/components/Footer';` 를 추가
- `<main …>{children}</main>` 바로 아래(스타터에서는 `</CartProvider>` 위, `<CartProvider>` 안), `<Footer />` 를 추가

🔍 결과 확인: 모든 페이지 맨 아래에 "© 2026 팀 이름. 교육용 프로젝트입니다." 가 보여요. `body` 에 `flex min-h-screen flex-col` 이, `main` 에 `flex-1` 이 있어서 내용이 짧아도 푸터가 화면 아래에 붙어요.

> 🔗 공통 컴포넌트 PR이 머지되면 **그 컴포넌트의 주인**이 팀 Figma 파일의 같은 컴포넌트에 **Dev resource** 로 GitHub 파일 주소(`components/Footer.tsx`)를 붙입니다(Day 26 "Figma ↔ GitHub 연결하기"). 리허설에는 시안이 없으니 생략하고, 프로젝트에서 꼭 해요.

## E. 첫 코드 PR: 디자인 토큰 바꾸기

프로젝트에서 디자인 리드가 **시안의 토큰 값을 코드로 옮기는 첫 PR**과 같은 절차예요. 이름 규칙은 Day 25와 같아요: Figma 변수 이름의 `/` 를 `-` 로 바꾸고 앞에 `--` 를 붙입니다(예외: `space/` 는 Tailwind 이름에 맞춰 `--spacing-`, 텍스트 스타일은 `--text-`). 스타터 `app/tokens.css` 에는 Day 25 실습의 이름과 값이 들어 있으니 **이름은 그대로 두고 값만 바꾸는 것**을 권해요. 이름을 바꾸면 공통 컴포넌트도 같이 고쳐야 하기 때문이에요.

| Figma 변수·스타일 | 스타터 CSS 토큰 (`app/tokens.css`) | 만들어지는 클래스 | 스타터 값 |
|---|---|---|---|
| `color/primary` · `primary-strong` · `primary-subtle` · `on-primary` | `--color-primary` … | `bg-primary` `hover:bg-primary-strong` `bg-primary-subtle` `text-on-primary` | #2563eb · #1d4ed8 · #eff6ff · #ffffff |
| `color/text` · `text-muted` · `surface` · `background` · `border` | `--color-text` … | `text-text` `text-text-muted` `bg-surface` `bg-background` `border-border` | #111827 · #6b7280 · #ffffff · #f3f4f6 · #e5e7eb |
| `space/xs` · `sm` · `md` · `lg` | `--spacing-xs` … `--spacing-lg` | `p-md` `gap-lg` `px-sm` … | 4 · 8 · 16 · 24 (px) |
| `radius/md` · `lg` · `full` | `--radius-md` · `--radius-lg` · `--radius-full` | `rounded-md` `rounded-lg` `rounded-full` | 8 · 16 · 9999 |
| 텍스트 스타일 Heading · Title · Body · Label · Caption | `--text-heading` … (+ `--text-이름--line-height`) | `text-heading` `text-title` … | 32/40 · 20/28 · 14/20 · 14/20 · 12/16 |

> ※ `primary-strong` 과 `Heading` 은 **스타터가 더한 예시**예요. F05·Day 25에서 만든 Figma 변수(15개)·텍스트 스타일(4개)에는 없어요. 팀 시안에 필요하면 Figma에도 같은 이름으로 더해요.

> ⚠️ **보조 글자색(`text-text-muted`)은 흰 바탕(`bg-surface`, 카드·헤더·푸터 안)에서만** 써요. 스타터 값 `#6b7280` 은 흰 바탕에서 대비 4.83으로 괜찮지만, 회색 페이지 배경(`#f3f4f6`) 위에서는 4.39로 기준 4.5에 모자라 Lighthouse 접근성에서 걸려요(R02 3절). 페이지 바탕에 바로 놓는 글자는 `text-text` 로 써요.
- 더 필요하면 **같은 규칙**으로 `@theme static { }` 안에 추가합니다. `color/text` 는 클래스가 `text-text` 로 겹쳐 보이지만 Day 25와 같은 이름이라 그대로 써요.
- ⚠️ **간격 토큰 이름은 너비 클래스와 겹쳐요.** `--spacing-xs`·`sm`·`md`·`lg` 때문에 `max-w-xs/sm/md/lg`, `w-md` 같은 클래스도 **간격 값(4~24px)** 이 돼요(`max-w-md` → 16px). 콘텐츠 폭은 `max-w-xl` 이상이나 `max-w-[28rem]` 처럼 쓰고, 간격 토큰을 더 만들 때도 `xl`, `2xl` 같은 이름은 피하세요.
- Figma 값 읽기: 팀 파일에서 `Shift + D`(Dev Mode) → 레이어 클릭 → **Inspect** 패널에서 값과 변수 이름을 읽어요. 디자인 모드 오른쪽 사이드바에서도 같은 이름이 보여요(Day 25 4절). 숫자만 보이면 "토큰을 안 쓴 값"이니 디자이너에게 확인합니다.
- ⚠️ 토큰은 프로젝트 초반에 정하고 되도록 바꾸지 않아요. 바꾸면 모든 화면이 함께 바뀌니, 바꿔야 하면 디자인 리드가 별도 PR로, 팀에 알린 뒤 바꿉니다.

### 순서 (디자인 리드, 팀원은 옆에서 보기)
1. 이슈를 만듭니다. 예: `[기능] 디자인 토큰 색 바꾸기` → 번호가 `#2` 라고 할게요.
2. 브랜치를 만들고 `app/tokens.css` 의 `@theme static` 안 **값**을 바꿉니다. 리허설에서는 `--color-primary` 와 `--color-primary-strong` 두 줄만 팀이 고른 색으로 바꿔 보세요.

```bash
git switch main
git pull
git switch -c style/design-tokens
```

3. `npm run dev` 로 버튼 색이 바뀌는지 보고, 커밋·푸시합니다.

```bash
git add app/tokens.css
git commit -m "style: 팀 디자인 토큰 반영"
git push -u origin style/design-tokens
```

4. **Compare & pull request** → 본문에 `Closes #2`, 바뀐 화면 캡처를 붙입니다.
5. 팀원 한 명이 리뷰하고 **Approve** → 머지. 팀원 모두 `git switch main` → `git pull` 후 `npm run dev` 화면의 버튼 색이 바뀌었으면 성공!

## F. 클릭하면 바뀌는 목록 (카테고리 거르기)

많은 팀의 기능이 "버튼을 누르면 목록이 걸러진다"예요. **원칙**: 데이터는 **페이지(서버 컴포넌트)** 에서 불러와 props로 넘기고, 클릭으로 바뀌는 부분만 **클라이언트 컴포넌트**가 맡습니다(Day 23).

### Step 1. 클라이언트 컴포넌트 만들기
`components/items/ItemList.tsx` 파일을 새로 만들고 아래를 칩니다.

```tsx
'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import type { Item } from '@/types';

// 버튼에 보일 카테고리 목록. '전체'는 거르지 않는다는 뜻이에요.
const categories = ['전체', '산책', '카페', '행사', '전시'];

// 받는 값의 모양: 항목(Item)이 여러 개 든 배열
type ItemListProps = {
  items: Item[];
};
```

| 코드 | 뜻 |
|---|---|
| `'use client';` | 이 파일은 브라우저에서 동작하는 컴포넌트. **반드시 파일 맨 첫 줄** |
| `import type { Item } from '@/types'` | 팀 공통 타입 `Item`(루트의 `types.ts`)을 **타입만** 가져와요. `Item`은 `id`, `title`, `category`, `summary`, `description`, `image` 칸을 가진 모양이에요 |
| `items: Item[]` | "`Item` 모양이 여러 개 든 배열" (Day 14) |
| `categories` | 데이터의 `category` 값과 **글자까지 똑같이** 적어야 걸러져요 |

### Step 2. 상태와 거르기
같은 파일 맨 아래에 이어서 칩니다.

```tsx
export default function ItemList({ items }: ItemListProps) {
  // 지금 선택된 카테고리 (처음에는 '전체')
  const [selected, setSelected] = useState('전체');

  // 선택에 따라 보여 줄 목록을 그때그때 계산합니다.
  const visibleItems =
    selected === '전체' ? items : items.filter((item) => item.category === selected);
```

| 코드 | 뜻 |
|---|---|
| `useState('전체')` | 선택된 카테고리를 기억하는 상태 (Day 13). 처음 값이 글자라서 TS가 `selected`를 `string`으로 **추론**해요 |
| `items.filter(...)` | 조건에 맞는 것만 남긴 새 배열 (Day 04). 원래 `items` 는 바뀌지 않아요 |

### Step 3. 버튼과 카드 그리기
`visibleItems` 줄 바로 아래에 이어서 칩니다.

```tsx
  return (
    <div>
      <div className="mb-lg flex flex-wrap gap-sm">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            className={
              selected === category
                ? 'rounded-full bg-primary px-md py-sm text-label text-on-primary'
                : 'rounded-full border border-border bg-surface px-md py-sm text-label text-text-muted'
            }
          >
            {category}
          </button>
        ))}
      </div>
```

이어서 같은 `return` 안, 위 `</div>` 바로 아래에 칩니다(함수의 닫는 `}` 까지).

```tsx
      {visibleItems.length === 0 && <p className="text-body text-text">해당하는 항목이 없어요.</p>}

      <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <Card
              href={`/items/${item.id}`}
              image={item.image}
              title={item.title}
              description={item.summary}
              tag={item.category}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Step 4. 페이지에서 쓰기
`app/items/page.tsx` 를 아래처럼 바꿉니다. 원래 있던 `<ul> … </ul>` 부분이 `<ItemList items={items} />` 한 줄로 바뀌어요. (스타터는 `import Card from '@/components/Card';` 도 있었는데, 이 파일에서는 이제 안 쓰니 그 줄도 지워요 — ESLint가 `'Card' is defined but never used` 경고로 알려 줘요.)

```tsx
import type { Metadata } from 'next';
import ItemList from '@/components/items/ItemList';
import { items } from '@/data/items';

export const metadata: Metadata = {
  title: '목록 | 팀 프로젝트',
};

// 데이터는 여기(서버 컴포넌트)에서 불러와 props 로 넘기고,
// 버튼 클릭처럼 상태가 바뀌는 부분만 ItemList(클라이언트 컴포넌트)가 맡습니다.
export default function ItemsPage() {
  return (
    <section>
      <h1 className="mb-lg text-heading font-bold">목록</h1>
      <ItemList items={items} />
    </section>
  );
}
```

🔍 결과 확인: http://localhost:3000/items 에서 버튼 5개가 보이고, **카페** 를 누르면 카페 카드 2장만, **전시** 를 누르면 1장만 남습니다. 누른 버튼만 `primary` 색으로 칠해져요.

🤔 방금 친 줄이 무슨 일을 하는지 한 문장으로: `type ItemListProps = { items: Item[] };` 와 `{ items }: ItemListProps` 두 줄이 하는 일을 한 문장으로 적어 보세요. (힌트: 부모가 `items`를 안 넘기거나 엉뚱한 걸 넘기면?)

🤔 예상해 보기: `categories` 에 `'공연'` 을 추가하고 눌러 보면 어떻게 될까요? 먼저 적어 보고 확인하세요.
<details><summary>정답 보기</summary>

예시 데이터에 `공연` 카테고리가 없어서 카드가 0장 → "해당하는 항목이 없어요." 문구가 보여요. 빈 결과 화면도 시안에 있어야 하는 이유입니다.
</details>

💥 일부러 틀려 보기 ① 타입 오류: `app/items/page.tsx` 의 `<ItemList items={items} />` 를 `<ItemList />` 로 바꾸고 저장 → `npm run build`.

```
app/items/page.tsx(13,8): error TS2741: Property 'items' is missing in type '{}' but required in type 'ItemListProps'.
Failed to type check.
```

"`ItemList` 가 꼭 받아야 하는 `items`(`ItemListProps` 에 적은 것)가 빠졌다"는 뜻이에요. (`TS2741` 은 "필수 props 가 빠짐"이에요.) 스타터의 `Item` 모양과 다르게(예: `items={['a', 'b']}`) 넘겨도 비슷하게 막혀요. 확인했으면 `items={items}` 로 되돌리세요.

💥 일부러 틀려 보기 ② 서버/클라이언트: `ItemList.tsx` 맨 위의 `'use client';` 줄을 지우고 저장해 보세요. 화면(또는 `npm run build`)에 아래 오류가 나와요.

```
Error: You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
```

"`useState` 는 클라이언트 컴포넌트에서만 쓸 수 있으니 `"use client"` 를 붙이세요"라는 뜻이에요. 확인했으면 다시 맨 첫 줄에 `'use client';` 를 넣어 두세요.

🔧 바꿔보기 — 검색창: `const [keyword, setKeyword] = useState('');` 를 만들고, `<input value={keyword} onChange={(event) => setKeyword(event.target.value)} />` 를 버튼 위에 둔 뒤, `visibleItems` 를 한 번 더 `.filter((item) => item.title.includes(keyword))` 로 거르면 됩니다(Day 15 제어 컴포넌트).

### 예시 주소를 팀 주소로 바꾸기 (`/items` → `/places`)
프로젝트에서는 예시 주소를 팀 주제의 주소로 바꿔요. 리허설에서는 `/places` 로 연습합니다.

1. VS Code 탐색기에서 `app/items` 폴더 이름을 `app/places` 로 바꿉니다(안의 `[id]` 폴더는 그대로).
2. 데이터 파일 이름도 바꾸려면 `data/items.ts` → `data/places.ts` 으로 바꾸고, `items` 를 가져오는 파일(`app/items/page.tsx`, `app/items/[id]/page.tsx`)의 `import { items } from '@/data/items';` 를 함께 바꿉니다(리허설에서는 그대로 둬도 돼요). 데이터 한 항목의 모양 `Item`(`types.ts`)은 팀 주제에 맞게 이름·칸을 바꿔도 돼요(예: `Place`). 바꾸면 TS가 빨간 줄로 **고칠 곳을 모두** 알려 줘요.
3. 링크 주소를 찾아 바꿉니다: **Edit → Find in Files**(`Ctrl + Shift + F`)에서 `/items` 검색.
   - 목록의 `` href={`/items/${item.id}`} ``(F절을 했다면 `components/items/ItemList.tsx` 안), 상세 페이지의 "목록으로" `href="/items"`
   - 홈(`app/page.tsx`)과 헤더(`components/Header.tsx`)의 링크도 **같은 PR에서** 고칩니다. 주소 변경과 링크 수정이 따로 머지되면 그사이 링크가 깨지기 때문이에요. 공통 파일이므로 주인에게 먼저 말하고, PR 설명에 "헤더·홈 링크 수정 — 주인 ○○ 동의"를 적고 주인을 리뷰어로 지정합니다.
4. 데이터 필드 이름이 다르면(`title` → `name` 등) `item.title` 같은 곳도 함께 바꿉니다. 컴포넌트 이름도 팀 주제에 맞게 바꿀 수 있어요(`ItemList` → `PlaceList`, 파일·`import` 경로·함수 이름·`ItemListProps` 모두).

## G. 충돌 풀기

### 언제 나나요?
PR을 올리기 전 내 브랜치에서 `git merge main` 을 했는데(D절 ④), 그사이 다른 사람이 **같은 파일의 같은 줄**을 고쳐 머지했을 때.

```
Auto-merging components/Header.tsx
CONFLICT (content): Merge conflict in components/Header.tsx
Automatic merge failed; fix conflicts and then commit the result.
```

- `CONFLICT ... in components/Header.tsx` → 충돌이 난 파일 이름
- `fix conflicts and then commit the result` → "충돌을 고친 다음 커밋하세요"

### 리허설: 일부러 충돌 내기 (2일차 카드 첫날 4교시)
1. 디자인 리드와 팀장이 **각자 최신 `main` 에서** 브랜치를 만듭니다(`feature/nav-about`, `feature/nav-label`).
2. 둘 다 `components/Header.tsx` 의 `navItems` 에서 `{ href: '/items', label: '목록' },` 줄을 다르게 고칩니다. 예: 한 명은 `label: '장소'`, 다른 한 명은 `label: '둘러보기'` 로 바꾸고 아래에 `{ href: '/about', label: '소개' },` 추가.
3. 먼저 끝낸 사람이 PR → 리뷰 → 머지합니다.
4. 두 번째 사람이 D절 ④대로 `git merge main` → 충돌이 납니다. 아래 순서로 풀어요.

### 순서
1. **당황하지 말고** VS Code 왼쪽 **Source Control**(소스 제어) 아이콘을 누릅니다. **Merge Changes** 아래에 충돌 파일이 보여요.
2. 파일을 열면 이런 부분이 있어요.

```
<<<<<<< HEAD
  { href: '/items', label: '둘러보기' },
=======
  { href: '/items', label: '장소' },
  { href: '/about', label: '소개' },
>>>>>>> main
```

| 부분 | 뜻 |
|---|---|
| `<<<<<<< HEAD` 부터 `=======` 까지 | 내 브랜치의 내용 (Current Change) |
| `=======` 부터 `>>>>>>>` 까지 | `main` 에서 들어온 내용 (Incoming Change) |

3. 위에 뜨는 버튼 중 하나를 누르거나, 직접 고칩니다.
   - **Accept Current Change** — 내 것만 남기기 (⚠️ 팀원의 변경이 사라질 수 있어요. 가장 흔한 사고)
   - **Accept Incoming Change** — `main` 것만 남기기
   - **Accept Both Changes** — 둘 다 남기기 (그다음 중복을 직접 정리)
   - 어느 쪽이 맞는지 모르겠으면 **그 줄을 고친 팀원에게 물어봅니다.** 혼자 남의 코드를 지우지 않아요.
4. `<<<<<<<`, `=======`, `>>>>>>>` 표시가 **하나도 남지 않았는지** 확인하고 저장합니다(`Ctrl + Shift + F` 로 `<<<<<<<` 검색).
5. `npm run dev` 로 화면이 정상인지 확인한 뒤 커밋·푸시합니다.

```bash
git add components/Header.tsx
git commit -m "fix: main 반영하며 헤더 메뉴 충돌 해결"
git push
```

6. PR에 "헤더 메뉴 이름이 충돌해서 ○○와 상의해 '장소'로 정함" 처럼 한 줄 댓글을 남깁니다.

> 💡 충돌을 줄이는 법: **공통 파일 주인 규칙**([역할 분담표](../../08-team-project/templates/roles.md) 3절) 지키기, PR을 작게 자주 머지하기, 작업 시작 전 최신 `main` 에서 브랜치 만들기, PR 직전 `git merge main`.

## H. Vercel 배포와 팀원 커밋 배포 시험

Day 24에서 개인 사이트를 배포한 방법과 같아요. 팀 저장소의 **주인(깃 관리자)** 계정으로 합니다. 개인 계정 저장소를 Vercel에 가져오려면(Import) 저장소 주인이어야 하기 때문이에요.

### H-1. 배포 전 확인
```bash
git switch main
git pull
npm install
npm run build
npm run lint
```
둘 다 오류 없이 끝나야 해요. 내 컴퓨터에서 `build` 가 실패하면 Vercel에서도 실패합니다.

### H-2. 프로젝트 가져오기 (Import)
1. Vercel에 GitHub 계정으로 로그인합니다.
2. 대시보드 오른쪽 위의 **New Project** 버튼(화면에 따라 **Add New… → Project**)을 누릅니다.
3. 저장소 목록에서 팀 저장소 옆의 **Import** 를 누릅니다. 목록에 없으면 목록 아래 **Adjust GitHub App Permissions** 를 눌러 Vercel이 이 저장소를 볼 수 있게 허락합니다.
4. **Framework Preset** 이 `Next.js` 로 잡혀 있는지 확인합니다. 나머지(빌드 명령 등)는 그대로 둡니다.
5. **Deploy** 를 누르고 1~3분 기다립니다.
6. 완료 화면의 주소(`https://프로젝트이름.vercel.app` 형태)를 눌러 사이트가 열리는지 확인합니다.
7. 저장소 첫 화면 오른쪽 **About** 옆 톱니바퀴 → **Website** 칸에 배포 주소를 넣고, `README.md` 의 배포 주소 칸도 채웁니다(문서 PR).

이제부터 `main` 에 PR이 머지될 때마다 Vercel이 **자동으로 다시 배포**하고(Production), PR에는 **미리보기(Preview) 주소**를 댓글로 달아 줄 수 있어요. 단, 아래 시험 결과에 따라 달라질 수 있어요.

### H-3. 팀원 커밋 배포 시험 (꼭 하기)
Vercel 무료(Hobby) 배포 규칙은 공식 설명이 두 곳에서 달라요.
- Vercel 문서([vercel.com/docs/git](https://vercel.com/docs/git) "Deploying private Git repositories" 절): 커밋 작성자 제한은 조직 저장소에 적용되고 **개인 계정 저장소의 협업자에게는 적용되지 않는다**고 적혀 있어요.
- Vercel 도움말([KB: Why aren't commits triggering deployments](https://vercel.com/kb/guide/why-aren-t-commits-triggering-deployments-on-vercel)): **Hobby에서는 계정 주인만 배포를 일으킬 수 있다**고 적혀 있어요.

그래서 우리 팀에서 실제로 어떻게 되는지 **시험**합니다.
1. **깃 관리자가 아닌 팀원** 한 명이 작은 PR(예: README에 Notion 링크 추가)을 올립니다. PR에 Vercel Bot이 **Preview 주소** 댓글을 다는지, 배포가 막혔다는 댓글을 다는지 봅니다.
2. 그 PR을 **팀원이** 머지하고, Vercel **Deployments** 에서 `main` 의 Production 배포가 만들어지는지 봅니다.
3. 결과에 따라 정하고, **회의록과 README 메모**에 적어 강사에게 알립니다.

| 결과 | 앞으로 (프로젝트 1·2에서도 같은 규칙) |
|---|---|
| 팀원 커밋·머지로도 배포됨 | PR을 올린 사람이 머지. Preview 주소로 리뷰해도 됨 |
| 막힘 (Vercel Bot이 막혔다는 댓글) | **`main` 의 Merge pull request 버튼은 깃 관리자(Vercel 계정 주인)가 누릅니다.** Preview도 막힐 수 있으니 리뷰는 **로컬 실행**(`git fetch origin` → `git switch 브랜치` → `npm run dev`)으로. 그래도 `main` 배포가 안 되면 보조로 깃 관리자가 Vercel 프로젝트의 **Deployments → Create Deployment** 에 `main` 을 넣어 직접 배포 |

4. 프로젝트 1·2는 새 저장소라 Vercel 연결을 다시 하지만, 시험 결과(머지 담당)는 그대로 이어 써요. 새 저장소에서도 첫 팀원 머지 뒤 배포가 되는지 한 번 확인합니다.

### H-4. 배포 뒤
- 배포 주소로 홈 → 목록(거르기) → 상세 → 소개 → 없는 주소(`/items/999` → 404)를 한 번씩 열어 봅니다.
- 발표 전 마지막 머지 뒤에는 배포 주소에 최신 내용이 보이는지 꼭 확인해요.

## I. 자주 생기는 문제와 해결

| 증상 | 원인 | 해결 |
|---|---|---|
| `.github` 폴더가 저장소에 없음 | 숨김 폴더가 복사되지 않음 | `starter/.github` 를 프로젝트 폴더에 복사 → 커밋 → PR |
| New issue를 눌러도 양식 선택 화면이 안 나옴 | 양식이 `main` 에 없음, 또는 폴더 위치가 다름 | `.github/ISSUE_TEMPLATE/feature.yml` 위치와 `main` 푸시 여부 확인 |
| `remote: Permission to ... denied` / `403` | 초대를 아직 수락하지 않음 | 메일 또는 GitHub 알림에서 초대 수락 |
| `error: remote origin already exists.` | `git remote add` 를 두 번 실행 | `git remote -v` 로 확인. 틀렸으면 `git remote set-url origin 올바른주소` |
| `'next' is not recognized` / `next: command not found` | `npm install` 을 안 함 | 프로젝트 폴더에서 `npm install` 후 다시 |
| 팀원이 보드 카드를 못 옮김 | 보드 접근 권한이 없음 | 보드 **Settings → Manage access** 에서 Write로 초대 |
| `npm install` 끝에 `found N vulnerabilities` | 패키지의 알려진 취약점 안내 | 수업 프로젝트에서는 무시. `npm audit fix --force` 는 실행하지 않기 |
| PR에서 `package-lock.json` 충돌 | 두 사람이 각자 패키지를 설치함 | 손으로 고치지 말고 `git checkout main -- package-lock.json` → `npm install` → 커밋 |
| `main` 에 push 했더니 `rejected` 와 보호된 브랜치라는 안내 | 보호 규칙 (정상 동작!) | 브랜치를 만들어 PR로 |
| `git switch -c` 를 깜빡하고 `main` 에서 작업함 | 브랜치를 안 만듦 | 커밋 **전**이면 그냥 `git switch -c feature/할일-설명` — 고친 내용이 새 브랜치로 따라옵니다 |
| `main` 에서 **커밋까지** 해 버림 (`Your branch is ahead of 'origin/main'`) | 브랜치 없이 커밋함 | **깃 관리자와 함께**: ① `git switch -c feature/할일-설명` ② `git switch main` ③ `git reset --hard origin/main` ④ `git switch feature/할일-설명` 으로 돌아가 이어서 작업. ③은 커밋 안 한 변경을 지우니 먼저 `git status` 가 깨끗한지 확인 |
| `git merge main` 후 VS Code에 `MERGE_MSG` 탭이 열리고 터미널이 멈춘 것 같음 | 합치기 커밋 메시지 확인 화면 (Day 09 편집기 설정 `code --wait`) | 수정 없이 탭을 닫으면 진행돼요 |
| `fatal: Need to specify how to reconcile divergent branches.` | Day 09의 `pull.rebase false` 설정이 빠진 컴퓨터 | `git config --global pull.rebase false` 를 한 번 실행하고 다시 `git pull` |
| `Module not found: Can't resolve '@/components/Footer'` | 아직 머지 안 된 컴포넌트를 불러옴, 또는 최신 `main` 을 안 받음 | 공통 PR 머지 확인 → 내 브랜치에서 `git merge main` |
| `/places` 로 들어가면 404 | 폴더 이름과 주소가 다름 | `app/places/page.tsx` 위치 확인. 파일 이름은 반드시 `page.tsx` |
| 화면에 `<<<<<<< HEAD` 글자가 보이거나 빌드 오류 | 충돌 표시를 지우지 않고 저장 | `<<<<<<<` 검색해 남은 표시 정리 |
| `error: You have not concluded your merge (MERGE_HEAD exists).` | 충돌을 푼 뒤 커밋을 안 함 | `git add 파일` → `git commit` |
| 충돌을 풀다가 엉망이 됨 | — | `git merge --abort` 로 합치기 전으로. 그 뒤 팀원과 함께 다시 `git merge main` |
| 버튼을 눌러도 카드가 안 걸러짐 | `categories` 이름과 데이터 `category` 값이 다름 | 데이터 파일과 글자를 맞추기 |
| PR에 내 파일 말고 다른 파일이 잔뜩 보임 | `main` 이 아니라 다른 사람 브랜치에서 브랜치를 만듦 | PR의 **base** 가 `main` 인지 확인. 꼬였으면 강사·깃 관리자와 함께 정리 |
| Approve 버튼이 안 보임 | 내 PR은 내가 Approve 할 수 없음 | 팀원에게 리뷰 요청 |
| Vercel 저장소 목록에 팀 저장소가 없음 | Vercel GitHub 앱 권한 없음, 또는 저장소 주인이 아닌 사람이 가져오려 함 | 저장소 주인이 **Adjust GitHub App Permissions** 에서 저장소 추가 |
| 로컬에서는 되는데 Vercel에서만 `Module not found` | 파일 이름 대소문자 차이 (`Card.tsx` 를 `'@/components/card'` 로). Windows는 대소문자를 무시하지만 Vercel 서버는 구분함 | 파일 이름과 `import` 경로의 대소문자를 똑같이 |
| 머지했는데 배포 주소가 옛날 화면 | 배포가 진행 중, 또는 Hobby 제한으로 막힘 | Vercel **Deployments** 확인. 막혔으면 H-3 표대로 |
| Vercel 배포 로그에 `Failed to type check.` 와 `error TS…` | 타입 오류가 있는 PR을 `npm run build` 없이 머지함 | 로그의 `파일(줄,칸)` 로 가서 고치기. PR 올리기 전 `npm run build` 를 습관으로 |
| `main` 이 빌드 실패 | 빌드 확인 없이 머지된 PR | 마지막으로 머지된 PR 작성자가 바로 `fix/` 브랜치로 고쳐 PR. 어렵다면 그 PR 화면 아래 **Revert** 버튼으로 되돌리는 PR을 만들어 머지 |
| Notion 공유에서 팀원이 페이지를 못 엶 | 초대 메일을 안 열었거나 다른 이메일로 가입 | 초대한 이메일 주소와 팀원이 로그인한 주소가 같은지 확인 |
| Notion에 GitHub 링크를 붙였는데 미리보기 대신 글자만 나옴 | 붙여 넣기 방식을 고르지 않음, 또는 GitHub 연결 안 함 | 다시 붙여 넣고 **Paste as: Preview** 선택, 연결 창에서 GitHub 로그인 |

## 오늘 작업 커밋하기
기능은 모두 PR로 머지했지요. 이틀의 마지막에는 미니 회고 결과를 문서 PR로 남겨요(회의록은 Notion에 있으니 저장소에는 Try 2개만).

```bash
git switch main
git pull
git switch -c docs/rehearsal-retro
# docs/retrospective.md 를 만들고 Try 2개와 Vercel 시험 결과를 적은 뒤
git add docs
git commit -m "docs: 팀 리허설 회고와 Vercel 시험 결과"
git push -u origin docs/rehearsal-retro
```
PR → Approve → 머지. 머지 뒤 배포 주소를 한 번 더 열어 보세요.

## 다음 시간 예고
내일(R07)은 **프로젝트 준비**예요. 프로젝트 1·2가 어떻게 진행되고 무엇으로 평가받는지 듣고, 팀을 확정하고, Notion 팀 공간을 프로젝트용으로 정리하고, 발표 구성법과 **저작권 규칙**을 익힙니다. 프로젝트 1에서 다시 디자인해 보고 싶은 서비스(커머스, 기업 브랜드 사이트, 앱)를 한 사람당 2개씩 생각해 오세요.
