# Day 10. GitHub — 내 기록을 인터넷에 올리고, 웹사이트로 배포하기

> 📅 과정 93~94일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 95분 · 훈련생 실습 총 305분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 어제 만든 Git 기록은 **내 컴퓨터 안의 Figma 로컬 파일** 같아요. 오늘은 그걸 **클라우드(GitHub)** 에 올려 어디서든 열고,
> Day 08 상품 카드 앱을 **누구나 들어올 수 있는 웹 주소**로 배포합니다.

> ✍️ **오늘의 약속**: 명령과 README 내용은 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/steps.md` 의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] GitHub에 저장소를 만들고, 내 `js-practice` 기록을 `push`로 올릴 수 있다.
- [ ] GitHub에서 고친 내용을 `pull`로 받고, 다른 폴더에 `clone`으로 내려받을 수 있다.
- [ ] README.md를 마크다운으로 쓰고, GitHub Pages로 Day 08 앱을 배포해 주소를 친구에게 보낼 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| GitHub (깃허브) | Git 저장소를 인터넷에 올려 두는 서비스. Git = 기록 도구, GitHub = 기록을 올려 두는 **클라우드** |
| 로컬 저장소 (Local) | 내 컴퓨터에 있는 저장소 (어제 만든 `js-practice`) |
| 원격 저장소 (Remote, 리모트) | 인터넷(GitHub)에 있는 저장소 |
| `origin` (오리진) | 원격 저장소에 붙이는 **별명**. "내 GitHub 저장소"를 매번 긴 주소로 부르지 않으려고 쓴다 |
| `push` (푸시) | 내 커밋을 원격 저장소로 **올리기** |
| `pull` (풀) | 원격 저장소의 새 커밋을 내 컴퓨터로 **받아 합치기** |
| `clone` (클론) | 원격 저장소를 통째로 **복제해 내려받기** (기록까지 전부) |
| URL (유알엘) | 인터넷 주소. 예: `https://github.com/아이디/js-practice.git` |
| HTTPS (에이치티티피에스) | 웹 주소처럼 `https://` 로 시작하는 연결 방식. 브라우저 로그인으로 인증한다. **오늘은 이것만 씀** |
| SSH (에스에스에이치) | 내 컴퓨터에 만든 열쇠 파일로 인증하는 다른 연결 방식. 주소가 `git@github.com:` 으로 시작. 오늘은 쓰지 않음 |
| noreply 이메일 | GitHub가 만들어 주는 **비공개용 이메일 주소**. 커밋에 내 진짜 이메일 대신 찍힌다 |
| 인증 (Authentication) | "이 사람이 정말 저장소 주인인가?" 확인하는 로그인 절차 |
| Git Credential Manager (GCM) | Git이 GitHub 로그인 정보를 **안전하게 기억**하게 해 주는 도우미. Windows용 Git에 함께 들어 있다 |
| 개인 액세스 토큰 (Personal access token) | 비밀번호 대신 쓰는 긴 문자열 열쇠. GCM을 쓰면 보통 직접 다룰 일이 없다 |
| 마크다운 (Markdown) | `#`, `-`, `**` 같은 기호로 제목·목록·굵게를 표시하는 간단한 글쓰기 문법. `.md` 파일 |
| README.md (리드미) | 저장소 첫 화면에 보이는 **소개 글** 파일 |
| GitHub Pages (깃허브 페이지스) | 저장소의 HTML 파일을 **웹사이트로 무료 공개**해 주는 GitHub 기능 |
| 배포 (Deploy, 디플로이) | 내가 만든 사이트를 다른 사람도 접속할 수 있게 인터넷에 올리는 것 |
| 공개 / 비공개 (Public / Private) | 저장소를 누구나 볼 수 있는지 / 나와 초대한 사람만 볼 수 있는지 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 9분 (합계 13분)

0. 오늘 자료는 `02-git/day10-github/` 안에 있어요. `examples/`(완성본 명령·README 예시), `exercises/`(실습 안내)를 씁니다.
1. 어제 만든 **`js-practice`** 폴더를 VS Code **File → Open Folder…** 로 엽니다.
2. **Terminal → New Terminal** 로 터미널을 열고 아래를 쳐서 어제 상태를 확인합니다.

```bash
git status
git log --oneline
```
`nothing to commit, working tree clean` 과 어제 커밋 목록이 보이면 준비 끝이에요. (바뀐 파일이 남아 있으면 `git add .` → `git commit -m "..."` 로 먼저 커밋하세요.)

3. `js-practice` 안에 Day 08 상품 카드 앱 폴더(`js-day08`)가 이렇게 들어 있는지 확인합니다. (오늘 7절에서 배포할 앱이에요.)

```
js-practice/
└─ js-day08/
   ├─ index.html
   ├─ main.js
   ├─ utils.js
   ├─ style.css
   ├─ images/          ← 상품 사진 8장 (shirt.jpg 등)
   └─ data/
      └─ products.json
```
**`index.html` 이 `js-day08` 바로 안에** 있어야 배포 주소가 바로 열려요. `images` 폴더도 같이 커밋·push 해야 배포한 화면에 사진이 나와요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. GitHub 저장소 만들기

