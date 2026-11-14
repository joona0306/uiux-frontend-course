# Day 30. 개발 1일차 — 공통 먼저, 그리고 첫 PR 한 바퀴

> 집을 지을 때 기둥과 벽(공통 레이아웃·컴포넌트)을 먼저 세워야 방(페이지)을 꾸밀 수 있죠.
> 오늘 오전은 **공통을 먼저 머지**하고, 오후에는 모두가 **이슈 → 브랜치 → PR → 리뷰 → 머지** 한 바퀴를 직접 돌아요.

## 오늘의 목표
- [ ] 이슈 하나를 골라 브랜치 → 커밋 → 푸시 → PR → 리뷰 → 머지까지 혼자 진행할 수 있다.
- [ ] 다른 팀원의 PR을 체크리스트로 리뷰하고, 근거가 있는 댓글을 남길 수 있다.
- [ ] 공통 컴포넌트와 데이터 파일을 내 페이지에서 불러와 쓸 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 스프린트 (Sprint) | 짧게 정해 둔 개발 기간. 이 단원에서는 Day 30–33 |
| 스탠드업 (Stand-up) | 매일 아침 10분, 어제·오늘·막힌 것만 말하는 회의 |
| 머지 (Merge) | PR의 변경을 `main` 에 합치는 것 |
| Approve (어프루브) | 리뷰어가 "머지해도 좋아요"라고 승인하는 것 |
| 리뷰 요청 (Reviewers) | PR 오른쪽의 **Reviewers** 에서 리뷰해 줄 팀원을 지정하는 것 |
| 의존 (Dependency) | 내 일을 하려면 다른 사람 일이 먼저 끝나야 하는 관계 (예: 내 페이지 ← 공통 카드) |

## 시간표
| 시간 | 할 일 |
|---|---|
| 09:00–09:10 | 스탠드업 |
| 09:10–09:20 | 강사 공지: 작은 PR이 좋은 이유 |
| 09:20–11:30 | **공통 먼저**: 공통 컴포넌트 주인·데이터 주인은 공통 PR / 나머지는 내 페이지 뼈대 |
| 11:30–12:00 | 공통 PR 리뷰·머지 → 모두 `git pull` |
| 13:00–16:00 | 각자 이슈 개발 → PR (1인 1 PR 이상) |
| 16:00–16:30 | 리뷰 시간 (서로의 PR 리뷰·머지) |
| 16:30–17:00 | 강사 체크포인트 |
| 17:00–18:00 | 리뷰 반영, 보드 정리, 스탠드업 기록 커밋 |

## 팀이 할 일 체크리스트
- [ ] 스탠드업을 하고 기록했다
- [ ] 공통 컴포넌트(헤더 메뉴, 버튼·카드 모양, 새 공통 컴포넌트)가 `main` 에 머지되었다
- [ ] 머지된 공통 컴포넌트마다 팀 Figma 컴포넌트에 Dev resource(GitHub 파일 링크)를 붙였다 (Day 29 연결 규칙)
- [ ] 팀 데이터 파일(`data/____.json`)이 `main` 에 머지되었다
- [ ] 예시 주소 `/items` 를 팀 주소(예: `/places`)로 바꿨다 (목록·상세 담당자)
- [ ] 팀원 모두 PR을 1개 이상 올렸다
- [ ] 팀원 모두 리뷰를 1개 이상 남겼다
- [ ] 보드에서 오늘 머지된 카드가 Done 칸에 있다

---

## 1. 오늘의 한 바퀴 — 매일 반복하는 흐름

이 흐름을 Day 33까지 매일 여러 번 돌아요. **Day 27에서 연습한 흐름 그대로**이고, 프로젝트 README(스타터에서 온 것)의 "브랜치 규칙"과도 같습니다.

```
보드에서 내 이슈를 진행 중 칸으로 → 최신 main 에서 브랜치 → 작업·커밋 → 최신 main 을 내 브랜치로 합치기 → build 확인
→ 푸시 → PR(Closes #번호) → 리뷰 요청 → 리뷰 반영 → Approve → 머지 → 브랜치 삭제 → main 최신화
```

