# Day 27. GitHub 협업 — 브랜치, Pull Request, 충돌 해결

> 📅 과정 95~96일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 70분 · 훈련생 실습 총 330분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 여러 명이 한 파일을 동시에 고치면 서로의 작업을 덮어쓰기 쉽죠? 그래서 **브랜치(Branch)** 로 각자 사본에서 작업하고, 검토를 거쳐 원본에 합칩니다.
> 오늘은 앞으로 React 실습과 팀 프로젝트(R06 팀 리허설·프로젝트 1·2)에서 계속 쓸 작업 방식을 연습해요: 브랜치 → Pull Request → 리뷰 → 머지, 그리고 **충돌**까지.

> ✍️ **오늘의 약속**: 명령은 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/steps.md` 의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `git switch -c`로 브랜치를 만들어 작업하고, `git merge`로 `main`에 합칠 수 있다.
- [ ] 충돌(conflict) 표시(`<<<<<<<`, `=======`, `>>>>>>>`)를 읽고 직접 고쳐 해결할 수 있다.
- [ ] 이슈 → 브랜치 → Pull Request → 리뷰 → 머지 순서로 팀 저장소에 내 페이지를 합칠 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 브랜치 (Branch) | 기록의 **갈래**. `main`에서 갈라져 나와 따로 커밋을 쌓는 작업용 줄기. Figma의 **브랜치**(파일 사본에서 작업 후 원본에 합치기)와 같은 생각 |
| `main` | 팀이 함께 쓰는 **원본 줄기**. 언제나 잘 동작하는 상태로 지킨다 |
| `HEAD` (헤드) | "**지금 내가 서 있는** 브랜치(위치)" |
| `switch` (스위치) | 다른 브랜치로 **옮겨 가기** |
| 머지 (Merge) | 두 브랜치의 기록을 **합치기** |
| Fast-forward (빨리 감기) | 합칠 쪽에 새 커밋이 없어서, 기록을 앞으로 당기기만 하는 가장 간단한 머지 |
| 충돌 (Conflict, 컨플릭트) | 두 브랜치가 **같은 파일의 같은 곳**을 다르게 고쳐서, Git이 어느 쪽을 써야 할지 몰라 사람에게 묻는 상황 |
| Pull Request (풀 리퀘스트, 줄여서 PR) | "내 브랜치를 `main`에 합쳐 주세요"라고 GitHub에 올리는 **합치기 요청서**. 여기서 리뷰를 받는다 |
| 리뷰 (Review) | 팀원이 PR의 바뀐 내용을 보고 의견을 남기거나 승인(Approve)하는 것 |
| 이슈 (Issue) | GitHub의 **할 일 카드**. 버그, 기능, 요청을 적어 두고 담당자를 정한다 |
| Projects (프로젝트) 보드 | 이슈 카드를 `Todo`(할 일) → 진행 중 → `Done`(완료) 같은 칸으로 옮기며 보는 **칸반 보드** |
| 협업자 (Collaborator) | 내 저장소에 **쓰기 권한**을 받은 팀원 |
| 브랜치 보호 (Branch protection) | "`main`에는 PR을 거쳐서만 합칠 수 있다" 같은 **규칙**을 거는 것 |
| `<<<<<<<` / `=======` / `>>>>>>>` | 충돌 표시(conflict marker). 충돌한 두 내용의 시작·경계·끝 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

0. 오늘 자료는 `07-github-collab/day27-branch-pr/` 안에 있어요. `examples/`(완성본 명령·파일), `exercises/team-starter/`(팀 실습 시작 파일)를 씁니다.
1. 오늘은 **두 부분**으로 나뉘어요.
   - **1~3절 (혼자)**: 내 컴퓨터에서 브랜치·머지·충돌을 연습합니다.
   - **4~7절 (조별)**: 조장이 GitHub 저장소를 만들고, 조원이 각자 페이지 하나씩 PR로 합칩니다.
2. Day 09~10 설정이 되어 있는지 터미널에서 확인합니다. (아무 폴더에서나 쳐도 돼요.)

```bash
git config --global --list
```
`user.name`, `user.email`, `init.defaultbranch=main`, `core.editor=code --wait`, `pull.rebase=false` 가 보이면 준비 끝이에요. 빠진 것이 있으면 Day 09 Step 2~3을 다시 하세요.

3. 바탕화면에 **`branch-practice`** 폴더를 만들고, VS Code **File → Open Folder…** 로 엽니다. 그 안에 `index.html` 을 만듭니다.
   - ⚠️ `js-practice` 같은 **기존 저장소 안에 만들지 마세요**(저장소 안에 저장소가 생겨요).
   - Day 09에서 바탕화면 경로에 OneDrive·한글이 있어 `C:\dev` 같은 짧은 영문 경로를 쓰기로 했다면, 오늘 폴더도 그곳에 만드세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 브랜치 — 원본은 두고 사본에서 작업하기

> ⏱ [첫날 1~2교시] 강사 설명 총 16분 · 훈련생 실습 총 59분 (합계 75분)

### 개념 이해

⏱ 강사 설명 6분

`main`에서 바로 작업하면, 실험하다 망가진 코드가 **팀 전체 원본**에 섞여요. 그래서 할 일마다 브랜치를 만들어 거기서 작업하고, 다 되면 `main`에 합칩니다.

```
main           ●───●──────────────●   ← 합친 뒤 (merge)
                    \            /
feature/banner       ●────●─────      ← 내 작업 줄기
```

| Figma | Git |
|---|---|
| 메인 파일 | `main` 브랜치 |
| 브랜치 만들기 (사본에서 작업) | `git switch -c 브랜치이름` |
| 브랜치 오가기 | `git switch 브랜치이름` |
| 브랜치를 메인에 합치기 (Merge) | `git merge 브랜치이름` |
| 합치기 전 검토 요청 | **Pull Request** (GitHub) |

### ✍️ 따라 치기 — Step 1. 연습 저장소 만들기

⏱ 훈련생 실습 18분

`branch-practice/index.html` 에 직접 칩니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>브랜치 연습</title>
</head>
<body>
  <h1>이번 주 소식</h1>
  <p class="notice">공지: 이번 주 할인 없음</p>
</body>
</html>
```

저장한 뒤 터미널(**Terminal → New Terminal**)을 엽니다. **init 전에 Day 09처럼 두 가지를 확인**하세요.