> ⏱ [첫날 1~2교시] 강사 설명 총 9분 · 훈련생 실습 총 21분 (합계 30분)

### 개념 이해

⏱ 강사 설명 6분

Git과 GitHub는 **다른 것**이에요.

| | Git | GitHub |
|---|---|---|
| 무엇 | 기록 도구 (프로그램) | 기록을 올려 두는 웹 서비스 |
| 어디 | 내 컴퓨터 | 인터넷 |
| 비유 | Figma 데스크톱 앱의 버전 기록 | Figma 클라우드 + 팀 공유 |
| 없으면? | 기록 자체를 못 남김 | 기록은 남지만 내 PC에만 있음 |

### 가입은 어제 했어요

⏱ 강사 설명 3분

GitHub 가입과 비공개 이메일(noreply) 설정은 **Day 09 필수 준비**에서 미리 했어요. 아직 못 했다면 Day 09 README의 "필수 준비"와 Step 2를 먼저 하세요. 오늘은 https://github.com 에 **로그인**만 해 두면 됩니다.

### ✍️ 따라 치기 — 필수 준비 A. 커밋 이메일 확인하기

⏱ 훈련생 실습 11분

**첫 push 전에 반드시** 확인합니다. push 하면 모든 커밋의 이메일이 공개되기 때문이에요. `js-practice` 터미널에서 칩니다.
```bash
git config user.email
git log --format="%h %ae %s"
```
```
12345678+minji-kim@users.noreply.github.com
9d8e7f6 12345678+minji-kim@users.noreply.github.com Day 09: Git 저장소 만들기와 .gitignore 실습
5b4c3d2 12345678+minji-kim@users.noreply.github.com .gitignore에 로그 파일 제외 추가
...
```
| 코드 | 뜻 |
|---|---|
| `git config user.email` | 지금 설정된 커밋 이메일 |
| `git log --format="%h %ae %s"` | 커밋마다 `해시 작성자이메일 메시지` 를 한 줄로. `%ae` = author email(작성자 이메일) |

- 첫 줄과 **모든 커밋 줄**이 `@users.noreply.github.com` 으로 끝나면 통과예요.
- ⚠️ **진짜 이메일(네이버·Gmail 등)이 한 줄이라도 보이면 push 하지 말고 강사를 부르세요.** 이미 만든 커밋의 이메일을 바꾸는 작업은 강사와 함께 합니다.

### ✍️ 따라 하기 — Step 1. GitHub에 빈 저장소 만들기

⏱ 훈련생 실습 7분

1. GitHub 어느 화면에서든 오른쪽 위 **+** 아이콘(Create something new) → **New repository** 를 누릅니다.
2. **Owner**: 내 아이디 그대로.
3. **Repository name**: `js-practice` (로컬 폴더 이름과 같게. 영문·숫자·`-`·`_`·`.`만 쓸 수 있어요)
4. Description(설명, 선택): `UIUX 과정 JavaScript 실습 모음`
5. 공개 범위: **Public** (오늘 GitHub Pages 무료 배포는 공개 저장소에서만 돼요)
6. ⚠️ **README, .gitignore, license 추가 옵션은 모두 켜지 마세요.** (이미 내 컴퓨터에 기록이 있어서, GitHub 쪽에 파일을 만들면 첫 push가 거절돼요. 6절 "일부러 틀려 보기"에서 이유를 봅니다.)
7. **Create repository** 를 누릅니다.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

**Quick setup** 이라는 안내 화면이 나오고, 가운데에 이런 주소가 보여요.

```
https://github.com/아이디/js-practice.git
```
주소 옆 **복사 아이콘**을 눌러 복사해 두세요. (HTTPS가 선택되어 있는지 확인. SSH는 오늘 쓰지 않아요.)

---

## 2. 원격 저장소 연결하고 올리기 (remote, push)

> ⏱ [첫날 2~3교시] 강사 설명 총 18분 · 훈련생 실습 총 37분 (합계 55분)

### 개념 이해

⏱ 강사 설명 3분

`origin`은 **즐겨찾기 이름**이에요. 긴 GitHub 주소를 매번 치는 대신, 한 번 `origin`이라고 등록해 두고 그 이름으로 부릅니다.

```
 내 컴퓨터 (로컬)                                  GitHub (원격, 별명: origin)
 js-practice  ──── git push (올리기) ────▶        아이디/js-practice
              ◀─── git pull (받기) ──────
```

### ✍️ 따라 치기 — Step 2. 원격 저장소 연결하기

⏱ 훈련생 실습 7분

`js-practice` 터미널에서, 복사한 주소를 붙여 넣어 칩니다. (주소는 **내 것**으로! 이 줄만은 붙여 넣어도 돼요 — 주소 오타를 막기 위해서예요.)

```bash
git remote add origin https://github.com/아이디/js-practice.git
git remote -v
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
origin	https://github.com/아이디/js-practice.git (fetch)
origin	https://github.com/아이디/js-practice.git (push)
```
`fetch`(받아 올 때)와 `push`(올릴 때) 둘 다 같은 주소면 성공이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 🤔 `-v` 를 빼고 `git remote` 만 치면 무엇이 나올까요? 예상하고 쳐 보세요. (정답: 별명만 한 줄 `origin`)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `git remote add` | 원격 저장소를 **추가(등록)** |
| `origin` | 붙일 별명. 관례상 첫 원격 저장소는 `origin` |
| `https://...git` | 원격 저장소 주소 |
| `git remote -v` | 등록된 원격 저장소 목록 보기 (`-v` = verbose, 자세히) |