```bash
# ① 항상 최신 main 에서 출발
git switch main
git pull

# ② 이슈 #12(장소 목록) 를 위한 브랜치
git switch -c feature/place-list

# ③ 작업하면서 의미 있는 단위로 커밋
git add .
git commit -m "feat: 장소 목록 카드 추가"

# ④ 올리기 직전, 그사이 머지된 main 을 내 브랜치로 합치고 빌드 확인
git switch main
git pull
git switch feature/place-list
git merge main
npm run build

# ⑤ 푸시
git push -u origin feature/place-list
```

⑥ GitHub의 **Compare & pull request** 로 PR을 만들고(제목은 커밋 규칙대로 `feat: 장소 목록 카드 추가`), 오른쪽 **Reviewers** 에 팀원 1명을 지정합니다. PR 본문 양식을 채우고 `Closes #12` 를 꼭 적어요.

⑦ 리뷰어가 **Approve** 하면 **Merge pull request** → **Confirm merge** → **Delete branch**. (`main` 보호 규칙 때문에 승인 전에는 머지 버튼이 눌리지 않아요.)

⑧ 내 컴퓨터를 정리하고 다음 이슈로:

```bash
git switch main
git pull
git branch -d feature/place-list
```

| 명령 | 뜻 |
|---|---|
| `git merge main` (내 브랜치에서) | 다른 사람이 그사이 머지한 내용을 **내 브랜치로 가져와 합친다.** 충돌이 나면 여기서 납니다 — 내 컴퓨터에서 풀고 올리는 게 PR에서 막히는 것보다 낫다 (Day 27 Step 13) |
| `npm run build` | 배포할 때와 같은 검사. 개발 서버(`dev`)에서는 보이던 화면도 여기서 오류가 날 수 있어요 |
| `git branch -d 이름` | 머지가 끝난 내 컴퓨터의 브랜치 지우기 |

> 💡 **작은 PR이 좋은 이유**: 리뷰어가 10분 안에 볼 수 있고, 충돌이 적고, 문제가 생기면 무엇 때문인지 찾기 쉬워요. 기준: **이슈 하나, 바뀐 파일 5개 안팎.**

## 2. 오전: 공통 먼저 (09:20–12:00)

다른 사람이 기다리는 일부터 합니다.

| 누가 | 오전에 할 일 | 브랜치 예 |
|---|---|---|
| 공통 컴포넌트 주인 | 헤더 메뉴를 팀 페이지로 바꾸기, 버튼·카드를 시안 모양으로, 새 공통 컴포넌트(푸터 등) 만들기 | `feature/common-components` |
| 데이터 주인 | `data/____.json` 에 항목 6~12개 만들기 (기획서 5번의 모양 그대로) | `feature/place-data` |
| 목록·상세 담당 | 예시 `app/items/` 를 팀 주소로 바꾸기 (아래 2-1) | `feature/place-routes` |
| 나머지 | 내 페이지 파일만 새로 만들어 뼈대 잡기 (아래 2-2). **공통 파일은 건드리지 않기** | `feature/about-page` |

> 🔗 공통 컴포넌트 PR이 머지되면 **주인**은 팀 Figma 파일의 그 컴포넌트에 **Dev resource**로 GitHub 파일 링크를 붙입니다(Day 29 연결 규칙, Day 26 방법). 파일 주소는 GitHub 저장소에서 `components/Button.js` 등을 열고 주소창에서 복사해요.

> ⚠️ 공통 PR이 머지되기 전에 내 페이지에서 카드 모양이 필요하면, 스타터의 `Card` 를 **그대로 불러 쓰기만** 하세요. 카드를 고치고 싶으면 주인에게 이슈로 요청합니다.

### 2-1. 예시 주소를 팀 주소로 바꾸기 (목록·상세 담당)
예: `/items` → `/places`, 데이터 `items.json` → `places.json`