① 프롬프트가 `...\branch-practice>` 로 끝나는가? ② 아직 저장소가 아닌가?
```bash
git status
```
```
fatal: not a git repository (or any of the parent directories): .git
```
이 `fatal` 이 나와야 정상이에요. `On branch ...` 가 나오면 위쪽 폴더가 이미 저장소라는 뜻이니 init 하지 말고 폴더 위치부터 확인하세요. 확인됐으면 저장소를 만들고 첫 커밋을 합니다.

```bash
git init
git add .
git commit -m "feat: 브랜치 연습 첫 페이지 추가"
```
```
[main (root-commit) 1d8328d] feat: 브랜치 연습 첫 페이지 추가
 1 file changed, 11 insertions(+)
 create mode 100644 index.html
```

> 💡 메시지 앞의 `feat:` 는 "기능 추가"라는 **이름표**예요. 오늘부터 커밋 메시지 앞에 이런 이름표를 붙여요. 종류와 규칙은 4절에서 정리해요.

---

### ✍️ 따라 치기 — Step 2. 브랜치 만들고 이동하기

⏱ 훈련생 실습 7분

지금 있는 브랜치 목록을 봅니다.

```bash
git branch
```
```
* main
```
`*` 표시가 **지금 서 있는 브랜치**예요.

새 브랜치를 만들면서 그리로 옮겨 갑니다.

```bash
git switch -c feature/banner
git branch
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
Switched to a new branch 'feature/banner'
* feature/banner
  main
```
`*`가 `feature/banner`로 옮겨졌어요. VS Code **왼쪽 아래 상태 표시줄**에도 지금 브랜치 이름 `feature/banner` 가 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `git branch` | 브랜치 목록 보기 (`*` = 지금 위치) |
| `git switch 이름` | 그 브랜치로 옮겨 가기 |
| `-c` | create. "**만들면서** 옮겨 가기" |
| `feature/banner` | 브랜치 이름. `feature/` 는 "기능 작업"이라는 분류 표시 (4절 규칙 참고) |

---

### ✍️ 따라 치기 — Step 3. 브랜치에서 커밋하기

⏱ 훈련생 실습 11분

`index.html` 의 `<h1>이번 주 소식</h1>` **바로 아래 줄에** 추가하고 저장합니다.

```html
  <h1>이번 주 소식</h1>
  <p class="banner">신상품 입고!</p>   <!-- ← 새로 추가 -->
  <p class="notice">공지: 이번 주 할인 없음</p>
```
(`<!-- ← 새로 추가 -->` 표시는 치지 않아요.)

```bash
git add .
git commit -m "feat: 신상품 배너 추가"
git log --oneline
```
```
[feature/banner d231171] feat: 신상품 배너 추가
 1 file changed, 1 insertion(+)
d231171 (HEAD -> feature/banner) feat: 신상품 배너 추가
1d8328d (main) feat: 브랜치 연습 첫 페이지 추가
```
`feature/banner`는 커밋이 2개, `main`은 아직 1개에 머물러 있어요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

이제 `main`으로 돌아가면 VS Code에 열린 `index.html` 의 **배너 줄은 어떻게 될까요?** 먼저 예상한 뒤 쳐 보세요.

```bash
git switch main
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
Switched to branch 'main'
```
VS Code의 `index.html` 에서 **`신상품 입고!` 줄이 사라졌어요!** 지워진 게 아니라 `main`에는 아직 그 커밋이 없을 뿐이에요. 다시 `git switch feature/banner` 하면 돌아옵니다. (확인했으면 다시 `git switch main`.)

> 💡 Figma에서 메인 파일과 브랜치 파일을 오가면 화면이 다르게 보이는 것과 같아요. **같은 폴더**가 브랜치에 따라 다른 내용을 보여 줍니다.

---

### ✍️ 따라 치기 — Step 4. main에 합치기

⏱ 훈련생 실습 5분

**합쳐 받을 쪽(`main`)에 서서**, 합칠 브랜치 이름을 적습니다. 지금 `main`에 있는지 확인하고 칩니다.

```bash
git merge feature/banner
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
Updating 1d8328d..d231171
Fast-forward
 index.html | 1 +
 1 file changed, 1 insertion(+)
```
`index.html` 에 배너 줄이 다시 나타났어요. `main`에 새 커밋이 없었기 때문에 Git은 `main`을 앞으로 **빨리 감기(Fast-forward)** 만 했어요.

다 쓴 브랜치는 지웁니다. (커밋은 이미 `main`에 들어와서 사라지지 않아요.)
```bash
git branch -d feature/banner
```
```
Deleted branch feature/banner (was d231171).
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `git merge 이름` | "그 브랜치를 **지금 브랜치로** 가져와 합쳐 줘" — 방향 주의! |
| `Fast-forward` | 앞으로 당기기만 한 머지 (합칠 것이 없음) |
| `git branch -d 이름` | 브랜치 지우기 (delete). 합쳐지지 않은 브랜치는 Git이 지우지 않고 막아 줘요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `git switch -c feature/footer` 로 브랜치를 만들고, `</body>` **바로 위에** `<footer>© 2026 우리 가게</footer>` 를 추가해 커밋하세요(메시지 `feat: 푸터 추가`).
- 🤔 `git switch main` 을 하면 VS Code의 `index.html` 에서 **푸터 줄은 어떻게 될까요?** (정답: 사라져요. `main` 에는 아직 푸터 커밋이 없으니까요. Live Server 화면에서도 푸터가 없어져요.)
- `git merge feature/footer` → 푸터가 다시 나타나요 → `git branch -d feature/footer`. 결과에 `Fast-forward` 가 나오나요?
- 이 바꿔보기를 했다면 내 `index.html` 에는 `<footer>` 줄이 하나 더 있어요. `examples/branch-practice/index.html` 완성본은 **바꿔보기를 뺀** 모양이라 그 줄만 다른 게 정상이에요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

**없는 브랜치**로 옮겨 가 보세요. (`-c` 없이)
```bash
git switch feature/none
```
```
fatal: invalid reference: feature/none
```
"그런 브랜치는 없어요"라는 뜻이에요. 새로 만들려면 `-c` 가 필요해요.

**이미 있는 이름**으로 만들어 보세요.
```bash
git switch -c main
```
```
fatal: a branch named 'main' already exists
```

---

## 2. 충돌 — 같은 곳을 다르게 고쳤을 때

> ⏱ [첫날 2~3교시] 강사 설명 총 7분 · 훈련생 실습 총 44분 (합계 51분)

### 개념 이해

⏱ 강사 설명 3분

두 브랜치가 **다른 파일**이나 **같은 파일의 다른 곳**을 고쳤다면 Git이 알아서 합쳐요. 하지만 **같은 줄**을 서로 다르게 고쳤다면? Git은 어느 쪽이 맞는지 모르니 **사람에게 고르라고** 멈춥니다. 이것이 충돌이에요.

Figma로 치면, 두 사람이 **같은 버튼의 색**을 하나는 파랑, 하나는 빨강으로 바꾼 뒤 합치려는 상황이에요. 둘 중 하나를 고르거나, 새로 정해야 하죠.

> 💡 충돌은 **오류가 아니라 질문**이에요. 협업하면 반드시 생기고, 차분히 고르면 끝납니다.

### ✍️ 따라 치기 — Step 5. 충돌 일부러 만들기

⏱ 훈련생 실습 13분

**① 할인 브랜치에서 공지 바꾸기**
```bash
git switch -c feature/sale
```
`index.html` 의 공지 줄에서 `할인 없음` 을 `10% 할인` 으로 고치고 저장합니다.
```html
  <p class="notice">공지: 이번 주 10% 할인</p>