---

### ✍️ 따라 치기 — 필수 준비 B. 올리기 전 개인정보 점검

⏱ 훈련생 실습 9분

push 하면 **모든 파일과 기록이 공개**돼요. 올리기 전에 Day 01~08 실습 파일에 개인정보가 없는지 확인합니다.

1. VS Code에서 `Ctrl + Shift + F` (Mac `Cmd + Shift + F`) 로 **전체 검색**을 엽니다.
2. `010`, `@`, `주소`, `password`, `비밀번호` 를 하나씩 검색해 봅니다. Day 01 자기소개 과제처럼 **내 정보를 적은 곳**도 직접 열어 확인하세요.
3. 진짜 전화번호·집 주소·실제 이메일·비밀번호가 보이면 **가짜 값으로 바꾸거나 지우고** 저장합니다. (이름 정도는 남겨도 돼요.)
4. 고친 것이 있으면 커밋합니다.
```bash
git add .
git commit -m "공개 전 개인정보 삭제"
```
> ⚠️ 이렇게 지워도 **예전 커밋 안에는** 그 내용이 남아요. 지운 것이 **진짜 전화번호·주소·비밀번호**였다면 push 하지 말고 강사를 부르세요(기록에서 지우는 작업을 함께 해요). 고친 것이 없으면 4번은 건너뜁니다.

> 💡 Day 09 도전 과제에서 연습으로 커밋한 가짜 `password.txt` 는 **연습용 가짜 값**이라 올라가도 괜찮아요. 하지만 진짜 비밀번호는 한 번 커밋하면 파일을 지워도 기록에 남으니, **절대 커밋하지 않아요.**

### ✍️ 따라 치기 — Step 3. 처음으로 올리기

⏱ 훈련생 실습 8분

필수 준비 A·B를 마쳤는지 다시 확인하고 칩니다.
```bash
git push -u origin main
```

**처음 한 번은 로그인 창이 나옵니다.**
- **Windows**: Git for Windows에 함께 설치된 **Git Credential Manager** 가 GitHub 로그인 창을 띄우고, **브라우저로 로그인**하도록 안내해요. 브라우저에서 GitHub에 로그인하고, 권한 승인(Authorize) 화면이 나오면 승인합니다. 2단계 인증을 켜 두었다면 그것도 마칩니다.
- 한 번 로그인하면 Windows **자격 증명 관리자**(Credential Manager)에 저장되어 다음부터는 묻지 않아요.

> 🍎 **Mac**: Git Credential Manager를 Homebrew로 설치하면 같은 방식(브라우저 로그인)이 됩니다.
> ```bash
> brew install --cask git-credential-manager
> ```
> 또는 GitHub CLI를 설치한 뒤 `gh auth login` 을 실행하고, 질문에 **HTTPS** 와 **Y**(Git 인증에 GitHub 자격 증명 사용)를 고르는 방법도 공식 안내에 있어요. 로그인 정보는 macOS **키체인**에 저장됩니다.

> ⚠️ 터미널이 `Username`·`Password` 를 직접 물으면, **GitHub 계정 비밀번호는 통하지 않아요.** GitHub는 비밀번호로 Git 인증하는 방식을 없앴어요. 이럴 땐 강사에게 알려 주세요(GCM 설치 확인 또는 개인 액세스 토큰 발급이 필요).

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
Enumerating objects: 29, done.
Counting objects: 100% (29/29), done.
Delta compression using up to 16 threads
Compressing objects: 100% (20/20), done.
Writing objects: 100% (29/29), 2.50 KiB | 54.00 KiB/s, done.
Total 29 (delta 6), reused 0 (delta 0), pack-reused 0
To https://github.com/아이디/js-practice.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```
- 숫자는 내 파일 수에 따라 달라요. `remote:` 로 시작하는 줄이 몇 줄 더 보일 수도 있어요.
- `* [new branch] main -> main` = "내 `main`을 GitHub에 새 `main`으로 올렸어요".
- 브라우저에서 GitHub 저장소 페이지를 **새로고침**하면 `js-day01` … 폴더와 커밋 기록이 보여요! 🎉

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `git push` | 올리기 |
| `origin` | 어디로? → 별명이 `origin`인 원격 저장소로 |
| `main` | 무엇을? → 내 `main` 브랜치를 |
| `-u` | "앞으로 `main`은 `origin`의 `main`과 짝꿍"으로 기억(upstream 설정). **처음 한 번만** 붙이면, 다음부터는 `git push` 만 쳐도 돼요 |

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

이제 아무것도 바꾸지 않고 한 번 더 올리면 무엇이 나올까요?
```bash
git push
```
```
Everything up-to-date
```
"올릴 새 커밋이 없어요(이미 최신)"라는 뜻이에요.

`git status` 에도 새 줄이 생겼어요.
```
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```
`up to date with 'origin/main'` = "내 컴퓨터와 GitHub가 같은 상태".

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