1. VS Code 탐색기에서 `app/items` 폴더 이름을 `app/places` 로 바꿉니다. (안의 `[id]` 폴더는 그대로)
2. 두 `page.js` 의 `import items from '@/data/items.json';` 를 팀 데이터 파일로 바꿉니다. 데이터 주인의 PR이 아직이면 오늘은 `items.json` 을 그대로 두고, 머지된 뒤 바꿔요.
3. 링크 주소를 찾아 바꿉니다: VS Code **Edit → Find in Files**(`Ctrl + Shift + F`)에서 `/items` 를 검색.
   - `app/places/page.js` 의 `` href={`/items/${item.id}`} ``
   - 상세 페이지의 "목록으로" 버튼 `href="/items"`
   - 홈(`app/page.js`)과 헤더(`components/Header.js`)의 링크도 **같은 PR에서** 함께 고칩니다. 주소를 바꾸는 PR과 링크 수정이 따로 머지되면 그사이 링크가 깨지기 때문이에요. 공통 파일이므로 시작 전에 주인에게 말하고, PR 설명에 "헤더·홈 링크 수정 — 주인 ○○ 동의"를 적고 주인을 리뷰어로 지정합니다.
4. 데이터 필드 이름이 다르면(`title` → `name` 등) `item.title` 같은 곳을 함께 바꿉니다.

### 2-2. 새 페이지 만들기 (예: 소개 페이지 `/about`)
`app` 폴더 안에 `about` 폴더를 만들고 그 안에 `page.js` 를 만듭니다. (Day 21)

```js
export const metadata = {
  title: '소개 | 팀 프로젝트',
};

// 소개 페이지 ( /about )
export default function AboutPage() {
  return (
    <section className="flex flex-col gap-md">
      <h1 className="text-heading font-bold">소개</h1>
      <p className="text-body text-text-muted">우리 팀과 이 사이트를 소개하는 페이지입니다.</p>
    </section>
  );
}
```

🔍 결과 확인: `npm run dev` 상태에서 http://localhost:3000/about 을 열면 헤더 아래에 "소개" 제목이 보입니다. 헤더는 `layout.js` 에 있어서 따로 넣지 않아도 나와요.

- 페이지 안에서만 쓰는 조각은 `components/about/` 처럼 페이지 이름 폴더에 만듭니다. 공통 `components/` 바로 아래는 주인 구역이에요.
- 공통 컴포넌트는 `import Button from '@/components/Button';` 처럼 `@/` 로 불러옵니다. `@/` 는 프로젝트 맨 위 폴더를 뜻해요(`jsconfig.json` 에 설정되어 있음).

## 3. 첫 리뷰 (16:00–16:30)

[코드 리뷰 체크리스트](../templates/code-review-checklist.md)를 열어 두고 합니다.
- 리뷰 요청을 받은 PR부터. 한 PR에 15분 이내.
- 오늘은 **잘한 점 1개 + 제안 1개**를 꼭 남겨 보세요.
- 머지는 PR을 올린 사람이 합니다 (Day 32에 Vercel 시험에서 팀원 커밋 배포가 막힌 팀은, 그때부터 머지 버튼을 **깃 관리자**가 누릅니다. Day 32 자료 4절). 머지한 뒤 팀 채팅에 "#12 머지했어요, pull 해 주세요" 한 줄.

---

## 산출물
- 공통 컴포넌트·데이터·주소 변경 PR (머지)
- 1인 1 PR 이상, 1인 리뷰 1개 이상
- 스탠드업 기록 (Day 30)

## 강사 체크포인트
- **11:30** 공통 PR이 올라왔는가? 아직이면 주인과 함께 범위를 줄여 먼저 머지(예: 헤더 메뉴만 먼저).
- **16:30**
  - 저장소 **Pull requests** 탭에서 `is:pr is:merged` — 오늘 머지가 팀원 수 이상인가?
  - 리뷰 없이 머지된 PR이 있는가? (PR의 "Reviewers" 칸 확인) → 이유를 묻고 다음부터 리뷰 후 머지
  - `main` 에서 `npm run build` 가 성공하는가? (강사가 한 팀씩 클론해 확인하거나 깃 관리자에게 확인 요청)
  - 보드의 In Progress 카드가 1인 1~2개인가?