```
```bash
git commit -am "공지를 10% 할인으로 변경"
```
(`-am` = `-a`(이미 기록 중인 파일의 변경을 자동으로 담기) + `-m`. **새 파일은 담지 않으니** 고치기만 했을 때만 써요.)

**② main에서 같은 줄을 다르게 바꾸기**
```bash
git switch main
```
`index.html` 의 공지 줄이 다시 `할인 없음` 으로 보여요. 이번엔 `할인 없음` 을 `무료 배송` 으로 고치고 저장합니다.
```html
  <p class="notice">공지: 이번 주 무료 배송</p>
```
```bash
git commit -am "feat: 공지를 무료 배송으로 변경"
```

이제 기록이 두 갈래로 나뉘었어요.
```bash
git log --oneline --graph --all
```
```
* fdd4e1a (HEAD -> main) feat: 공지를 무료 배송으로 변경
| * 41f0459 (feature/sale) 공지를 10% 할인으로 변경
|/  
* d231171 feat: 신상품 배너 추가
* 1d8328d feat: 브랜치 연습 첫 페이지 추가
```
(`--graph` = 갈래를 선으로 그리기, `--all` = 모든 브랜치 보기)

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`main`에 `feature/sale`을 합치면 공지 줄은 어떻게 될까요?

```bash
git merge feature/sale
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```
"`index.html` 내용에 충돌이 있어 자동으로 합치지 못했어요. **충돌을 고친 뒤 커밋**하세요."

`git status` 도 봅니다.
```bash
git status
```
```
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   index.html
```
`both modified` = "양쪽 모두 고쳤어요".

`index.html` 을 열어 보면 Git이 충돌 부분을 이렇게 표시해 두었어요.
```html
  <h1>이번 주 소식</h1>
  <p class="banner">신상품 입고!</p>
<<<<<<< HEAD
  <p class="notice">공지: 이번 주 무료 배송</p>
=======
  <p class="notice">공지: 이번 주 10% 할인</p>
>>>>>>> feature/sale
</body>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 표시 | 뜻 |
|---|---|
| `<<<<<<< HEAD` | 충돌 시작. 아래는 **지금 브랜치(HEAD = `main`)** 의 내용 |
| `=======` | 경계선 |
| `>>>>>>> feature/sale` | 충돌 끝. 바로 위는 **합쳐 오는 브랜치(`feature/sale`)** 의 내용 |

---

### ✍️ 따라 치기 — Step 6. 충돌 해결하기

⏱ 훈련생 실습 15분

해결 방법은 하나예요: **최종으로 남길 모양으로 파일을 직접 고치고, 표시 세 줄을 지운다.**

**① 고르기** — 이번엔 둘 다 살려서 새 문구로 정합니다. `<<<<<<<` 부터 `>>>>>>>` 까지 다섯 줄을 지우고 아래 한 줄만 남기세요.
```html
  <h1>이번 주 소식</h1>
  <p class="banner">신상품 입고!</p>
  <p class="notice">공지: 이번 주 10% 할인 + 무료 배송</p>
</body>
```
> 💡 VS Code는 충돌 부분 위에 **Accept Current Change**(지금 쪽 남기기) · **Accept Incoming Change**(합쳐 오는 쪽 남기기) · **Accept Both Changes**(둘 다 남기기) · **Compare Changes**(비교) 버튼을 보여 줘요. 버튼을 눌러도 되지만, 결과가 **내가 원하는 최종 모양**인지는 꼭 눈으로 확인하세요. 오늘처럼 새 문구가 필요하면 직접 고칩니다.

**② 저장 → 표시가 남지 않았는지 확인** — 파일 안에 `<<<<<<<`, `=======`, `>>>>>>>` 가 **하나도 없어야** 해요. (`Ctrl + F` 로 `<<<` 검색)

**③ 담고 커밋** — `git add` 는 여기서 "**충돌 해결 끝났어요**"라는 표시이기도 해요.
```bash
git add index.html
git status
```
```
On branch main
All conflicts fixed but you are still merging.
  (use "git commit" to conclude merge)

Changes to be committed:
	modified:   index.html
```
```bash
git commit -m "fix: 공지 충돌 해결 (할인과 무료 배송 모두 표시)"
git log --oneline --graph
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
[main da6d2b4] fix: 공지 충돌 해결 (할인과 무료 배송 모두 표시)
*   da6d2b4 (HEAD -> main) fix: 공지 충돌 해결 (할인과 무료 배송 모두 표시)
|\  
| * 41f0459 (feature/sale) 공지를 10% 할인으로 변경
* | fdd4e1a feat: 공지를 무료 배송으로 변경
|/  
* d231171 feat: 신상품 배너 추가
* 1d8328d feat: 브랜치 연습 첫 페이지 추가
```
두 갈래가 **합쳐지는 커밋(merge commit)** 이 생겼어요. 다 쓴 브랜치는 `git branch -d feature/sale` 로 지웁니다.

### 💥 일부러 틀려 보기 — 해결 안 하고 커밋하기

⏱ 훈련생 실습 5분

충돌이 난 상태에서 **고치지 않고** 바로 커밋하면 어떻게 될까요? (바꿔보기에서 충돌을 하나 더 만들어 시험해 보세요.)
```
error: Committing is not possible because you have unmerged files.
hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
fatal: Exiting because of an unresolved conflict.
U	index.html
```
"아직 충돌이 남은 파일(`U`)이 있어서 커밋할 수 없어요." Git이 미완성 합치기를 막아 준 거예요.

> ⚠️ 반대로, 표시(`<<<<<<<` 등)를 **지우지 않고** `git add` 하면 Git은 그대로 받아들여요. 그러면 웹 화면에 `<<<<<<< HEAD` 글자가 그대로 보이는 사고가 납니다. **② 확인 단계를 꼭** 하세요.