- 노트북을 잃어버려도 GitHub에 기록이 남아요. **백업**.
- 앞으로 과제 제출은 **커밋 → push** 로 합니다. 강사는 GitHub 주소만 보면 돼요.
- Day 27부터는 같은 저장소에 여러 명이 push 하며 **협업**해요.

---

## 3. README.md 쓰기 — 저장소 소개 글

> ⏱ [첫날 3교시] 강사 설명 총 16분 · 훈련생 실습 총 26분 (합계 42분)

### 개념 이해

⏱ 강사 설명 10분

GitHub 저장소 첫 화면에는 파일 목록 아래 **README.md** 내용이 자동으로 보여요. 포트폴리오를 볼 사람이 가장 먼저 읽는 **표지**예요.
README는 **마크다운**으로 씁니다. Figma 텍스트 스타일(H1, Body, Bold)을 기호로 지정한다고 생각하세요.

| 쓰는 법 | 보이는 모양 | Figma로 비유 |
|---|---|---|
| `# 제목` | 가장 큰 제목 | Heading 1 |
| `## 소제목` | 그다음 제목 | Heading 2 |
| `**굵게**` | **굵게** | Bold |
| `*기울임*` | *기울임* | Italic |
| `- 항목` | • 항목 (글머리 목록) | 글머리 기호 목록 |
| `1. 항목` | 1. 항목 (번호 목록) | 번호 목록 |
| `[글자](주소)` | 누르면 이동하는 링크 | 프로토타입 링크 |
| `![설명](이미지주소)` | 이미지 | 이미지 채우기 |
| `` `코드` `` | `코드` 모양 글자 | 고정폭 글꼴 |
| `- [ ] 할 일` | ☐ 체크박스 | 체크박스 컴포넌트 |

### ✍️ 따라 치기 — Step 4. README.md 작성하기

⏱ 훈련생 실습 18분

VS Code 탐색기에서 `js-practice` **바로 아래**(맨 바깥)에 `README.md` 파일을 만들고 직접 칩니다. 한 번에 다 치지 말고 **두 덩어리**로 나눠 칠게요.

**① 제목과 소개** (파일 맨 위에)
```markdown
# JS 실습 모음

UIUX 디자인 과정에서 **JavaScript 기초**를 배우며 만든 실습 저장소입니다.

## 배운 것
- 변수, 조건문, 반복문, 함수
- 배열과 객체, DOM 조작, 이벤트
- 모듈, JSON, fetch
```

**② 회차 표와 배포 링크** (①의 맨 아래에 이어서)
```markdown
## 회차별 폴더
| 회차 | 폴더 | 내용 |
|---|---|---|
| Day 01 | `js-day01` | 변수와 자료형 |
| Day 08 | `js-day08` | 상품 카드 목록 앱 |

## 결과물
- [Day 08 상품 카드 앱 보기](js-day08/)
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

VS Code에서 `README.md` 탭을 연 채로 `Ctrl + Shift + V` (Mac `Cmd + Shift + V`)를 누르면 **미리 보기**가 열려요. `#`가 큰 제목으로, `-`가 글머리 목록으로, `|` 줄이 표로 보이면 성공이에요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `#` 뒤 **띄어쓰기** | `#제목`처럼 붙이면 제목이 안 돼요. 꼭 `# 제목` |
| 빈 줄 | 문단 나누기. 제목·목록·표 앞뒤에 빈 줄을 두세요 |
| `\|---\|---\|` | 표의 머리 줄과 내용 줄을 나누는 줄 |
| `[...](js-day08/)` | 링크. 주소를 `js-day08/` 처럼 **상대 경로**로 쓰면 저장소 안의 폴더를 가리켜요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- 회차 표에 Day 02~07 줄을 **내 폴더 이름과 내용으로** 채워 보세요.
- `## 배운 것` 목록 맨 아래에 `- Git과 GitHub` 한 줄을 추가해 보세요.

이제 커밋하고 올립니다.
```bash
git add README.md
git commit -m "README 작성"
git push
```
GitHub 저장소 페이지를 새로고침하면 파일 목록 아래에 README가 **예쁘게 보여요.**

---

## 4. GitHub에서 고친 것 받아 오기 (pull)

> ⏱ [첫날 3~4교시] 강사 설명 총 9분 · 훈련생 실습 총 17분 (합계 26분)

### 개념 이해

⏱ 강사 설명 3분

`pull`은 "GitHub에 있는데 내 컴퓨터에는 없는 커밋을 **받아 와서 합치기**"예요. 팀원이 올린 것, 또는 내가 다른 컴퓨터나 GitHub 웹에서 고친 것을 받을 때 씁니다.

### ✍️ 따라 하기 — Step 5. GitHub에서 고치고 내려받기

⏱ 훈련생 실습 6분

