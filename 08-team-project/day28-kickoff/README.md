# Day 28. 킥오프 — 주제, 기능 목록, 역할, 이슈

> 오늘은 코드를 거의 쓰지 않아요. Figma 작업 전에 **브리프(brief)** 를 정리하듯, 무엇을 누가 언제 만들지 팀 전체가 같은 그림을 갖는 날입니다.
> 오늘 정한 것이 남은 7일의 지도가 됩니다.

## 오늘의 목표
- [ ] 팀 주제를 정하고 기획서(한 페이지)를 완성할 수 있다.
- [ ] 기능을 "사용자가 ~할 수 있다"로 쪼개고 우선순위(필수/중요/선택)를 매길 수 있다.
- [ ] 팀 저장소를 만들고, 기능 하나하나를 GitHub 이슈로 등록해 Projects 보드에 올릴 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 킥오프 (Kick-off) | 프로젝트를 시작하는 첫 회의 |
| 기능 명세 (Spec) | 만들 기능의 목록과 설명. "무엇이 되면 끝인지" 적은 문서 |
| 우선순위 (MoSCoW) | Must(필수) · Should(중요) · Could(선택) · Won't(이번엔 안 함)의 앞 글자 |
| 이슈 (Issue) | GitHub에 올리는 "할 일 카드" 한 장. 번호(#12)가 붙는다 |
| Projects 보드 | 이슈 카드를 Todo → In Progress → Done 칸으로 옮기며 진행을 보는 판 (Day 27) |
| Collaborator (콜라보레이터) | 내 저장소에 쓰기 권한을 받은 팀원 |
| 범위 (Scope) | 이번 프로젝트에서 **만드는 것과 안 만드는 것**의 경계 |

## 시간표
| 시간 | 할 일 | 산출물 |
|---|---|---|
| 09:00–09:30 | 오리엔테이션: 8일 일정, [평가표](../templates/rubric.md) 공개, 팀 발표 | — |
| 09:30–10:30 | 1. 주제 정하기 | 주제 1개 |
| 10:30–12:00 | 2. 기획서 쓰기 | `project-plan.md` |
| 13:00–14:30 | 3. 기능 명세와 우선순위 | `feature-spec.md` |
| 14:30–15:00 | 4. 역할 나누기 | `roles.md` |
| 15:00–16:30 | 5. 저장소·보드 만들기, 6. 이슈 등록 | 저장소, 이슈, 보드 |
| 16:30–17:00 | 강사 체크포인트 | — |
| 17:00–18:00 | 전원 클론·실행 확인, 내일 준비(Figma 파일 만들기) | — |

## 팀이 할 일 체크리스트
- [ ] 평가표를 읽고 궁금한 점을 강사에게 물었다
- [ ] 주제를 정했다
- [ ] 기획서 1·3·4·5·6번(12:00까지), 2·7·8번(16:30까지)을 채웠다
- [ ] 기능 명세를 쓰고, 스스로 점검 5개를 모두 체크했다
- [ ] 역할 분담표(역할, 페이지 담당, 공통 파일 주인, 팀 약속)를 채웠다
- [ ] 깃 관리자가 스타터로 저장소를 만들고 팀원을 초대했다
- [ ] 팀원 모두 초대를 수락하고, 클론 → `npm install` → `npm run dev` 로 화면을 봤다
- [ ] Projects 보드를 만들고 저장소에 연결했다
- [ ] 기능 명세의 모든 줄을 이슈로 등록하고, 담당자(Assignees)를 지정했다
- [ ] 문서 3개(기획서·명세·역할표)를 저장소 `docs/` 에 올렸다

---

## 1. 주제 정하기 (60분)

1. (15분) 각자 아이디어 2개씩을 포스트잇(또는 FigJam)에 적습니다. 막히면 [주제 예시 5개](../topic-examples.md)를 봅니다.
2. (15분) 한 사람씩 30초로 소개합니다.
3. (15분) 아래 표로 점수를 매깁니다(각 1~3점).

| 아이디어 | 페이지 3~5개로 끝나나? | 목록 → 상세가 있나? | JSON 데이터로 충분한가? | 디자인하고 싶은가? | 합계 |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

4. (15분) 합계가 높은 2개 중 투표로 하나를 고릅니다.

> ⚠️ 로그인, 결제, 서버 저장, 지도 API가 필요한 주제는 고르지 않아요. 화면만 디자인하고 실제 동작은 빼는 것은 괜찮습니다.

## 2. 기획서 쓰기 (90분)

[`templates/project-plan.md`](../templates/project-plan.md) 를 엽니다. **12:00까지 1·3·4·5·6번**(소개, 사용자, 페이지, 데이터, 하지 않는 것)을, **16:30까지 2·7·8번**(팀, 일정, 링크 — 저장소·보드를 만든 뒤 채울 수 있음)을 채웁니다.
아직 저장소가 없으니 **문서·발표 담당의 노트북**에서 화면을 같이 보며 작성하고, 저녁에 그 사람이 문서 PR을 올립니다(아래 "오늘 작업 커밋하기").

특히 신경 쓸 곳
- **4. 페이지 구성** — 주소(`/places`, `/places/[id]`)까지 정해 두면 오후의 이슈 쓰기가 쉬워져요.
- **5. 데이터** — 항목 하나의 모양을 **지금** 정합니다. 나중에 필드 이름을 바꾸면 모든 페이지를 고쳐야 해요.
- **6. 하지 않는 것** — 범위를 줄이는 것도 기획입니다.

## 3. 기능 명세와 우선순위 (90분)

[`templates/feature-spec.md`](../templates/feature-spec.md) 를 엽니다.

1. 페이지마다 "사용자가 ~할 수 있다" 문장을 생각나는 대로 모두 적습니다.
2. 한 줄이 너무 크면 나눕니다. 기준: **한 사람이 하루~이틀 안에** 끝낼 수 있는가?
   - ❌ "목록 페이지를 만든다"
   - ✅ "카드가 격자로 보인다" / "카테고리 버튼으로 거른다" / "이름으로 검색한다"
3. 줄마다 우선순위를 매깁니다. **필수만 다 해도 발표할 수 있어야** 합니다.
4. 담당과 예상 일수를 적고, 아래 "스스로 점검"을 확인합니다. 한 사람의 예상 일수 합은 **3일 이하(필수만 2일 이하)** 로 맞춥니다.

> 💡 공통으로 먼저 필요한 기능(헤더, 레이아웃, 공통 카드·버튼, 디자인 토큰)은 **F1, F2…** 처럼 앞 번호로 두세요. Day 30 오전에 가장 먼저 머지되어야 다른 사람이 그 위에서 일할 수 있어요.

## 4. 역할 나누기 (30분)

[`templates/roles.md`](../templates/roles.md) 를 채웁니다.
- 역할(팀장, 디자인 리드, 깃 관리자, 공통 컴포넌트 주인, 문서·발표)은 **추가로 챙기는 일**이에요. 모두 페이지 하나 이상을 맡아 코드를 씁니다.
- **공통 파일 주인** 표가 중요합니다. `tokens.css`·`globals.css`, `layout.js`, `components/` 는 주인만 고쳐요. 여러 명이 같은 파일을 고치면 충돌이 나기 때문이에요.

## 5. 저장소와 보드 만들기 (깃 관리자 중심, 팀원은 옆에서 같이 봄)

### 5-1. 스타터로 저장소 만들기 — 깃 관리자

> 💡 `npm run dev` 를 처음 켜면 `AGENTS.md` 파일이 생겨요(Day 21). 스타터의 `.gitignore` 에 이미 넣어 두어서 **Git에는 올라가지 않아요.** 팀원마다 생겨도 충돌하지 않으니 신경 쓰지 않아도 돼요.

1. 강의 자료의 `08-team-project/starter` 폴더를 **통째로 복사**해 바탕화면(또는 수업 폴더)에 붙여 넣고, 폴더 이름을 프로젝트 이름으로 바꿉니다. 예: `cafe-guide` (영어 소문자, 하이픈)
   > ⚠️ 붙여 넣는 곳이 **이미 Git 저장소 안**(예: Day 09에 `git init` 한 `js-practice` 안)이면 안 돼요. 오늘 만들 프로젝트가 자기만의 저장소를 갖도록, 바탕화면이나 `react-basic`처럼 Git 저장소가 아닌 폴더에서 시작하세요.
2. VS Code **File → Open Folder…** 로 그 폴더를 엽니다. 왼쪽 탐색기에 `.github` 폴더가 보이는지 확인하세요. (안 보이면 복사할 때 빠진 것이니 `starter/.github` 를 따로 복사)
3. VS Code 터미널(**Terminal → New Terminal**)에서 먼저 `npm install` 을 한 번 실행합니다. 패키지 버전을 기록한 **`package-lock.json`** 이 만들어지고, 이 파일을 첫 커밋에 함께 넣어 팀원 모두가 같은 버전을 쓰게 해요. (`node_modules/` 는 `.gitignore` 에 있어서 올라가지 않아요.)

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
| `git branch -M main` | 기본 브랜치 이름을 `main` 으로 맞춘다. Day 09 설정(`init.defaultBranch main`)이 되어 있으면 이미 `main` 이라 아무 일도 안 일어난다 |

4. GitHub에서 **+ → New repository** 로 새 저장소를 만듭니다. (Day 27 Step 7과 같아요)
   - Repository name: 폴더 이름과 같게 (예: `cafe-guide`)
   - **Public** 선택 (이유: 무료 계정은 Public 저장소에서만 `main` 보호 규칙을 쓸 수 있어요(Day 27). Vercel 무료 배포, 이슈 양식의 필수 입력도 공개 저장소 기준으로 안내합니다)
   - README, .gitignore, license 는 **추가하지 않음** (이미 스타터에 있어요)
5. 만든 저장소 화면에 나온 주소로 연결하고 푸시합니다 (Day 10).

```bash
git remote add origin https://github.com/깃관리자아이디/cafe-guide.git
git push -u origin main
```

6. 팀원 초대: 저장소 **Settings** → 왼쪽 **Access** 묶음의 **Collaborators** → **Add people** → 팀원 아이디 검색 → **Add 아이디 to cafe-guide**. 팀원 수만큼 반복합니다.
7. `main` 보호 규칙 켜기 (Day 27 Step 8과 똑같이): **Settings** → **Branches** → **Add classic branch protection rule** → Branch name pattern `main` → **Require a pull request before merging** 체크 → **Require approvals** 체크, 승인 수 `1` → 아래쪽 **Do not allow bypassing the above settings** 체크 → **Create**.
   - **Do not allow bypassing the above settings** 를 체크해야 저장소 주인(깃 관리자)도 규칙을 건너뛸 수 없어요. 이제부터는 깃 관리자도 `main` 에 직접 푸시할 수 없어요. 오늘 문서도 PR로 올립니다(아래 "오늘 작업 커밋하기").

### 5-2. 초대 수락하고 내려받기 — 팀원 전원

1. 메일(또는 GitHub 알림)로 온 초대를 **수락**합니다. 수락해야 푸시할 수 있어요.
2. 저장소 페이지의 **Code** 버튼에서 주소를 복사해 클론하고 실행합니다.

```bash
git clone https://github.com/깃관리자아이디/cafe-guide.git
cd cafe-guide
npm install
npm run dev
```

   - 팀원은 `npm install` 만 쓰면 됩니다. 저장소의 `package-lock.json` 에 적힌 버전 그대로 설치돼요.
   - 설치 끝에 `vulnerabilities`(취약점) 경고가 나와도 **무시**하세요. 특히 `npm audit fix --force` 는 **실행하지 마세요** — 패키지 버전을 크게 바꿔 프로젝트가 깨질 수 있어요.
3. 브라우저에서 http://localhost:3000 을 열어 "팀 프로젝트 스타터" 화면과 **목록 보기** 버튼 → 카드 목록이 보이면 성공입니다.

### 5-3. Projects 보드 만들기 — 깃 관리자

1. 오른쪽 위 프로필 사진 → **Your profile** → **Projects** 탭 → **New project**
2. **Board** 를 고르고, 프로젝트 이름을 적고 **Create project**
3. 저장소로 돌아와 **Projects** 탭 → **Link a project** → 방금 만든 보드를 고릅니다.
4. 보드 오른쪽 위 **…(More options) → Settings → Manage access** 에서 팀원을 **Write** 권한으로 초대합니다. (안 하면 팀원이 카드를 옮길 수 없어요)
5. 새 이슈가 보드에 자동으로 올라가게: 보드 오른쪽 위 **…(More options) → Workflows** → 왼쪽 **Auto-add to project** → **Edit** → Filters에서 팀 저장소를 고르고 `is:issue,pr` 를 입력 → **Save and turn on workflow**. (무료 계정에서 만들 수 있는 Auto-add 규칙 수는 제한이 있을 수 있어요. 안 되면 Day 27처럼 이슈 주소를 보드에 붙여 넣기).

> 💡 새 보드는 "이슈가 닫히거나 PR이 머지되면 Done 으로 옮기기" 자동화가 기본으로 켜져 있어요.

## 6. 이슈 등록하기 (팀원 모두 나눠서)

1. 저장소 **Issues** 탭 → **New issue** → **기능 만들기** 를 고릅니다. (스타터의 `.github/ISSUE_TEMPLATE/feature.yml` 이 만든 양식이에요)
2. 기능 명세의 한 줄을 이슈 하나로 옮깁니다. 제목 예: `[기능] 카페 카드가 격자로 보인다`
   - **Figma 시안 링크** 칸은 아직 시안이 없으니 **비워 둡니다.** 내일(Day 29) 시안을 만든 뒤 이슈를 고쳐 채워요.
3. 오른쪽 **Assignees** 에 담당자, **Projects** 에 팀 보드를 지정하고 **Submit new issue** 를 누릅니다. (버튼 문구는 화면에 따라 조금 다를 수 있어요. 보드에 안 올라갔으면 Day 27처럼 보드 맨 아래 **+** 입력줄에 이슈 주소를 붙여 넣어도 돼요.)
4. 만들어진 이슈 번호(`#4`)를 기능 명세의 "이슈" 칸에 적습니다.

> ✍️ 각자 **자기가 맡은 기능의 이슈는 자기가** 등록해 보세요. 오늘 손에 익혀 두면 Day 34에 버그 이슈를 쓸 때 편합니다.

---

## 산출물
- 저장소 `docs/project-plan.md`, `docs/feature-spec.md`, `docs/roles.md`, `docs/standup-log.md`(내일부터 쓸 빈 양식)
- GitHub 이슈 (기능 명세 줄 수만큼), 담당자 지정
- Projects 보드 (저장소에 연결, 팀원 Write 권한)
- 팀원 전원의 로컬 실행 확인

## 강사 체크포인트
- **12:00** 주제가 "좋은 주제의 조건"(페이지 3~5개, 목록→상세, JSON)에 맞는가? 기획서 1·3·4·5·6번이 있는가? (특히 4·5번: 페이지, 데이터 모양)
- **16:30**
  - 필수 기능만으로 발표가 되는가? 1인당 예상 일수 합이 3일 이하(필수만 2일 이하)인가? 기획서 2·7·8번까지 채워졌는가?
  - 저장소가 Public이고 `main` 보호 규칙(PR 필수, 승인 1명, bypass 금지)이 켜져 있는가? 팀원 전원이 Collaborator로 수락했는가? (**Settings → Collaborators** 목록에 "Pending"이 없는가)
  - 이슈 수 = 기능 명세 줄 수, 모두 담당자 있음, 보드에 올라감
  - 팀원 전원이 `npm run dev` 로 스타터 화면을 봤는가?

## 자주 생기는 문제와 해결
| 증상 | 원인 | 해결 |
|---|---|---|
| 주제 회의가 1시간을 넘김 | 기준 없이 이야기만 함 | 1번의 점수표로 바로 매기고 투표 |
| 기능 명세가 20줄을 넘음 | 다 넣고 싶어서 | 필수는 절반 이하로. 나머지는 선택(Could)으로 내리기 |
| `.github` 폴더가 저장소에 없음 | 숨김 폴더가 복사되지 않음 | `starter/.github` 폴더를 프로젝트 폴더에 복사 → `git add .` → 커밋 → 푸시 |
| New issue를 눌러도 양식 선택 화면이 안 나옴 | 양식이 `main` 에 없음, 또는 폴더 위치가 다름 | `.github/ISSUE_TEMPLATE/feature.yml` 위치 확인, `main` 에 푸시했는지 확인 |
| `remote: Permission to ... denied` / `403` | 초대를 아직 수락하지 않음 | 메일 또는 GitHub 알림에서 초대 수락 |
| `error: remote origin already exists.` | `git remote add` 를 두 번 실행 | `git remote -v` 로 주소 확인. 틀렸으면 `git remote set-url origin 올바른주소` |
| `npm run dev` 에서 `'next' is not recognized` / `next: command not found` | `npm install` 을 안 함 | 프로젝트 폴더에서 `npm install` 후 다시 |
| 팀원이 보드 카드를 못 옮김 | 보드 접근 권한이 없음 | 보드 **Settings → Manage access** 에서 Write로 초대 |
| `npm install` 끝에 `found N vulnerabilities` | 패키지의 알려진 취약점 안내 | 수업 프로젝트에서는 무시. `npm audit fix --force` 는 실행하지 않기 |
| PR에서 `package-lock.json` 충돌 | 두 사람이 각자 패키지를 설치함 | 충돌을 손으로 고치지 말고, `main` 쪽 파일을 받은 뒤(`git checkout main -- package-lock.json`) `npm install` 을 다시 실행해 커밋 |
| `main` 에 push 했더니 `rejected` 와 보호된 브랜치라는 안내 | 7번 보호 규칙 (정상 동작!) | 브랜치를 만들어 PR로 |
| 이슈에 라벨이 안 붙음 | 저장소에 `enhancement` 라벨이 없음 | **Issues → Labels → New label** 로 `enhancement` 만들기 |

## 오늘 작업 커밋하기
**문서·발표 담당**이 문서를 저장소에 올립니다(작성한 노트북에서). `main` 이 보호되어 있으니 **문서도 브랜치 → PR** 로 올려요. 프로젝트의 첫 PR이니 팀원 모두 화면을 함께 보세요.

```bash
git switch main
git pull
git switch -c docs/project-plan
# 프로젝트 폴더 안에 docs 폴더를 만들고, 작성한 문서 3개와
# 강의 자료 templates/standup-log.md(빈 양식, 내일부터 씀)를 복사해 넣은 뒤
git add docs
git commit -m "docs: 기획서, 기능 명세, 역할 분담표, 스탠드업 양식 추가"
git push -u origin docs/project-plan
```
GitHub에서 **Compare & pull request** → PR을 만들고 팀원 한 명을 **Reviewers** 로 지정 → **Approve** 를 받으면 **Merge pull request** → **Confirm merge**.
팀원은 `git switch main` → `git pull` 로 받아 `docs/` 문서가 보이는지 확인하세요.

## 다음 시간 예고
내일은 **Figma** 로 돌아갑니다. 오늘 정한 페이지를 시안으로 그리고, 색·글자·모서리 값을 **디자인 토큰**으로 정해 `app/tokens.css` 에 옮기고, 여러 페이지에서 같이 쓸 **공통 컴포넌트**를 정의합니다. 오늘 저녁에 디자인 리드가 **Education 플랜 팀 안에** 팀 Figma 파일을 만들고, 팀원 모두가 그 팀에 **편집 권한**으로 들어와 있는지 확인해 두세요(Day 29 "Figma 값 읽기").