> 🆘 **충돌을 처음부터 다시 하고 싶으면**: `git merge --abort` → 합치기 전 상태로 돌아가요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `feature/title` 브랜치에서 `<h1>` 을 `이번 주 특가` 로, `main`에서 `<h1>` 을 `이번 달 소식` 으로 바꿔 각각 커밋한 뒤 합쳐 보세요. 이번엔 **한쪽만** 남기는 방식(VS Code의 Accept Current 또는 Accept Incoming)으로 해결해 보세요.
- 해결 전에 `git commit -m "test"` 를 쳐서 위의 오류 메시지를 직접 확인해 보세요.

---

## 3. 혼자 정리 — 브랜치 작업 순서

> ⏱ [첫날 3교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

```
git switch main          ← 1. 원본에서 출발
git switch -c 새브랜치    ← 2. 갈래 만들기
(고치기) → git add → git commit   ← 3. 갈래에서 작업 (여러 번)
git switch main          ← 4. 원본으로 돌아와서
git merge 새브랜치        ← 5. 합치기 (충돌 나면 Step 6)
git branch -d 새브랜치    ← 6. 정리
```
4~7절의 팀 작업에서는 **5번 합치기를 내 컴퓨터가 아니라 GitHub의 Pull Request** 에서 해요. 합치기 전에 팀원이 **검토**할 수 있게요.

---

## 4. 팀 규칙 — 브랜치 이름과 커밋 메시지

> ⏱ [첫날 3~4교시] 강사 설명 10분

> 커밋 메시지 앞에 붙이는 이름표(`feat:`, `fix:` …)와 브랜치 이름 규칙을 오늘 **팀 규칙으로** 정합니다. 다음 시간부터 React 실습에서도 이 이름표를 매번 써요.

### 개념 이해

⏱ 강사 설명 10분

Figma에서 레이어 이름을 `Frame 123` 으로 두면 팀원이 찾기 어렵죠. 브랜치와 커밋도 **이름 규칙**을 정해 두면 기록만 보고도 무슨 일인지 알 수 있어요. 아래는 우리 과정의 규칙이에요(React 실습과 R06 팀 리허설·프로젝트 1·2에서도 그대로 씁니다).

**브랜치 이름**: `종류/할일-설명` — **영어 소문자와 하이픈(-)** 만 (띄어쓰기·한글 ✗)

| 종류 | 언제 | 예 |
|---|---|---|
| `feature/` | 새 기능·새 페이지 | `feature/about-minji`, `feature/product-card` |
| `fix/` | 버그 고치기 | `fix/menu-link`, `fix/mobile-layout` |
| `docs/` | 문서(README 등) | `docs/readme-team` |
| `style/` | 코드 동작은 그대로, 모양(CSS)만 | `style/header-spacing` |

**커밋 메시지**: `종류: 무엇을 했는지` (Conventional Commits 규칙을 쉽게 줄인 것)

| 종류 | 뜻 | 예 |
|---|---|---|
| `feat:` | 기능·페이지 추가 | `feat: 민지 소개 페이지 추가` |
| `fix:` | 버그 수정 | `fix: 메뉴 링크 주소 오타 수정` |
| `style:` | CSS·꾸밈 | `style: 프로필 카드 그림자 추가` |
| `docs:` | 문서 | `docs: README에 팀원 목록 추가` |

- 한 커밋에는 **한 가지 일**만. "메뉴 추가하고 색도 바꾸고 오타도 고침"은 커밋 3개로.
- **예외 — 합치기(merge) 커밋**: 충돌 없이 합쳐질 때 Git이 자동으로 만드는 `Merge branch 'main' into ...` 같은 메시지는 **그대로 둬요.** 충돌을 손으로 해결한 커밋만 `fix: main 반영하며 메뉴 링크 충돌 해결` 처럼 규칙대로 씁니다.
- 콜론(`:`) 뒤에 **한 칸 띄우기**.

**PR 제목**은 커밋 메시지 규칙과 같게, **PR 본문**에는 무엇을 했는지 + 관련 이슈 번호(`Closes #3`)를 적어요.

---

## 5. 팀 저장소 준비하기 (조장 + 조원)

> ⏱ [첫날 4교시] 강사 설명 총 2분 · 훈련생 실습 총 24분 (합계 26분)

### 개념 이해

⏱ 강사 설명 2분

협업 흐름 한눈에 보기:

```
[이슈 #2 민지 소개 페이지]       ← 할 일 카드
        │
 git switch -c feature/about-minji    ← 내 갈래
        │  (작업 → 커밋 → push)
        ▼
[Pull Request: feat: 민지 소개 페이지 추가]  ← 합치기 요청 (Closes #2)
        │  팀원 리뷰: Comment / Approve / Request changes
        ▼
   Merge pull request → main     ← 합침, 이슈 #2 자동으로 닫힘
```

### ✍️ 따라 하기 — Step 7. 팀 저장소 만들고 팀원 초대하기

⏱ 훈련생 실습 9분

**조장만** 합니다. 조원은 화면을 함께 보세요.

1. GitHub에서 **+ → New repository** → Repository name `team-site` → **Public** → README 등 추가 옵션 **끔** → **Create repository**.
2. 바탕화면(또는 `C:\dev` 같은 내 작업 폴더)에 `team-site` 폴더를 만들고, 강의 자료 `exercises/team-starter/` 안의 파일 3개(`index.html`, `about-template.html`, `style.css`)를 **복사해** 넣습니다. (이건 타이핑 연습이 아니라 팀 공통 시작 파일이라 복사해요.)
3. VS Code로 `team-site` 폴더를 열고, 터미널에서 Day 10에 배운 순서로 올립니다.

```bash
git init
git add .
git commit -m "feat: 팀 사이트 시작 파일 추가"
git remote add origin https://github.com/조장아이디/team-site.git
git push -u origin main
```
4. 팀원 초대: 저장소 **Settings** → 왼쪽 **Access** 묶음의 **Collaborators** → **Add people** → 조원 아이디 검색 → **Add 아이디 to team-site**. 조원 수만큼 반복합니다.
5. **조원**: 초대 **이메일**이 오면 열어서 초대를 수락합니다. 수락해야 push 할 수 있어요.

### ✍️ 따라 하기 — Step 8. main 보호 규칙 켜기

⏱ 훈련생 실습 6분

**조장만** 합니다. "`main`에는 PR을 거쳐서만, 1명 이상 승인을 받아야 합칠 수 있다"는 규칙을 겁니다.

1. 저장소 **Settings** → 왼쪽 **Code, planning, and automation** 묶음의 **Branches**.
2. **Branch protection rules** 아래 **Add classic branch protection rule**.
3. **Branch name pattern** 에 `main`.
4. **Require a pull request before merging** 체크 → 그 아래 **Require approvals** 체크, 승인 수 `1`.
5. 아래쪽 **Do not allow bypassing the above settings** 도 체크합니다. (저장소 주인인 **조장도 예외 없이** 규칙을 따르게 해요. 이걸 안 켜면 관리자인 조장은 규칙을 건너뛸 수 있어요.)
6. 맨 아래 **Create**.

- 무료 계정에서는 **공개(Public) 저장소**에서만 이 규칙을 쓸 수 있어요. (그래서 Step 7에서 Public으로 만들었어요.)
- 이제 조장을 포함해 누구든 실수로 `main`에 직접 push 하면 **거절**되고, PR을 거쳐야 해요. (그래서 시작 파일 push(Step 7)를 **규칙을 켜기 전에** 했어요.)
- 조장의 PR도 **다른 조원의 승인**을 받아야 머지할 수 있어요.
- GitHub 화면에 **Rulesets**(규칙 묶음)라는 더 새로운 방식도 보일 수 있어요. 오늘은 classic 규칙으로 개념만 익힙니다.

### ✍️ 따라 하기 — Step 9. 이슈로 할 일 나누고 보드에 올리기

⏱ 훈련생 실습 9분

**① 이슈 만들기 (조장, 조원 수만큼)**
1. 저장소 위쪽 **Issues** 탭 → **New issue**.
2. **Title**: `민지 소개 페이지 만들기` / 본문: 아래처럼 할 일을 체크박스로.
```markdown
- [ ] about-minji.html 만들기 (about-template.html 복사)
- [ ] 이름, 희망 직무, 한 줄 소개 채우기
- [ ] index.html 메뉴에 내 링크 추가
```
3. 담당자(**Assignees**) 항목에서 담당 조원을 고르고 **Create** 또는 **Submit new issue** 버튼을 누릅니다. (화면에 따라 둘 중 하나로 보여요.)
4. 만들어진 이슈 제목 옆의 **번호**(`#1`, `#2` …)를 조원에게 알려 줍니다. PR에서 씁니다.

**② Projects 보드 만들기 (조장)**
1. 오른쪽 위 프로필 사진 → **Your profile** → 위쪽 **Projects** 탭 → **New project**.
2. **Board** 를 고르고, **Project name** 에 `team-site 작업판` → **Create project**.
3. 보드 칸 맨 아래 **+ 입력줄**에 이슈 주소(브라우저 주소창의 `https://github.com/조장아이디/team-site/issues/1`)를 붙여 넣고 `Enter`. 이슈마다 반복합니다.
4. **보드를 저장소에 연결**: `team-site` 저장소 위쪽 **Projects** 탭 → **Link a project** → 방금 만든 `team-site 작업판` 을 검색해 클릭. 이제 저장소에서도 보드로 바로 갈 수 있어요.
5. **조원에게 편집 권한 주기**: 보드 화면 오른쪽 위 **…**(More options) → **Settings** → **Manage access** → **Invite collaborators** 에서 조원 아이디를 검색 → 역할 **Write** → **Invite**. 조원 수만큼 반복합니다. (이걸 안 하면 조원은 보드를 못 보거나, 봐도 카드를 옮길 수 없어요.)
6. 카드는 끌어서 칸을 옮길 수 있어요. 작업을 시작하면 담당자가 자기 카드를 진행 중 칸으로 옮기세요.

> ⚠️ Projects 메뉴 이름과 위치는 **GitHub 화면에 따라 다를 수 있어요.** 위 이름이 안 보이면 비슷한 이름의 메뉴를 찾아보고, 그래도 없으면 강사에게 물어보세요.

> 💡 보드는 Figma의 **FigJam 포스트잇 칸반**과 같아요. 누가 무엇을 하고 있는지 한눈에 보여서, 내일부터 매일 아침 스탠드업 때 이 보드를 봅니다.
> 기본 자동화가 켜져 있으면 PR이 머지되어 이슈가 닫힐 때 카드가 `Done` 칸으로 옮겨지기도 해요. 안 옮겨지면 손으로 옮기면 돼요.

---

## 6. 내 페이지를 Pull Request로 합치기 (조원 모두)

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 7분 · 훈련생 실습 총 36분 (합계 43분)

### ✍️ 따라 치기 — Step 10. 내 브랜치에서 페이지 만들고 올리기

⏱ 훈련생 실습 13분

**① 팀 저장소 내려받기** — 조장은 Step 7의 폴더를 그대로 쓰고 ②로 넘어가요. 조원은 Day 10 Step 6과 같은 방법으로 받습니다.
- 지금 VS Code 터미널은 `branch-practice` 안에 있을 거예요. **저장소 안에서 clone 하면 안 되니** 먼저 바탕화면(또는 `C:\dev` 같은 내 작업 폴더)으로 나갑니다.
```bash
cd ~/Desktop
git clone https://github.com/조장아이디/team-site.git
cd team-site
```
(`cd ~/Desktop` 이 실패하거나 다른 작업 폴더를 쓴다면, 탐색기 주소창에서 경로를 복사해 `cd "붙여넣은경로"`.)

VS Code **File → Open Folder…** 로 방금 생긴 `team-site` 를 엽니다. 새 터미널의 프롬프트가 `...\team-site>` 로 끝나는지 확인하세요.

**② 내 브랜치 만들기** — 이름은 4절 규칙대로, `minji` 자리에 **내 이름(영어)**.
```bash
git switch -c feature/about-minji
```

**③ 내 페이지 만들기** — 탐색기에서 `about-template.html` 을 복사해 `about-minji.html` 로 이름을 바꾸고, `이름`·`희망 직무`·`한 줄 소개` 부분을 내 정보로 고쳐 저장합니다.

**④ 메뉴에 내 링크 추가** — `index.html` 의 `<!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->` **바로 아래 줄에** 칩니다.
```html
        <li><a href="index.html">홈</a></li>
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
        <li><a href="about-minji.html">민지</a></li>   <!-- ← 새로 추가 -->
      </ul>
```
Live Server로 `index.html` 을 열어 메뉴의 내 이름을 누르면 내 페이지로 가는지 확인하세요.

**⑤ 커밋하고 내 브랜치를 올리기**
```bash
git add .
git commit -m "feat: 민지 소개 페이지 추가"
git push -u origin feature/about-minji
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
To https://github.com/조장아이디/team-site.git
 * [new branch]      feature/about-minji -> feature/about-minji
branch 'feature/about-minji' set up to track 'origin/feature/about-minji'.
```
(`remote:` 로 시작하는 안내 줄이 함께 나올 수 있어요.) `main` 이 아니라 **내 브랜치**가 GitHub에 새로 올라갔어요.

### 💥 일부러 틀려 보기 — `-u origin 브랜치` 없이 push

⏱ 훈련생 실습 4분

새 브랜치에서 처음 push 할 때 `git push` 만 치면:
```
fatal: The current branch feature/about-minji has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin feature/about-minji
```
"이 브랜치는 GitHub 쪽 짝꿍이 아직 없어요." 안내대로 치면 됩니다(`--set-upstream` 은 `-u` 의 긴 이름).

---

### ✍️ 따라 하기 — Step 11. Pull Request 만들기

⏱ 훈련생 실습 10분

1. GitHub 저장소 페이지를 새로고침하면 파일 목록 위에 노란 띠와 **Compare & pull request** 버튼이 보여요. 누릅니다. (안 보이면 **Branch** 메뉴에서 내 브랜치를 고른 뒤 찾아보세요.)
2. 위쪽 **base** 가 `main`, **compare** 가 `feature/about-minji` 인지 확인합니다. ("compare를 base에 합친다"는 뜻)
3. 제목: `feat: 민지 소개 페이지 추가`
4. 본문(직접 치기):
```markdown
## 한 일
- about-minji.html 추가 (이름, 희망 직무, 한 줄 소개)
- index.html 메뉴에 민지 링크 추가

## 확인한 것
- [x] Live Server에서 메뉴 → 내 페이지 이동 확인

Closes #2
```
5. **Create pull request** 를 누릅니다.
6. 오른쪽 **Reviewers** 를 눌러 리뷰해 줄 조원 한 명을 고릅니다.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 무엇 | 뜻 |
|---|---|
| base | 합쳐 **받을** 브랜치 (`main`) |
| compare | 합칠 **내** 브랜치 |
| `Closes #2` | 이 PR이 `main`에 머지되면 **이슈 #2를 자동으로 닫아** 줘요. `Fixes #2`, `Resolves #2` 도 같아요. (`#2` 는 내 이슈 번호로!) |
| Reviewers | 리뷰를 부탁할 사람 |

> 🔗 **PR에 Figma 시안 링크 붙이기** — 팀 프로젝트(R06 팀 리허설·프로젝트 1·2)에서는 PR과 이슈에 **"이 작업의 시안은 여기"** 라는 Figma 링크를 꼭 넣어요. 리뷰어가 시안과 결과를 나란히 비교할 수 있거든요.
> - 링크 복사: Figma에서 **프레임을 선택한 채로** 오른쪽 위 **Share** → **Copy link**. 프레임을 선택하고 복사한 링크는 열었을 때 그 프레임으로 바로 가요. (다른 프레임 안에 든 프레임이면 그 프레임을 감싼 **부모 프레임**으로 가요 — Figma 공식 도움말)
> - 오늘 연습: F01~F08에서 만든 `my-shop-design` 파일의 `Screens` 페이지에서 프레임 하나(예: `list-mobile`)를 골라 링크를 복사하고, 방금 만든 PR 본문(첫 글) 오른쪽 위 **…** → **Edit** 을 누르고, 맨 아래에 `참고 시안: (붙여 넣은 링크)` 한 줄을 넣은 뒤 **Update comment** 를 누르세요. (버튼 모양·이름은 GitHub 화면에 따라 조금 다를 수 있어요.) 링크를 눌러 Figma가 그 프레임으로 열리면 성공!
> - 링크를 받은 사람이 Figma 파일을 볼 수 있어야 해요. 링크를 열었는데 볼 수 없다고 나오면, 파일 주인이 **Share** 창에서 누가 볼 수 있는지(**Who has access**) 설정을 확인하세요.

---

### ✍️ 따라 하기 — Step 12. 리뷰하고 머지하기

⏱ 훈련생 실습 7분

**① 리뷰하기 (리뷰를 부탁받은 조원)**
1. 저장소 **Pull requests** 탭 → 조원의 PR을 엽니다.
2. **Files changed** 탭에서 바뀐 내용을 봅니다. 초록 `+` 줄이 추가된 줄이에요.
3. 의견을 남길 줄의 줄 번호에 마우스를 올리면 파란 **+** 아이콘이 나와요. 눌러서 의견을 쓰고 **Start a review**. (예: "직무 소개 문구 좋아요! 👍" / "링크 글자를 이름 전체로 쓰면 어떨까요?")
4. 다 봤으면 **Review changes** → 셋 중 하나를 고르고 **Submit review**.

| 선택 | 언제 |
|---|---|
| **Comment** | 의견만 남길 때 (승인도 거절도 아님) |
| **Approve** | "합쳐도 좋아요" 승인 |
| **Request changes** | "이건 고친 뒤에 합쳐요" (고칠 점을 꼭 적기) |

> 💡 **좋은 리뷰 매너**: 사람이 아니라 **코드**에 대해 말하기, 이유를 함께 쓰기, 잘한 점도 쓰기. Figma 코멘트로 시안 피드백하던 것과 같아요.

**② 고칠 점이 있으면 (PR을 올린 사람)** — 같은 브랜치에서 고치고 커밋·`git push` 하면 **PR에 자동으로 추가**돼요. 새 PR을 만들 필요가 없어요.

**③ 머지하기 (PR을 올린 사람, 승인을 받은 뒤)**
1. PR 화면 아래쪽의 **Merge pull request** → **Confirm merge**.
2. 머지 뒤 브랜치를 지우는 버튼(Delete branch)이 나오면 눌러 GitHub 쪽 내 브랜치를 지웁니다. (선택)
3. **Issues** 탭에서 `Closes #2` 로 연결한 이슈가 닫혔는지 확인합니다.

> ⚠️ 머지 버튼 옆 화살표에는 **Squash and merge**, **Rebase and merge** 같은 다른 방식도 있어요. 오늘은 기본 **Create a merge commit**(= Merge pull request)만 씁니다.

---

## 7. PR 충돌 해결하기 — 협업에서 진짜로 만나는 충돌

> ⏱ [둘째 날 1~2교시] 강사 설명 총 5분 · 훈련생 실습 총 45분 (합계 50분)

### 개념 이해

⏱ 강사 설명 5분

조원 모두 `index.html` 의 **같은 줄(주석 바로 아래)** 에 링크를 추가했죠? 그래서 **첫 PR은 깨끗이 합쳐지지만, 그다음 PR들은 충돌**이 나요. 일부러 이렇게 설계했어요.

GitHub PR 화면 아래쪽에 충돌이 있다는 안내가 나오고 **Merge pull request** 버튼이 **눌리지 않아요.** 해결 방법은 두 가지예요.

| 방법 | 언제 |
|---|---|
| A. 내 컴퓨터에서 해결 (오늘 기본) | 언제나 가능. 팀 프로젝트(R06 팀 리허설·프로젝트 1·2)에서도 이 방법을 주로 씀 |
| B. GitHub 웹의 **Resolve conflicts** 버튼 | 오늘 같은 **간단한 줄 충돌**일 때만. 버튼이 회색(비활성)이면 A로 |

### ✍️ 따라 치기 — Step 13. PR 충돌 해결하기

⏱ 훈련생 실습 35분

**내 PR에 충돌이 난 사람**이 합니다. 생각은 1~2절과 같아요: **최신 `main`을 내 브랜치로 합쳐 와서**, 충돌을 고치고, 다시 올립니다.

**① 최신 main 받아 오기**
```bash
git switch main
git pull
```
```
Switched to branch 'main'
...
Updating c4b8b21..642932f
Fast-forward
 about-minji.html | 27 +++++++++++++++++++++++++++
 index.html       |  1 +
 2 files changed, 28 insertions(+)
 create mode 100644 about-minji.html
```
먼저 머지된 조원의 페이지가 내려왔어요.

**② 내 브랜치로 돌아가 main을 합치기**
```bash
git switch feature/about-junho
git merge main
```
```
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```
> 💡 **충돌 없이 합쳐지는 경우**도 있어요(내 PR이 다른 파일만 고쳤을 때). 그때는 VS Code에 **`MERGE_MSG` 탭**이 열릴 수 있어요. 첫 줄 `Merge branch 'main' into ...` 가 합치기 커밋 메시지예요. **수정 없이 탭을 닫으면 진행돼요.** 그 뒤 `Merge made by the 'ort' strategy.` 가 나오면 ③은 건너뛰고 `git push` 만 하면 됩니다.

**③ 충돌 고치기** — `index.html` 을 열면:
```html
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
<<<<<<< HEAD
        <li><a href="about-junho.html">준호</a></li>
=======
        <li><a href="about-minji.html">민지</a></li>
>>>>>>> main
      </ul>
```
이번엔 **둘 다 필요**해요(팀원 링크도, 내 링크도). 규칙은 하나예요: **표시 세 줄을 지우고, `=======` 아래(main 쪽)의 모든 줄 + 내 줄을 남깁니다.** 순서는 먼저 합쳐진 사람이 위로.
```html
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
        <li><a href="about-minji.html">민지</a></li>
        <li><a href="about-junho.html">준호</a></li>
      </ul>
```
> ⚠️ 여기서 **Accept Current Change**(내 것만)를 누르면 **팀원의 링크가 사라져요.** 협업 충돌에서 가장 흔한 사고예요. 남의 작업을 지우지 않았는지 꼭 확인!

**세 번째로 합치는 사람이라면?** 이미 두 명이 머지된 뒤라 `main` 쪽에 링크가 **두 줄** 있어요.
```html
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
<<<<<<< HEAD
        <li><a href="about-sora.html">소라</a></li>
=======
        <li><a href="about-minji.html">민지</a></li>
        <li><a href="about-junho.html">준호</a></li>
>>>>>>> main
      </ul>
```
같은 규칙대로 `=======` 아래 **두 줄 모두** + 내 줄을 남깁니다.
```html
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
        <li><a href="about-minji.html">민지</a></li>
        <li><a href="about-junho.html">준호</a></li>
        <li><a href="about-sora.html">소라</a></li>
      </ul>
```
네 번째, 다섯 번째 사람도 똑같아요. `=======` 아래 줄 수만 늘어날 뿐이에요.

**④ 확인 → 커밋 → push**
Live Server로 열어 메뉴의 링크가 **모두** 동작하는지 확인한 뒤:
```bash
git add index.html
git commit -m "fix: main 반영하며 메뉴 링크 충돌 해결"
git push
```
```
To https://github.com/조장아이디/team-site.git
   a337ad5..3265e42  feature/about-junho -> feature/about-junho
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

GitHub의 내 PR 화면을 새로고침하면 충돌 안내가 사라지고 **Merge pull request** 버튼이 다시 눌려요. (보호 규칙 때문에 승인이 필요하면 리뷰를 받은 뒤 머지.)

> 💡 **방법 B (웹)**: PR 아래쪽 **Resolve conflicts** → 편집 화면에서 위와 똑같이 고치고 표시를 지움 → **Mark as resolved** → **Commit merge**. 웹에서 고친 뒤에는 내 컴퓨터에서 `git pull` 로 받아 두세요.

### ✍️ 따라 치기 — Step 14. 끝난 뒤 main 최신으로 맞추기

⏱ 훈련생 실습 7분

**모든 PR이 머지된 뒤**, 조원 모두 칩니다.
```bash
git switch main
git pull
git log --oneline --graph
```
`index.html` 메뉴에 **조원 전원의 링크**가 보이고, 그래프에 여러 갈래가 합쳐진 모양이 보이면 오늘 실습 완료! 🎉
다 쓴 내 브랜치는 `git branch -d feature/about-minji` 로 지웁니다.

> 💡 **협업 황금 규칙**: 새 작업은 **항상 최신 `main` 에서** 브랜치를 만들어 시작하세요. `git switch main` → `git pull` → `git switch -c 새브랜치`. 낡은 `main` 에서 시작할수록 충돌이 커져요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 103분

### 기본 과제 — `exercises/exercise.md` (조별)

⏱ 훈련생 실습 65분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

TODO 6개, 할 일 요약(순서 같음):
1. 조장: `team-site` 저장소 만들기, 시작 파일 push, 조원 초대, `main` 보호 규칙 켜기
2. 조장: 조원 수만큼 이슈 만들기(담당자 지정), Projects 보드에 올리기
3. 조원: clone → `feature/about-내이름` 브랜치 → 내 페이지 + 메뉴 링크 → 커밋(규칙대로) → push
4. 조원: PR 만들기(`Closes #번호` 포함), 리뷰어 지정 / 서로 리뷰 1개 이상(Approve 또는 Request changes)
5. 순서대로 머지하고, 충돌이 난 사람은 Step 13으로 해결한 뒤 머지
6. 모두 `main` 최신으로 맞추고, 메뉴에서 조원 전원 페이지로 이동되는지 확인 + 보드 카드가 모두 완료 칸인지 확인

### 도전 과제 — `exercises/challenge.md`

⏱ 훈련생 실습 18분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

**"공통 파일(style.css) 동시 수정 충돌"** — 두 명이 `style.css` 의 같은 규칙(`.menu a` 의 색)을 서로 다르게 바꾸는 PR을 올리고, 디자이너답게 **둘 중 하나를 고르는 근거**를 PR 댓글로 합의한 뒤 해결해 보세요. 힌트는 파일 안에 있어요.

정답 예시는 `solutions/` 폴더에 있어요(`solutions/team-site/` = 조원 2명이 합친 뒤 최종 파일 예시).

### 🤖 AI 실무 — PR 설명 초안과 리뷰 댓글 다듬기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **3단계 · AI로 협업 문서 쓰기** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 협업 보조 | **PR 양식**을 채우고 리뷰를 정중하게 |

1. **맥락 주기**: `git diff` 요약과 이슈 번호를 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 변경으로 PR 설명을 우리 양식(무엇·왜·확인 방법·AI 도움)으로 써 줘. diff에 없는 내용은 쓰지 마.
[diff 요약]
```

3. **검증**: PR 설명의 "확인 방법"을 **직접 해 보고**, "AI 도움" 칸에 무엇을 맡겼는지 적어요.
4. **기록**: PR "AI 도움" 칸에 맡긴 것·고친 것을 적어요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `fatal: invalid reference: feature/xxx` | 없는 브랜치로 switch (오타 또는 `-c` 빠짐) | `git branch` 로 이름 확인, 새로 만들 땐 `-c` |
| `fatal: a branch named 'xxx' already exists` | 이미 있는 이름으로 `-c` | `-c` 빼고 `git switch xxx` |
| `error: Your local changes to the following files would be overwritten by checkout:` … `Please commit your changes or stash them before you switch branches.` / `Aborting` | 커밋 안 한 변경이 있는데 브랜치를 옮기려 함. `Aborting` = "옮기기를 취소했어요"(아무것도 바뀌지 않음). `stash`(스태시)는 "변경을 잠시 서랍에 넣어 두기" 기능인데 오늘은 쓰지 않아요 | 먼저 `git add .` → `git commit` 후 switch |
| `CONFLICT (content): Merge conflict in index.html` | 같은 곳을 양쪽이 다르게 고침 | Step 6 / Step 13 |
| `error: Committing is not possible because you have unmerged files.` | 충돌을 해결하지 않고 커밋 | 파일 고치기 → `git add` → `git commit` |
| 웹 화면에 `<<<<<<< HEAD` 글자가 보임 | 충돌 표시를 안 지우고 커밋함 | 표시 지우고 다시 커밋·push |
| `error: The branch 'xxx' is not fully merged.` | 아직 `main`에 합치지 않은 브랜치를 `-d` 로 지우려 함 | 먼저 합치기. 정말 버릴 브랜치면 안내대로 `git branch -D xxx` (작업이 사라지니 신중히) |
| `fatal: The current branch xxx has no upstream branch.` | 새 브랜치 첫 push에 `-u origin 브랜치` 빠짐 | `git push -u origin xxx` |
| `main` 에 push 했더니 `rejected` 와 보호된 브랜치라는 안내 | Step 8 보호 규칙 (정상 동작!) | 브랜치를 만들어 PR로 |
| 초대받았는데 push 권한 오류 | 초대를 **수락**하지 않음 | 메일의 초대 수락 → 다시 push |
| PR 화면에 **Merge pull request** 가 눌리지 않음 | ① 충돌 ② 보호 규칙의 승인(Approve) 부족 | ① Step 13 ② 리뷰 요청 |
| 머지했는데 이슈가 안 닫힘 | 본문에 `Closes #번호` 가 없거나 번호 오타, 또는 `main` 이 아닌 브랜치로 머지 | 이슈를 손으로 닫고, 다음 PR부터 본문 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `git switch -c` / `git switch` / `git branch` 로 브랜치를 만들고 오갈 수 있다
- [ ] `git merge` 는 "**지금 브랜치로** 가져와 합친다"는 방향을 안다
- [ ] 충돌 표시 세 줄의 뜻을 설명하고, 지운 뒤 `git add` → `git commit` 으로 해결할 수 있다
- [ ] 브랜치 이름(`feature/…`)과 커밋 메시지(`feat: …`) 규칙대로 쓸 수 있다
- [ ] PR을 만들고, `Closes #번호` 로 이슈와 연결할 수 있다
- [ ] 팀원 PR에 Comment / Approve / Request changes 중 하나로 리뷰를 남길 수 있다
- [ ] `main` 보호 규칙이 왜 필요한지 설명할 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

오늘은 저장소가 두 개예요.

**① `branch-practice` (혼자 연습한 것)** — VS Code로 `branch-practice` 폴더를 열고:
```bash
git switch main
git status
git add .
git commit -m "docs: Day 27 브랜치·충돌 연습 마무리"
git log --oneline --graph
```
(`nothing to commit, working tree clean` 이면 이미 다 커밋된 상태예요. 이 저장소는 GitHub에 올리지 않아도 돼요.)

**② `team-site` (팀 저장소)** — 오늘부터 팀 저장소의 `main` 에는 **직접 커밋하지 않아요.** 내 작업이 모두 PR로 머지됐는지 확인하고 최신으로 맞춥니다.
```bash
git switch main
git pull
git status
```
- `Your branch is up to date with 'origin/main'.` 과 `nothing to commit, working tree clean` 이 보이면 끝.
- 아직 머지 안 된 작업이 있다면 **내 브랜치에서** `git add .` → `git commit -m "feat: ..."` → `git push` 한 뒤 PR에서 리뷰를 받으세요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

Git 단원 끝! 다음 시간(Day 11)부터는 **React**로 화면을 **컴포넌트**(Figma 컴포넌트처럼 재사용하는 조각) 단위로 만들어요. JS 단원 Day 08에서 `render()`를 직접 불러 다시 그리던 일을 React가 대신해 줘요.
React 실습도 매 회차 **커밋 → push** 로 제출하고, 커밋 메시지에는 오늘 정한 이름표(`feat:`, `fix:` …)를 붙여요. 오늘 익힌 `main 최신화 → 브랜치 → PR → 리뷰 → 머지` 흐름은 React 실습 회차와 R06 팀 리허설·프로젝트 1·2에서 다시 매일 쓰게 돼요. 충돌이 나도 당황하지 말고, 표시 세 줄부터 찾으세요.