**① GitHub 웹에서 README 고치기 (클릭)**
1. GitHub 저장소 페이지에서 `README.md` 파일을 누릅니다.
2. 오른쪽 위 **연필 아이콘(Edit file)** 을 누릅니다.
3. 맨 아래에 `- 2026년 UIUX 과정` 한 줄을 추가합니다. **Preview** 탭으로 모양도 확인해 보세요.
4. **Commit changes...** 를 누릅니다. **Commit message** 칸에 `README에 과정 정보 추가` 를 쓰고, **main 브랜치에 바로 커밋하는 선택지**가 골라져 있는지 확인한 뒤 **Commit changes** 를 누릅니다.

이제 GitHub에는 커밋이 하나 더 있고, 내 컴퓨터에는 아직 없어요.

**② 내 컴퓨터로 받기**

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

VS Code의 `README.md` 는 지금 고쳐져 있을까요? 아래 명령 뒤에는요?

```bash
git pull
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
From https://github.com/아이디/js-practice
   2826272..6742d81  main       -> origin/main
Updating 2826272..6742d81
Fast-forward
 README.md | 1 +
 1 file changed, 1 insertion(+)
```
VS Code의 `README.md` 맨 아래에 방금 웹에서 쓴 줄이 생겼어요. `git log --oneline` 맨 위에도 `README에 과정 정보 추가` 가 보입니다.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 출력 | 뜻 |
|---|---|
| `2826272..6742d81` | 이 커밋에서 저 커밋까지 받아 왔어요 |
| `Fast-forward` | 내 쪽에 새 커밋이 없어서 **그냥 앞으로 감기**만 했어요 (합칠 것이 없음) |
| `1 +` | 한 줄 추가 |

> 💡 **습관**: 작업 시작 전에 `git pull`, 작업 끝에 `git push`. 순서를 지키면 대부분의 문제를 피해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- GitHub 웹에서 README.md 맨 아래에 `- [ ] 포트폴리오에 링크 걸기` 한 줄을 추가해 커밋하세요(①과 같은 방법).
- 🤔 `git pull` 결과의 마지막 줄은 어떻게 나올까요? 예상하고 받아 보세요. (정답: `1 file changed, 1 insertion(+)`)

---

## 5. 다른 곳에 복제하기 (clone)

> ⏱ [첫날 4교시] 강사 설명 총 3분 · 훈련생 실습 총 19분 (합계 22분)

### 개념 이해

⏱ 강사 설명 3분

`clone`은 GitHub 저장소를 **기록까지 통째로** 내 컴퓨터에 내려받는 것이에요. 학원 PC에서 올린 것을 집 PC에서 이어 하거나, Day 27부터 **팀 저장소를 처음 받을 때** 씁니다. 내려받은 폴더는 `origin`이 이미 연결되어 있어서 `remote add`가 필요 없어요.

### ✍️ 따라 치기 — Step 6. 다른 폴더로 복제하기

⏱ 훈련생 실습 10분

"다른 컴퓨터"인 척하기 위해 **바탕화면에** 내려받아 볼게요.

1. GitHub 저장소 페이지에서 **Code** 버튼 → **HTTPS** 탭 → 주소 옆 복사 아이콘.
2. VS Code 터미널에서 바탕화면으로 이동한 뒤 `clone-test` 폴더를 만들고 그 안으로 들어갑니다.

```bash
cd ~/Desktop
mkdir clone-test
cd clone-test
```
`cd ~/Desktop` 이 실패하거나(바탕화면 위치는 PC마다 달라요), Day 09에서 `C:\dev` 같은 다른 곳을 쓰고 있다면:
1. 탐색기에서 `js-practice` 가 들어 있는 폴더를 열고, **주소창을 클릭**해 경로를 복사합니다.
2. 터미널에 `cd "` 를 치고, 복사한 경로를 붙여 넣고, `"` 로 닫아 `Enter`. 예: `cd "C:\dev"`
3. 그다음 `mkdir clone-test` → `cd clone-test`.

(큰따옴표로 감싸면 경로에 띄어쓰기가 있어도 괜찮아요.)

3. 복제합니다.
```bash
git clone https://github.com/아이디/js-practice.git
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

```
Cloning into 'js-practice'...
done.
```
(중간에 `remote:` 로 시작하는 진행 줄이 여러 개 나올 수 있어요.)

`clone-test` 안에 `js-practice` 폴더가 생겼어요. 들어가서 기록을 봅니다.
```bash
cd js-practice
git log --oneline
git remote -v
```
원래 폴더와 **같은 커밋 목록**, 그리고 `origin` 주소가 이미 등록되어 있죠.

이제 복제한 폴더에서 작업할 수 있게 VS Code로 엽니다: **File → Open Folder…** → `clone-test` 안의 **`js-practice`** 선택. 터미널(**Terminal → New Terminal**)의 프롬프트가 `...\clone-test\js-practice>` 로 끝나는지 확인하세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- 복제한 폴더(`clone-test/js-practice`)의 `README.md` 맨 아래에 `- 집 PC에서 추가` 를 추가 → `git add .` → `git commit -m "README에 집 PC 메모 추가"` → `git push`.
- 그런 다음 VS Code **File → Open Folder…** 로 **원래** `js-practice` 폴더를 다시 열고, 새 터미널에서 `git pull` 하면? (방금 줄이 내려와요.) 두 폴더가 GitHub를 통해 이어진 거예요.
- 확인이 끝나면 `clone-test` 폴더는 탐색기에서 지워도 돼요. (GitHub와 원래 폴더에는 그대로 남아요.)

---

## 6. 💥 일부러 틀려 보기 — push가 거절될 때

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 19분 (합계 24분)

### 상황 재현

⏱ 강사 설명 2분 · 훈련생 실습 5분

0. VS Code에 **원래** `js-practice` 폴더가 열려 있는지 확인하세요. 터미널 프롬프트가 `...\clone-test\js-practice>` 가 아니라 원래 위치(예: `...\Desktop\js-practice>`)로 끝나야 해요. 아니면 **File → Open Folder…** 로 다시 열고 새 터미널을 여세요.
1. **GitHub 웹**에서 README.md를 한 번 더 고쳐 커밋합니다(아무 줄이나 추가, 4절과 같은 방법). 
2. **내 컴퓨터**(원래 `js-practice`)에서는 `pull` 하지 않고, `js-day01/main.js` 맨 아래에 `// push 거절 연습` 을 추가해 커밋합니다.