## 자주 생기는 문제와 해결
| 증상 | 원인 | 해결 |
|---|---|---|
| `git switch -c` 를 깜빡하고 `main` 에서 작업함 | 브랜치를 안 만듦 | 커밋 **전**이면 그냥 `git switch -c feature/할일-설명` — 고친 내용이 새 브랜치로 따라옵니다 |
| `main` 에서 **커밋까지** 해 버림 (`git status` 에 `Your branch is ahead of 'origin/main'`) | 브랜치 없이 커밋함. 보호 규칙 때문에 push는 거절됨 | **깃 관리자와 함께**: ① `git switch -c feature/할일-설명` (커밋을 새 브랜치로 데려가기) ② `git switch main` ③ `git reset --hard origin/main` (내 `main` 을 GitHub와 같게 되돌림 — 커밋은 ①의 브랜치에 남아 있음) ④ `git switch feature/할일-설명` 으로 돌아가 이어서 작업·푸시. ③은 커밋 안 한 변경을 지우니 먼저 `git status` 가 깨끗한지 확인 |
| `git merge main` 후 VS Code에 `MERGE_MSG` 탭이 열리고 터미널이 멈춘 것 같음 | 합치기(merge) 커밋 메시지를 확인하라는 화면 (Day 09에서 편집기를 `code --wait` 로 설정했기 때문) | 수정 없이 탭을 닫으면 진행돼요 |
| `git pull` 에서 `fatal: Need to specify how to reconcile divergent branches.` | Day 09의 `pull.rebase false` 설정이 빠진 컴퓨터 | `git config --global pull.rebase false` 를 한 번 실행하고 다시 `git pull` |
| `Module not found: Can't resolve '@/components/Footer'` | 아직 머지 안 된 공통 컴포넌트를 불러옴, 또는 내가 `main` 을 안 받음 | 공통 PR이 머지되었는지 확인 → 위 ④처럼 최신 `main` 을 받아 내 브랜치에 `git merge main` |
| `Module not found: Can't resolve '@/data/places.json'` | 파일 이름 오타 또는 데이터 PR 미머지 | `data/` 폴더의 실제 파일 이름과 비교 |
| `/places` 로 들어가면 404 | 폴더 이름과 주소가 다름 | `app/places/page.js` 위치 확인. 파일 이름은 반드시 `page.js` |
| PR에 내 파일 말고 다른 파일이 잔뜩 보임 | `main` 이 아니라 다른 사람 브랜치에서 브랜치를 만듦 | PR의 **base** 가 `main` 인지 확인. 꼬였으면 강사·깃 관리자와 함께 정리 |
| Approve 버튼이 안 보임 | 내 PR은 내가 Approve 할 수 없음 | 팀원에게 리뷰 요청 |

## 오늘 작업 커밋하기
오늘의 기능은 모두 PR로 머지했지요. 스탠드업 기록은 진행자가 문서 브랜치로 올립니다.

```bash
git switch main
git pull
git switch -c docs/standup-day30
git add docs/standup-log.md
git commit -m "docs: Day 30 스탠드업 기록"
git push -u origin docs/standup-day30
```
PR을 만들어 머지하세요. 머지되지 않은 내 브랜치 작업이 있다면 **꼭 푸시까지** 해 두세요(컴퓨터 문제가 생겨도 GitHub에 남아요).

## 다음 시간 예고
내일은 필수 기능을 본격적으로 만들고, 여러 사람이 같은 파일을 고쳤을 때 생기는 **충돌**을 직접 풀어 봅니다. 목록 거르기처럼 **클릭하면 바뀌는 화면**의 참고 코드도 함께 봐요.