```bash
git add .
git commit -m "Day 01 push 거절 연습 주석"
git push
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
To https://github.com/아이디/js-practice.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/아이디/js-practice.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```
- `rejected` = 거절. `fetch first` = "먼저 받아 와".
- `hint` 를 읽으면 답이 있어요: "GitHub에 내 컴퓨터에 없는 작업이 있으니, **`git pull` 하고 다시 push** 하세요."

### 해결

⏱ 강사 설명 3분 · 훈련생 실습 6분

```bash
git pull
```
이번엔 양쪽에 서로 다른 새 커밋이 있어서 Git이 **둘을 합치는 커밋(merge commit)** 을 만들어요. Day 09 Step 3에서 편집기를 VS Code로 정했으니 VS Code에 **`MERGE_MSG` 탭**이 열릴 수 있어요. 첫 줄의 `Merge branch 'main' of ...` 가 합치기 커밋 메시지예요. **수정 없이 탭을 닫으면 진행돼요.**

```
Merge made by the 'ort' strategy.
 README.md | 1 +
 1 file changed, 1 insertion(+)
```
```bash
git push
```
이제 올라가요. 이것이 1절에서 **README 추가 옵션을 끄라고** 한 이유예요. GitHub 쪽에 먼저 파일을 만들면 첫 push부터 이렇게 거절됩니다.

> 💡 같은 줄을 양쪽에서 다르게 고쳤다면 `CONFLICT`(충돌)가 나요. 충돌 해결은 Day 27에서 제대로 배웁니다. 지금 충돌이 나면 강사를 불러 주세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- 🤔 `git log --oneline --graph -5` 를 치면 기록이 어떤 모양일까요? 예상하고 쳐 보세요. (정답: 두 갈래(`|\`, `|/`)가 생겼다가 **Merge 커밋에서 다시 합쳐지는** 모양. `-5` 는 최근 5개만)

---

## 7. GitHub Pages로 Day 08 앱 배포하기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 22분 (합계 34분)

### 개념 이해

⏱ 강사 설명 4분

지금 Day 08 앱은 **내 컴퓨터의 Live Server**(`http://127.0.0.1:5500/...`)에서만 열려요. GitHub Pages를 켜면 GitHub가 저장소의 HTML·CSS·JS 파일을 **웹 서버처럼 공개**해 줘요. Figma의 **프로토타입 공유 링크**처럼, 주소만 보내면 누구나 열어 볼 수 있습니다.

주소 모양은 이래요.
```
https://아이디.github.io/js-practice/            ← 저장소 첫 화면 (README.md가 보임)
https://아이디.github.io/js-practice/js-day08/   ← Day 08 앱 (js-day08/index.html)
```
- 무료 계정은 **공개(Public) 저장소**에서만 Pages를 쓸 수 있어요.
- 맨 바깥에 `index.html`이 없으면 GitHub Pages는 `README.md`를 첫 화면으로 보여 줘요. 그래서 README의 링크로 Day 08 앱에 들어갈 수 있게 해 둔 거예요.

### ✍️ 따라 하기 — Step 7. GitHub Pages로 배포하기

⏱ 훈련생 실습 6분

1. GitHub 저장소 페이지 위쪽 탭에서 **Settings** 를 누릅니다. (안 보이면 **…**(More) 메뉴 안에 있어요.)
2. 왼쪽 메뉴의 **Code, planning, and automation** 묶음에서 **Pages** 를 누릅니다.
3. **Build and deployment** 아래 **Source** 에서 **Deploy from a branch** 를 고릅니다.
4. 그 아래 **Branch** 의 첫 드롭다운(처음엔 `None`)에서 **`main`** 을, 옆 폴더 드롭다운은 **`/ (root)`** 그대로 둡니다.
5. **Save** 를 누릅니다.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 배포에는 시간이 걸려요. 공식 문서 기준 **최대 10분**. 저장소의 **Actions** 탭에 배포 작업이 진행 중으로 보일 수 있어요.
- 잠시 뒤 **Settings → Pages** 화면을 새로고침하면 위쪽에 사이트 주소와 **Visit site** 버튼이 나타나요.
- **Visit site** → README 화면이 보이면, **Day 08 상품 카드 앱 보기** 링크를 눌러 보세요. Live Server에서 보던 상품 카드 목록이 **인터넷 주소**로 열리면 성공! 🎉 휴대폰으로도 열어 보세요.

### 💡 배포에서 자주 막히는 곳

⏱ 강사 설명 8분

| 증상 | 확인할 것 |
|---|---|
| 앱 주소에서 404 (페이지 없음) | ① 폴더 이름 오타(`js-day08`) ② 그 폴더 안에 `index.html` 이 있는지 ③ 파일 이름 **대소문자**(`Index.html` ✗) ④ 10분 기다렸는지 |
| 화면은 나오는데 상품 카드가 안 보임 | F12 → Console 의 빨간 글씨 확인. ① `data/products.json` 이 커밋·push 되었는지(GitHub 파일 목록에서 확인) ② `fetch` 경로가 `/data/products.json` 처럼 **`/`로 시작**하면 Pages 주소(`/js-practice/...`)에서 못 찾아요. Day 08 완성본처럼 `./data/products.json` (**상대 경로**)이어야 해요 |
| 카드는 나오는데 사진 자리에 상품 이름 글자만 보임 (Console에 `images/shirt.jpg` `404`) | `js-day08/images` 폴더가 커밋·push 되었는지 GitHub 파일 목록에서 확인. 폴더·파일 이름 **대소문자**도 똑같아야 해요 |
| CSS가 안 먹음 | `<link href="...">` 경로도 위와 같이 상대 경로인지 확인 |

> 💡 GitHub Pages 사이트는 **저장소가 공개라 누구나 볼 수 있어요.** 개인 정보(전화번호, 주소, 비밀번호)는 절대 넣지 마세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- 🤔 브라우저 주소창에 `https://아이디.github.io/js-practice/js-day08/data/products.json` 을 넣으면 무엇이 보일까요? 예상하고 열어 보세요. (정답: 상품 데이터 JSON이 그대로 보여요. **Pages에 올린 파일은 화면에 안 쓰는 파일까지 모두 공개**라는 뜻이에요.)
- 같은 방법으로 `.../js-day01/main.js` 도 열어 보세요.

### ✍️ 따라 치기 — Step 8. 배포한 앱 고치고 다시 올리기

⏱ 훈련생 실습 8분

Pages는 **`main`에 push할 때마다 자동으로 다시 배포**돼요.

1. `js-day08/index.html` 의 `<h1>MY SHOP</h1>` 을 `<h1>MY SHOP by 민지</h1>` 처럼 내 이름을 넣어 고치고 저장합니다.
2. 커밋하고 올립니다.

```bash
git add .
git commit -m "Day 08 앱 제목에 이름 추가"
git push
```

3. 몇 분 뒤 앱 주소를 새로고침하면 제목이 바뀌어 있어요. (안 바뀌면 `Ctrl + Shift + R` 로 강력 새로고침. Mac `Cmd + Shift + R`)

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 125분

### 기본 과제 — `exercises/exercise.md`를 열고 TODO 채우기

⏱ 훈련생 실습 79분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

TODO 5개, 할 일 요약(순서 같음):
1. 아직 안 했다면 `js-practice`를 GitHub에 올리고, 저장소 주소를 적는다.
2. README.md의 회차 표를 Day 01~08 **8줄 모두** 채우고, 맨 아래에 `## 만든 사람` 제목을 추가해 이름과 내 GitHub 프로필 링크를 넣는다. 커밋·push 한다.
3. README에 Day 08 앱 **배포 주소(전체 URL)** 링크와, Day 08 앱 화면을 설명하는 **체크박스 목록(구현한 기능 3개)** 을 추가한다. 커밋·push 한다.
4. GitHub 웹에서 README에 한 줄을 추가하고, 내 컴퓨터에서 `pull` 로 받는다. 받은 결과의 `Fast-forward` 줄을 적는다.
5. 내 배포 주소 두 개(README 화면, Day 08 앱)를 적고, 휴대폰에서 열리는지 확인한다.

### 도전 과제 — `exercises/challenge.md`

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

**"포트폴리오용 프로필 README 만들기"** — GitHub에는 **아이디와 같은 이름의 저장소**를 만들면 그 README가 내 **프로필 첫 화면**에 보이는 기능이 있어요. 로컬 폴더에서 시작해 `init → commit → remote add → push` 를 **혼자** 해 보세요. 힌트는 파일 안에 있어요.

정답 예시는 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — README 다듬기 + 비밀 값 점검

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **3단계 · AI로 협업 문서 쓰기** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 문서·보안 보조 | 올리기 전 **비밀 값 점검** 습관 |

1. **맥락 주기**: README와 `.gitignore`, 올릴 파일 목록을 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
① README를 처음 보는 사람이 이해하게 다듬어 줘(사실 추가 금지). ② 이 파일 목록에 올리면 안 되는 것(비밀 키, 개인정보, node_modules)이 있는지 봐 줘.
[내용]
```

3. **검증**: `git status` 로 실제로 올라갈 파일을 **직접** 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `error: remote origin already exists.` | `git remote add origin` 을 두 번 침 | 이미 등록됨. 주소가 틀렸다면 `git remote set-url origin 올바른주소` |
| `fatal: 'origin' does not appear to be a git repository` … `Could not read from remote repository.` | `remote add` 를 안 하고 push | Step 2 먼저 |
| `error: src refspec main does not match any` | ① 커밋이 하나도 없음 ② 내 브랜치 이름이 `master` | ① 커밋 먼저 ② `git branch -m main` 후 push |
| `! [rejected] main -> main (fetch first)` | GitHub에 내 컴퓨터에 없는 커밋이 있음 | `git pull` → (편집기 탭이 열리면 닫기) → `git push` |
| `hint: You have divergent branches and need to specify how to reconcile them.` … `fatal: Need to specify how to reconcile divergent branches.` | `pull` 방식 설정이 없음 (Day 09 Step 3의 `pull.rebase` 줄을 건너뜀. Mac에서 흔함) | `git config --global pull.rebase false` 후 다시 `git pull` |
| `fatal: refusing to merge unrelated histories` | GitHub 저장소를 README 추가 옵션을 켜고 만든 뒤, 로컬 저장소와 합치려 함 | 처음 실습이라면 GitHub 저장소를 지우고 **빈 저장소로 다시 만드는 것**이 가장 간단(강사와 함께) |
| `fatal: destination path 'js-practice' already exists and is not an empty directory.` | 같은 이름 폴더가 있는 곳에서 clone | 다른 폴더(`clone-test`)로 이동해서 clone |
| 터미널이 `Password for 'https://...':` 를 묻고, 계정 비밀번호를 넣으면 실패 | 비밀번호 인증은 GitHub가 지원하지 않음 | GCM 로그인 창(브라우저 로그인)이 뜨도록 Git 재설치 확인, 또는 개인 액세스 토큰 사용(강사와 함께) |
| 다른 사람 계정으로 로그인되어 push 권한 오류 | 공용 PC에 다른 사람 GitHub 로그인이 저장됨 | Windows **제어판 → 사용자 계정 → 자격 증명 관리자 → Windows 자격 증명** 에서 `git:https://github.com` 항목을 펼쳐 **제거** 후 다시 push (새로 로그인 창이 떠요) |
| `git log --format="%h %ae %s"` 에 내 진짜 이메일이 보임 | Day 09 Step 2에서 noreply 대신 진짜 이메일을 넣고 커밋함 | **push 하지 말고 강사 호출.** 앞으로의 커밋을 위해 `git config --global user.email "noreply주소"` 는 바로 고쳐 두기 |
| Pages 주소에서 404 | 배포 대기 중, 폴더·파일 이름 오타, 비공개 저장소 | 7절 표 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] Git과 GitHub의 차이를 한 문장으로 설명할 수 있다
- [ ] `git remote -v` 로 `origin` 주소를 확인할 수 있다
- [ ] `git push` / `git pull` / `git clone` 이 각각 무슨 방향인지 그림으로 그릴 수 있다
- [ ] README.md에 제목·목록·표·링크를 마크다운으로 쓸 수 있다
- [ ] `push`가 `rejected` 되면 `pull` 먼저 하면 된다는 것을 안다
- [ ] 내 Day 08 앱 주소(`https://아이디.github.io/js-practice/js-day08/`)를 친구에게 보낼 수 있다
- [ ] `git log --format="%h %ae %s"` 에 noreply 주소만 보인다 (내 진짜 이메일이 공개되지 않았다)
- [ ] (공용 PC) 수업 끝에 자격 증명 관리자에서 `git:https://github.com` 을 제거했다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

오늘부터 커밋 뒤에 **push까지** 해야 제출 완료예요. `js-practice` 폴더에서:

```bash
git status
git add .
git commit -m "Day 10: README 작성과 GitHub Pages 배포"
git push
```

- `git push` 후 GitHub 저장소 페이지를 새로고침해 방금 커밋 메시지가 보이는지 확인하세요.
- `rejected` 가 나오면 `git pull` 후 다시 `git push`.
- `nothing to commit, working tree clean` 이 나오면 이미 다 커밋한 상태예요. 그래도 `git push` 는 한 번 쳐서 `Everything up-to-date` 를 확인하세요.
- **학원 공용 PC라면** 수업 끝에 두 가지를 지워 다음 사람이 내 계정으로 push 하지 않게 하세요. (내 노트북이면 하지 않아요.)
  1. Windows **제어판 → 사용자 계정 → 자격 증명 관리자 → Windows 자격 증명** → `git:https://github.com` 펼치기 → **제거**
  2. 터미널에서 `git config --global --unset user.name` 과 `git config --global --unset user.email` (Day 09와 같음)

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘은 저장소를 **혼자** 썼어요. 그런데 팀원 여러 명이 한 저장소를 함께 고치면, 서로의 작업을 덮어쓰지 않으려면 어떻게 해야 할까요?
다음 시간(Day 27 GitHub 협업)에는 **브랜치**로 각자 사본에서 작업하고, **Pull Request**로 리뷰를 받아 합치고, **충돌**을 직접 해결해 봐요. 오늘 배운 `push`·`pull`·`clone` 을 그대로 씁니다. 그다음부터 배우는 React 실습도 오늘처럼 **매 회차 커밋 → push** 로 제출해요.
