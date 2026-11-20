# Day 09. Git 첫걸음 — 내 작업에 "버전 기록" 남기기

> 📅 과정 91~92일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 111분 · 훈련생 실습 총 289분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에는 **버전 기록(Version history)** 이 있어서, 어제 상태로 돌아가거나 "시안 A 확정" 같은 이름을 붙여 둘 수 있죠?
> **Git(깃)** 은 코드 폴더에 그 버전 기록을 붙여 주는 도구예요. 오늘은 JavaScript 단원(Day 01~08과 복습·인터랙션·점검 회차)에서 만든 실습 폴더에 첫 기록을 남깁니다.

> ✍️ **오늘의 약속**: 명령은 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/steps.md` 의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] Git을 설치하고 내 이름·이메일·기본 브랜치(`main`)를 설정할 수 있다.
- [ ] `git status` → `git add` → `git commit` 순서로 커밋을 만들고, `git log`로 기록을 확인할 수 있다.
- [ ] `.gitignore`로 저장소에 넣지 않을 파일을 뺄 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| Git (깃) | 폴더 안 파일들이 **언제, 누가, 무엇을** 바꿨는지 기록해 두는 프로그램. 내 컴퓨터에서 동작한다 |
| 저장소 (Repository, 레포지토리, 줄여서 레포) | Git이 기록을 남기고 있는 폴더. 폴더 안에 숨은 `.git` 폴더가 생긴다 |
| 커밋 (Commit) | "지금 이 상태를 기록해 둬"라고 찍는 **저장 지점 하나**. Figma 버전 기록의 버전 하나 |
| 커밋 메시지 | 커밋에 붙이는 한 줄 설명. "무엇을 바꿨는지" |
| 스테이징 (Staging), `add` | 이번 커밋에 넣을 파일을 **장바구니에 담는 것**. 담은 것만 커밋된다 |
| 작업 폴더 (Working directory) | 내가 VS Code에서 실제로 파일을 고치는 그 폴더 |
| 브랜치 (Branch) | 기록이 이어지는 **줄기**. 오늘은 `main` 한 줄기만 쓴다 (Day 27에서 여러 줄기를 배움) |
| 터미널 (Terminal) | 글자로 컴퓨터에 명령을 내리는 창. VS Code 안에도 있다 |
| 명령 (Command) | 터미널에 치는 한 줄. 예: `git status` |
| 옵션 (Option) | 명령 뒤에 붙여 동작을 바꾸는 말. `-m`, `--global`처럼 `-`로 시작 |
| GitHub (깃허브) | Git 기록을 인터넷에 올려 두는 서비스. 오늘은 가입과 이메일 설정만 하고, 내일 본격적으로 써요 |
| noreply 이메일 | GitHub가 만들어 주는 **비공개용 이메일 주소**(`...@users.noreply.github.com`). 커밋에 내 진짜 이메일 대신 찍혀요 |
| 해시 (Hash) | 커밋마다 붙는 고유 번호. `be18d7c`처럼 숫자와 영어가 섞인 문자열 |
| `.gitignore` (깃이그노어) | "이 파일들은 기록하지 마"라고 적어 두는 목록 파일 |
| `fatal` / `error` / `hint` / `warning` | Git 메시지 앞머리. `fatal`(치명적, 명령이 멈춤) · `error`(실패) · `hint`(도움말) · `warning`(주의, 명령은 진행됨) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 7분 (합계 10분)

0. 강사가 나눠 준 강의 자료 폴더에서 오늘 자료는 `02-git/day09-git-basics/` 안에 있어요. `examples/steps.md`(완성본 명령 모음), `exercises/`(실습 안내)를 수업 중에 씁니다.
1. 바탕화면(또는 수업 폴더)에 **`js-practice`** 폴더를 새로 만듭니다.
   > ⚠️ **경로 확인**: 폴더를 만든 뒤 탐색기 주소창을 눌러 전체 경로를 보세요. 경로에 **`OneDrive`** 나 **한글 폴더 이름**(예: `바탕 화면`, `수업자료`)이 보이면 강사에게 알려 주세요. OneDrive 동기화가 `.git` 폴더를 건드리거나, 한글 경로가 일부 도구에서 문제를 일으킬 수 있어요. 대안은 **짧은 영문 경로**예요. 예: 탐색기에서 `C:\` 드라이브에 `dev` 폴더를 만들고 그 안에 `js-practice` 를 만들기 → `C:\dev\js-practice`
2. 파일 탐색기에서 JS 단원에 만든 실습 폴더(`js-day01`, `js-day02`, … `js-day08`, 그리고 `js-day04a`·`js-day06a`처럼 복습·인터랙션·디버깅 회차 폴더, `my-shop-js`, `js-checkpoint`)를 모두 **`js-practice` 안으로 옮깁니다.** (끌어다 놓기. 폴더 이름이 조금 달라도 괜찮고, 반 일정상 하지 않은 회차 폴더는 없어도 돼요. 아래 그림과 출력 예시는 `js-day01`~`js-day08` 만 보여 줘요.)

```
js-practice/
├─ js-day01/
├─ js-day02/
├─ …
└─ js-day08/
```

3. VS Code 메뉴 **File → Open Folder…** 로 `js-practice` 폴더를 엽니다.
4. VS Code 메뉴 **Terminal → New Terminal** 을 누르면 아래쪽에 터미널이 열립니다. (단축키 `` Ctrl + ` `` — 숫자 1 왼쪽 키. Mac은 `` Ctrl + ` `` 동일)

> 💡 **터미널에 명령 치는 법**: 한 줄을 다 친 다음 `Enter`. 오늘 명령은 모두 이 VS Code 터미널에서 칩니다.
> Windows VS Code 터미널은 보통 **PowerShell**, Mac은 **zsh** 예요. 오늘 쓰는 `git` 명령은 둘 다 똑같이 동작해요.
> 터미널 맨 앞의 `PS C:\Users\...\js-practice>` (Mac: `... js-practice %`) 부분을 **프롬프트**라고 해요. 내가 지금 어느 폴더에 있는지 알려 줍니다. 이 문서의 명령 예시에는 프롬프트를 빼고 적었어요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. Git이 왜 필요할까?

> ⏱ [첫날 1교시] 강사 설명 10분

### 개념 이해

⏱ 강사 설명 7분

파일을 이렇게 저장해 본 적 있나요?

```
포트폴리오_최종.fig
포트폴리오_최종_진짜.fig
포트폴리오_최종_진짜_수정3.fig
```

Figma는 이런 일을 막으려고 **버전 기록**을 자동으로 남겨 주죠. 코드 폴더에는 그런 기능이 없어서, Git을 붙여 직접 기록을 남깁니다.

| Figma 버전 기록 | Git |
|---|---|
| 파일 하나에 버전 기록이 붙어 있음 | 폴더 하나(저장소)에 기록이 붙어 있음 |
| 자동 저장 + 내가 이름 붙여 저장한 버전 | **내가 원할 때만** 커밋(저장 지점)을 만듦 |
| 버전에 제목·설명을 붙임 | 커밋에 **커밋 메시지**를 붙임 |
| 예전 버전을 열어 보기·복원 | 예전 커밋을 보기·되돌리기 |
| 팀원과 같은 파일을 함께 편집 | 내일(Day 10) 배우는 **GitHub**에 올려 함께 작업 |

Git 기록은 세 칸을 거쳐 만들어집니다. 택배 보내기에 비유해 볼게요.

```
 [작업 폴더]  ──git add──▶  [스테이징(장바구니)]  ──git commit──▶  [저장소 기록]
  물건 고르기                 상자에 담기                          송장 붙여 발송 (되돌릴 수 있는 기록)
```

- 파일을 고치기만 하면 아직 **작업 폴더**에만 있어요.
- `git add`로 이번에 기록할 파일을 **상자에 담고**,
- `git commit`으로 **메시지(송장)를 붙여 기록**합니다.

### 💡 왜 한 번에 저장하지 않고 두 단계일까?

⏱ 강사 설명 3분

파일 다섯 개를 고쳤어도 "헤더 수정"과 "버튼 색 변경"은 **따로 기록**하고 싶을 때가 있어요. 장바구니(스테이징)가 있으면 골라 담아 커밋을 나눌 수 있습니다. 나중에 "버튼 색 바꾼 커밋만 되돌리기"도 쉬워져요.

---

## 2. Git 설치와 처음 설정

> ⏱ [첫날 1~2교시] 강사 설명 총 20분 · 훈련생 실습 총 45분 (합계 65분)

### 개념 이해 — 설치 (수업 전에 해 두면 좋아요)

⏱ 강사 설명 5분

**Windows**
1. 브라우저에서 `https://git-scm.com/install/windows` 에 들어갑니다. (공식 사이트. 2026-11-14 기준 최신은 Git for Windows **2.56.1**)
2. 맨 위의 내려받기(64-bit 설치 파일, `Git-2.56.1-64-bit.exe`처럼 생긴 이름)를 받아 실행합니다.
3. 설치 화면이 여러 장 나와요. **모두 기본값 그대로 Next** 를 누르고 마지막에 **Install** 하면 됩니다. (기본 브랜치 이름과 편집기는 설치 뒤에 명령으로 정할 거예요.)
4. 설치가 끝나면 **VS Code를 완전히 껐다가 다시 켭니다.** (켜 둔 채 설치하면 VS Code 터미널이 Git을 못 찾아요.)

> winget을 쓰는 분은 `winget install --id Git.Git -e --source winget` 으로도 설치할 수 있어요. 다만 공식 사이트는 이 winget 패키지가 Git for Windows 팀이 직접 관리하는 것이 아니라고 안내합니다. 수업에서는 위 설치 파일을 권장해요.

**Mac** (짧게)
- 터미널에서 `git --version` 을 치면, Git이 없을 때 **Xcode Command Line Tools** 설치 창이 뜹니다. 설치하면 Git도 함께 들어와요. (직접 설치하려면 `xcode-select --install`)
- Homebrew를 쓰는 분은 `brew install git` 도 됩니다.

### ✍️ 따라 치기 — Step 1. Git 설치 확인하기

⏱ 훈련생 실습 5분

VS Code 터미널에 쳐 보세요.

```bash
git --version
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
git version 2.56.1.windows.1
```
숫자는 설치한 시점에 따라 달라요. **`git version`으로 시작하는 줄이 나오면 성공**입니다. (Mac은 끝에 `(Apple Git-…)`이 붙기도 해요.)

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

`git`을 `gti`로 잘못 쳐 보세요.

```bash
gti --version
```

PowerShell에서는 이런 빨간 글씨가 나옵니다.
```
gti : The term 'gti' is not recognized as the name of a cmdlet, function, script file, or operable program. ...
```
"`gti`라는 명령은 몰라요"라는 뜻이에요. (한국어 Windows라면 같은 뜻의 한국어 문장 "…인식되지 않습니다"로 나올 수 있어요.)
**`git --version`을 쳤는데도 이 메시지가 나온다면** Git이 설치되지 않았거나 VS Code를 다시 켜지 않은 거예요.

---

### ✍️ 따라 하기 — 필수 준비. GitHub 가입하고 비공개 이메일 주소 받기

⏱ 훈련생 실습 7분

커밋에는 "누가 기록했는지"와 함께 **이메일이 찍혀요.** 내일 GitHub 공개 저장소에 올리면 누구나 그 이메일을 볼 수 있어서, **처음부터** GitHub가 주는 **비공개용 이메일 주소(noreply)** 로 커밋합니다. GitHub는 내일 본격적으로 쓰지만, **가입과 이메일 설정만 오늘 미리** 해요. (클릭만, 이미 계정이 있으면 2번부터)

1. 브라우저에서 `https://github.com/signup` 에 들어가 안내대로 가입합니다. 가입 중에 **이메일 인증**을 마칩니다.
   - 아이디(사용자 이름)는 내일 배포할 사이트 주소(`https://아이디.github.io/...`)에 그대로 들어가요. 포트폴리오에 쓸 수 있는 이름으로 정하세요.
2. GitHub 오른쪽 위 프로필 사진 → **Settings** → 왼쪽 **Access** 묶음의 **Emails**.
3. **Keep my email addresses private** 를 켭니다.
4. 그 화면 안내에 나오는 **noreply 주소**를 찾아 메모장에 복사해 둡니다. 모양은 `12345678+아이디@users.noreply.github.com` 이에요(앞 숫자는 사람마다 달라요).
5. 바로 아래 **Block command line pushes that expose my email** 은 **켜지 마세요.** 켜 두면 설정이 조금만 어긋나도 push가 거절되어 원인을 찾기 어려워요.

> 💡 가입이 어려운 상황(인증 메일이 안 옴 등)이면 강사에게 알리고, **이메일 설정(Step 2의 두 번째 줄)은 noreply 주소를 받은 뒤에** 하세요. 그 전에는 커밋하지 않아요.

### ✍️ 따라 치기 — Step 2. 내 이름과 이메일 등록하기

⏱ 훈련생 실습 8분

그 이름과 이메일을 **컴퓨터에 한 번만** 등록합니다. 아래 두 줄을 **자기 정보로 바꿔서** 한 줄씩 치세요.

```bash
git config --global user.name "Kim Minji"
git config --global user.email "12345678+minji-kim@users.noreply.github.com"
```

- 이름은 영어로 쓰는 걸 권해요(GitHub 화면과 맞추기 쉬움). 큰따옴표 `"` 안에 씁니다.
- 이메일에는 **필수 준비에서 복사한 noreply 주소**를 넣어요. 숫자·아이디 오타를 막기 위해 **이 주소만은 붙여 넣어도 돼요.** 진짜 이메일(네이버·Gmail 등)은 넣지 마세요.

아무 메시지도 안 나오면 성공이에요. 확인해 봅시다.

```bash
git config user.name
git config user.email
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
Kim Minji
12345678+minji-kim@users.noreply.github.com
```
두 번째 줄이 **`@users.noreply.github.com` 으로 끝나는지** 꼭 확인하세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `git config` | Git 설정을 바꾸거나 읽는 명령 |
| `--global` | "이 컴퓨터의 **모든** 저장소에 적용해 줘" (내 사용자 계정 전체 설정) |
| `user.name "..."` | 설정 이름 `user.name`에 값 `"..."`를 넣기. JS의 `const userName = '...'`과 닮았죠? |
| `git config user.name` | 값 없이 쓰면 **지금 값을 읽어서** 보여 줌 |

---

### ✍️ 따라 치기 — Step 3. 기본 브랜치 이름과 편집기 정하기

⏱ 훈련생 실습 8분

아래 세 줄을 칩니다.

```bash
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global pull.rebase false
```

그리고 지금까지 넣은 설정을 한꺼번에 봅니다.

```bash
git config --global --list
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
user.name=Kim Minji
user.email=12345678+minji-kim@users.noreply.github.com
init.defaultbranch=main
core.editor=code --wait
pull.rebase=false
```
(순서가 다르거나 다른 줄이 더 있어도 괜찮아요. `defaultBranch`가 소문자 `defaultbranch`로 보이는 것도 정상이에요 — Git은 설정 이름의 대소문자를 구분하지 않아요.)

> 💡 `--global` 없이 `git config --list` 를 치면 `init.defaultbranch=master` 와 `init.defaultbranch=main` 이 **둘 다** 보일 수 있어요. 위쪽 `master` 는 Git 설치 때 만들어진 **컴퓨터 전체 설정**이고, 아래쪽 `main` 이 방금 넣은 **내 설정**이에요. 둘이 다르면 **내 설정(`--global`)이 이겨요.** 실제로 쓰이는 값은 `git config init.defaultBranch` 로 확인하면 `main` 이 나와요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `init.defaultBranch main` | 새 저장소를 만들 때 첫 줄기(브랜치) 이름을 `main`으로. 내일 쓰는 GitHub도 `main`을 기본으로 써서 맞춰 둡니다 |
| `core.editor "code --wait"` | Git이 긴 글을 받아야 할 때 **VS Code를 열어** 달라는 설정. `--wait`는 "VS Code 탭을 닫을 때까지 기다려" |
| `pull.rebase false` | 내일 배우는 `git pull`이 양쪽 기록을 **합치는(merge) 방식**으로 동작하게 정해 두기. 안 정하면 상황에 따라 `fatal: Need to specify how to reconcile divergent branches.` 로 멈춰요(특히 Mac). 지금은 "내일을 위한 준비"로만 알아 두세요 |
| `--list` | 설정 전체 목록 보기 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

- 이 설정을 안 하면, 설치 방법에 따라 첫 브랜치 이름이 `master`가 되기도 해요(실제로 기본 설정 그대로인 Windows PC에서 `git init` 했더니 `On branch master`가 나왔어요). 그러면 내일 GitHub(`main`)와 이름이 달라 헷갈립니다.
- 편집기를 정하지 않으면 Git이 **Vim**(터미널 안 편집기)을 여는 경우가 있어요. 처음 보면 빠져나오기 어려워서 VS Code로 바꿔 둡니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- 이름을 한국어로 바꿔 보세요: `git config --global user.name "김민지"` → `git config user.name` 으로 확인 (결과: `김민지`).
- 확인했으면 원래대로 되돌리세요: `git config --global user.name "Kim Minji"` (자기 영어 이름으로). **같은 명령을 다시 치면 값이 덮어써진다**는 것을 확인하는 연습이에요.

> 🍎 **Mac**: `code` 명령이 없다고 나오면 VS Code에서 `Cmd + Shift + P` → **Shell Command: Install 'code' command in PATH** (버전에 따라 `… 'code' and optionally 'copilot' commands in PATH`)를 실행하세요.

---

## 3. 저장소 만들고 첫 커밋 하기

> ⏱ [첫날 2~4교시] 강사 설명 총 26분 · 훈련생 실습 총 48분 (합계 74분)

### 개념 이해

⏱ 강사 설명 3분

`git init`(깃 이닛)은 "이 폴더부터 기록을 시작하자"는 선언이에요. Figma에서 **새 파일을 만드는 순간** 버전 기록이 시작되는 것과 같아요.
실행하면 폴더 안에 **숨은 `.git` 폴더**가 생기고, 모든 기록이 거기에 쌓입니다. (`.git` 폴더는 **절대 지우거나 고치지 마세요.** 지우면 기록이 전부 사라져요.)

### ✍️ 따라 치기 — Step 4. 저장소 만들기

⏱ 훈련생 실습 8분

**init 전 확인 두 가지** — 엉뚱한 폴더에 저장소를 만드는 실수를 막아요.

① 터미널 프롬프트가 `...\js-practice>` 로 끝나는지 봅니다. (`PS C:\Users\내이름>` 처럼 끝나면 **홈 폴더**예요! VS Code에서 `js-practice` 폴더를 다시 열고 터미널을 새로 여세요.)

② 아직 저장소가 아닌지 확인합니다.
```bash
git status
```
```
fatal: not a git repository (or any of the parent directories): .git
```
이 `fatal` 이 나와야 정상이에요("여기는 아직 저장소가 아니에요"). 만약 `On branch ...` 처럼 다른 결과가 나오면 **이미 위쪽 폴더 어딘가가 저장소**라는 뜻이니, init 하지 말고 강사를 부르세요.

두 가지가 확인되면 칩니다.
```bash
git init
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
Initialized empty Git repository in C:/Users/(내이름)/Desktop/js-practice/.git/
```
"빈 Git 저장소를 만들었어요"라는 뜻이에요. 경로는 PC마다 달라요.

- 이 경로에 `OneDrive` 나 한글 폴더 이름이 보이면 강사에게 알려 주세요(준비하기 1번 참고).

> ⚠️ `git init`은 **`js-practice`에서 딱 한 번**만 합니다. `js-day01` 같은 안쪽 폴더에서 또 하면 저장소 안에 저장소가 생겨 꼬여요. (해결 방법은 "자주 나는 오류" 표에 있어요.)

---

### ✍️ 따라 치기 — Step 5. 상태 보기

⏱ 훈련생 실습 5분

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

방금 저장소를 만들었어요. 아직 아무것도 담지(add) 않았는데, Git은 `js-day01` 같은 폴더들을 어떻게 부를까요? 먼저 생각해 보고 쳐 보세요.

```bash
git status
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	js-day01/
	js-day02/
	...
	js-day08/

nothing added to commit but untracked files present (use "git add" to track)
```
VS Code 터미널에서는 `Untracked files` 아래 이름들이 **빨간색**으로 보일 거예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 출력 | 뜻 |
|---|---|
| `On branch main` | 지금 `main` 줄기에 있어요 (Step 3 설정 덕분) |
| `No commits yet` | 아직 커밋이 하나도 없어요 |
| `Untracked files` | **추적하지 않는 파일**. Git이 "처음 보는 파일"이라 아직 기록 대상이 아님 |
| `(use "git add <file>..." ...)` | 다음에 할 일을 알려 주는 안내. **`git status`는 늘 다음 할 일을 알려 줘요** |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

터미널에서 한 칸 위 폴더로 나간 다음 `git status`를 쳐 보세요.

```bash
cd ..
git status
```
```
fatal: not a git repository (or any of the parent directories): .git
```
"여기는 Git 저장소가 아니에요(위쪽 폴더에도 `.git`이 없어요)"라는 뜻이에요. **이 메시지가 나오면 지금 있는 폴더부터 확인**하세요. 다시 돌아갑니다.

```bash
cd js-practice
```
(`cd`는 change directory, 폴더 이동 명령이에요. `..`은 "한 칸 위 폴더".)

---

### ✍️ 따라 치기 — Step 6. 장바구니에 담기

⏱ 훈련생 실습 6분

먼저 `js-day01` 폴더 하나만 담아 봅니다.

```bash
git add js-day01
git status
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   js-day01/index.html
	new file:   js-day01/main.js

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	js-day02/
	...
```
`js-day01` 파일들이 **`Changes to be committed`(커밋될 변경)** 칸으로 옮겨졌어요(초록색). 나머지는 아직 빨간색이에요.

이제 나머지를 한꺼번에 담습니다. `.`(점)은 "**지금 폴더 안의 전부**"라는 뜻이에요.

```bash
git add .
git status
```

모든 파일이 `new file:` 로 초록색이 되면 성공이에요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `git add js-day01` | `js-day01` 폴더 안 파일을 장바구니에 담기 |
| `git add .` | 지금 폴더(`js-practice`) 안의 바뀐 파일 **전부** 담기. `add`와 `.` 사이에 **띄어쓰기** 필수 |
| `new file:` | 처음 기록되는 새 파일 |
| `git rm --cached <file>` | 안내문에 나온 "장바구니에서 빼기" 명령. 오늘은 읽기만 해요 |

> 💡 `warning: in the working copy of '...', LF will be replaced by CRLF the next time Git touches it` 같은 글씨가 나올 수 있어요.
> 줄바꿈을 나타내는 보이지 않는 문자가 운영체제마다 달라요: Windows는 **CRLF**, Mac·Linux는 **LF**. Windows용 Git은 기본 설정(`core.autocrlf=true`)으로 **저장소에는 LF로 기록하고, 내 폴더의 파일은 CRLF로** 맞춰 줘요. 이 경고는 "이 파일은 지금 LF로 되어 있는데, 다음에 Git이 이 파일을 내 폴더에 다시 쓸 때(브랜치 이동 등) CRLF로 바뀔 거예요"라는 뜻이에요. 보이는 내용은 그대로이고, `warning`은 오류가 아니니 그냥 진행하면 됩니다.

---

### ✍️ 따라 치기 — Step 7. 첫 커밋 하기

⏱ 훈련생 실습 6분

장바구니에 담은 것을 **메시지와 함께 기록**합니다.

```bash
git commit -m "Day 01~08 JS 실습 파일 추가"
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
[main (root-commit) be18d7c] Day 01~08 JS 실습 파일 추가
 24 files changed, 512 insertions(+)
 create mode 100644 js-day01/index.html
 create mode 100644 js-day01/main.js
 ...
```
- `be18d7c` 자리는 **커밋 해시**(고유 번호)라서 사람마다 달라요.
- `24 files changed, 512 insertions(+)` 의 숫자도 내 파일 개수·줄 수에 따라 달라요.
- `root-commit` 은 "첫 번째 커밋"이라는 뜻이에요.

다시 상태를 봅니다.
```bash
git status
```
```
On branch main
nothing to commit, working tree clean
```
"커밋할 것 없음, 작업 폴더가 깨끗함" = **지금 상태가 모두 기록되었다**는 뜻이에요. 🎉

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `git commit` | 장바구니에 담긴 것을 기록(커밋) |
| `-m "..."` | message. 커밋 메시지를 바로 적기. **큰따옴표로 감싸기** |
| `working tree clean` | 작업 폴더에 기록 안 된 변경이 없음 |

### 💡 좋은 커밋 메시지

⏱ 강사 설명 5분

나중에 기록을 훑어볼 때 **무엇을 했는지** 바로 알 수 있게 씁니다.

| 😕 아쉬운 메시지 | 🙂 좋은 메시지 |
|---|---|
| `수정` | `Day 05 카드 목록 가격에 쉼표 표시` |
| `asdf` | `Day 06 다크 모드 토글 버튼 추가` |
| `최종` | `Day 08 검색창 대소문자 무시하도록 수정` |

> ⚠️ `-m`을 빼고 `git commit`만 치면 Step 3에서 정한 편집기(VS Code)에 메시지 입력 탭이 열려요. 첫 줄에 메시지를 쓰고 **저장(`Ctrl + S`) → 탭 닫기** 하면 커밋이 완료됩니다. 수업에서는 `-m`을 쓰는 방식을 기본으로 해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `js-day01/main.js` 맨 아래에 `console.log('Git 연습');` 한 줄을 추가하고 저장하세요.
- `git status` → `git add .` → `git commit -m "Day 01 main.js에 Git 연습 출력 추가"` 순서로 두 번째 커밋을 만들어 보세요.
- 각 명령 뒤에 `git status` 결과가 **빨간색 → 초록색 → working tree clean** 으로 바뀌는지 확인하세요.

---

## 4. 기록 보기와 비교하기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 11분 · 훈련생 실습 총 30분 (합계 41분)

### ✍️ 따라 치기 — Step 8. 기록 보기

⏱ 훈련생 실습 5분

```bash
git log
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
commit 7329c26d4f...(긴 해시)... (HEAD -> main)
Author: Kim Minji <12345678+minji-kim@users.noreply.github.com>
Date:   Sat Nov 14 03:19:34 2026 +0900

    Day 01 main.js에 Git 연습 출력 추가

commit be18d7cd53c48dcba580fc1391f41ab69cc0e2a6
Author: Kim Minji <12345678+minji-kim@users.noreply.github.com>
Date:   Sat Nov 14 03:15:10 2026 +0900

    Day 01~08 JS 실습 파일 추가
```
**가장 최근 커밋이 맨 위**에 나와요. Step 2에서 등록한 이름·이메일이 `Author`에 찍혀 있죠.

> 💡 기록이 길어 화면을 넘으면 맨 아래에 `:` 또는 `(END)`가 보이고 터미널이 멈춘 것처럼 보여요. **`q`** 를 누르면 빠져나옵니다. (위아래 화살표로 스크롤도 돼요.)

한 줄씩 짧게 볼 수도 있어요.
```bash
git log --oneline
```
```
7329c26 (HEAD -> main) Day 01 main.js에 Git 연습 출력 추가
be18d7c Day 01~08 JS 실습 파일 추가
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 출력 | 뜻 |
|---|---|
| `commit 7329c26...` | 커밋 해시. 앞 7글자만으로도 커밋을 구분할 수 있어요 |
| `HEAD -> main` | "지금 내가 보고 있는 위치(HEAD)는 `main`의 맨 끝" |
| `Author` / `Date` | 누가 / 언제 |
| `--oneline` | 한 커밋을 한 줄로 짧게 |

---

### ✍️ 따라 치기 — Step 9. 바뀐 내용 비교하기

⏱ 훈련생 실습 6분

`js-day01/main.js` 맨 아래에 한 줄을 더 추가하고 **저장**하세요. (아직 add 하지 마세요.)

```js
console.log('diff 연습');
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

아래 명령은 "**마지막 커밋과 지금 파일의 차이**"를 보여 줘요. 새로 추가한 줄 앞에 어떤 기호가 붙을까요?

```bash
git diff
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
diff --git a/js-day01/main.js b/js-day01/main.js
index ec10f3e..7e76e98 100644
--- a/js-day01/main.js
+++ b/js-day01/main.js
@@ -40,3 +40,4 @@ ...
 console.log('Git 연습');
+console.log('diff 연습');
```
(줄 번호 `@@ … @@` 부분은 파일마다 달라요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 출력 | 뜻 |
|---|---|
| `--- a/...` / `+++ b/...` | a = 마지막 커밋 상태, b = 지금 파일 |
| `+` 로 시작하는 줄 (초록) | **추가된** 줄 |
| `-` 로 시작하는 줄 (빨강) | **지워진** 줄 (고친 줄은 `-` 옛 줄 + `+` 새 줄로 보여요) |
| 기호 없는 줄 | 위치를 알려 주려고 보여 주는 바뀌지 않은 앞뒤 줄 |

이제 담고 나서 다시 `git diff`를 쳐 보세요.
```bash
git add .
git diff
```
**아무것도 안 나와요!** `git diff`는 "아직 **담지 않은** 변경"만 보여 주기 때문이에요. 담은 것의 차이는 `git diff --staged`로 봅니다.

```bash
git diff --staged
```
방금 본 것과 같은 `+console.log('diff 연습');`이 다시 나와요. 확인했으면 커밋합니다.

```bash
git commit -m "Day 01 main.js에 diff 연습 출력 추가"
```

### 💥 일부러 틀려 보기 — add 없이 커밋하기

⏱ 훈련생 실습 7분

`js-day02` 폴더의 아무 `.js` 파일 맨 아래에 `// 주석 연습` 한 줄을 추가하고 저장한 뒤, **add 없이** 바로 커밋해 보세요.

```bash
git commit -m "주석 추가"
```
```
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   js-day02/main.js

no changes added to commit (use "git add" and/or "git commit -a")
```
"장바구니가 비어서 커밋할 게 없어요"라는 뜻이에요. 커밋은 만들어지지 않았어요. `modified:`는 "**고친** 파일"이라는 뜻이고, 안내대로 `git add`부터 하면 됩니다.

> ⚠️ 안내문의 `git restore <file>` 은 "고친 내용을 **버리고** 마지막 커밋 상태로 되돌리기"예요. **되돌린 내용은 Git으로 복구할 수 없어요.** 오늘은 치지 마세요. 정말 버리고 싶을 때만, 파일 이름을 두 번 확인하고 씁니다.

```bash
git add .
git commit -m "Day 02 주석 연습 추가"
```

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 🤔 `git log --oneline -2` 는 무엇을 보여 줄까요? 먼저 예상한 뒤 쳐 보세요. (정답: **최근 커밋 2개만** 한 줄씩. `-2` 는 "2개만")
- `git log --oneline -- js-day01` 처럼 끝에 `-- 폴더이름` 을 붙이면 **그 폴더를 바꾼 커밋만** 보여요. `js-day02` 로도 바꿔 쳐 보고 결과 개수를 비교해 보세요.

---

## 5. .gitignore — 기록하지 않을 파일 정하기

> ⏱ [둘째 날 1교시] 강사 설명 총 14분 · 훈련생 실습 총 22분 (합계 36분)

### 개념 이해

⏱ 강사 설명 5분

Figma에서 **숨긴 레이어**는 내보내기(Export)에 안 나오죠? `.gitignore`는 Git에게 "이 파일들은 **못 본 척해 줘**"라고 알려 주는 목록이에요.

빼야 하는 대표적인 것:

| 무엇 | 왜 빼나요? |
|---|---|
| `.DS_Store` (Mac), `Thumbs.db` (Windows) | 운영체제가 몰래 만드는 파일. 작업과 상관없음 |
| `node_modules/` | React 단원(Day 11~)에서 생기는 **아주 큰** 설치 폴더. 명령 한 줄로 다시 만들 수 있음 |
| 비밀번호·개인 메모 | 내일 GitHub에 올리면 **다른 사람도 볼 수 있음** |

### ✍️ 따라 치기 — Step 10. .gitignore로 제외하기

⏱ 훈련생 실습 15분

먼저 연습용으로 "올리면 안 되는" 파일을 하나 만들어요. VS Code 탐색기에서 `js-practice` 바로 아래(맨 바깥)에 **`memo.txt`** 를 만들고 아무 글이나 적어 저장합니다.

```bash
git status
```
```
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	memo.txt
```

이제 `js-practice` 바로 아래에 **`.gitignore`** 파일을 만듭니다. (이름이 **점(.)으로 시작**하고, 확장자가 없어요. 오타 주의!) 아래 내용을 직접 치고 저장하세요. (완성본: `examples/gitignore-example.txt`)

```gitignore
# 운영체제가 만드는 파일
.DS_Store
Thumbs.db

# 설치한 패키지 폴더 (React 단원에서 생김)
node_modules/

# 개인 메모
memo.txt
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```bash
git status
```
```
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore

nothing added to commit but untracked files present (use "git add" to track)
```
`memo.txt`가 **목록에서 사라졌어요!** 대신 새로 만든 `.gitignore`가 보이죠. `.gitignore` 자체는 기록해야 하니 커밋합니다.

```bash
git add .gitignore
git commit -m ".gitignore 추가"
```

VS Code 탐색기에서도 `memo.txt` 이름이 **흐리게** 보여 "Git이 무시하는 파일"임을 알려 줘요. (`memo.txt` 파일 자체는 그대로 있어요. Git이 기록만 안 할 뿐이에요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 줄 | 뜻 |
|---|---|
| `# ...` | 주석. JS의 `//`, HTML의 `<!-- -->` 역할. 줄 **맨 앞**에 써야 해요 |
| `.DS_Store` | 이 이름의 파일은 어디에 있든 무시 |
| `node_modules/` | 끝에 `/` → **폴더**만 무시 (안의 내용 전부) |
| `memo.txt` | 이 이름의 파일 무시 |
| (쓸 수 있는 것) `*.log` | `*`는 "아무 글자나". `.log`로 끝나는 모든 파일 무시 |

### 💡 주의: 이미 커밋한 파일은 무시되지 않아요

⏱ 강사 설명 3분

`.gitignore`는 **아직 기록하지 않은 파일**에만 효과가 있어요. 이미 커밋한 파일을 나중에 목록에 적어도 계속 기록됩니다. 그래서 `.gitignore`는 **저장소를 만들자마자** 만드는 게 좋아요. (이미 커밋한 파일을 빼는 방법 `git rm --cached 파일이름`은 도전 과제에서 다뤄요.)

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `js-practice` 안에 `test.log` 파일을 만들고 `git status`를 보세요(목록에 보임). `.gitignore` 맨 아래에 `*.log` 한 줄을 추가하고 저장한 뒤 다시 `git status`를 보면? (`test.log`는 사라지고 `modified: .gitignore`가 보여요.) 확인 후 `git add .` → `git commit -m ".gitignore에 로그 파일 제외 추가"`.

---

## 6. VS Code 소스 제어 패널로 하기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 8분 · 훈련생 실습 총 14분 (합계 22분)

### 개념 이해

⏱ 강사 설명 8분

지금까지 친 명령을 VS Code는 **버튼으로**도 할 수 있어요. 둘은 같은 Git을 쓰기 때문에 섞어 써도 됩니다. 명령을 먼저 배운 이유는 버튼 뒤에서 무슨 일이 일어나는지 알아야 문제가 생겼을 때 풀 수 있어서예요.

| 명령 | VS Code 소스 제어 패널 |
|---|---|
| `git init` | **Initialize Repository** 버튼 (저장소가 아닌 폴더를 열었을 때 보임) |
| `git status` | **Changes** / **Staged Changes** 목록 |
| `git add 파일` | 파일 이름에 마우스를 올리면 나오는 **+** (Stage Changes) |
| 담기 취소 | **−** (Unstage Changes) |
| `git diff` | 목록에서 파일 이름 클릭 → 양옆 비교 화면(diff editor) |
| `git commit -m "..."` | 위쪽 메시지 입력칸에 메시지 → **Commit** 버튼 |

파일 이름 옆 글자: **U** = Untracked(처음 보는 파일), **M** = Modified(고친 파일), **D** = Deleted(지운 파일).

### ✍️ 따라 치기 — Step 11. VS Code 소스 제어 패널로 커밋하기

⏱ 훈련생 실습 6분

1. `js-day03` 폴더의 아무 `.js` 파일 맨 아래에 `// 소스 제어 패널 연습` 한 줄을 추가하고 저장합니다.
2. 왼쪽 세로 아이콘 줄에서 **소스 제어** 아이콘(가지 갈라진 모양)을 누릅니다. 단축키 `Ctrl + Shift + G` (Mac도 `Control + Shift + G`).
3. **Changes** 아래에 방금 고친 파일이 `M` 표시와 함께 보여요. 파일 이름을 **클릭**하면 왼쪽(커밋된 내용)·오른쪽(지금 내용) 비교 화면이 열립니다.
4. 파일 이름에 마우스를 올리고 **+** 를 누릅니다 → 파일이 **Staged Changes** 로 옮겨져요.
5. 위쪽 메시지 입력칸에 `Day 03 소스 제어 패널 연습 주석 추가` 를 치고 **Commit** 버튼을 누릅니다.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

목록이 비고, 터미널에서 `git log --oneline` 을 치면 맨 위에 방금 커밋이 보여요.

```
a1b2c3d (HEAD -> main) Day 03 소스 제어 패널 연습 주석 추가
...
```

> 💡 **Staged Changes가 비어 있는데 Commit을 누르면** VS Code가 "바뀐 것을 모두 담아서 커밋할까요?" 하고 묻는 창을 띄울 수 있어요(설정에 따라 달라요). 연습할 때는 **+ 로 직접 담고** Commit 하는 습관을 들이세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `js-day04` 의 `.js` 파일 맨 아래에 `// 담기 취소 연습` 을 추가·저장하고, 소스 제어 패널에서 **+** 로 담으세요(Staged Changes로 이동).
- 이번엔 Staged Changes의 파일 이름 위 **−** (Unstage Changes)를 눌러 보세요. 파일이 어디로 돌아가나요? (정답: **Changes**. 파일 내용은 그대로예요.)
- 터미널에서 `git status` 를 쳐서 패널과 같은 상태(`Changes not staged for commit` 아래 `modified:`)인지 비교한 뒤, 다시 + → 메시지 `Day 04 담기 취소 연습 주석 추가` → Commit.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 113분

### 기본 과제 — `exercises/exercise.md`를 열고 TODO 채우기

⏱ 훈련생 실습 71분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/exercise.md`에 TODO 6개가 있어요. 각 TODO 아래 빈칸에 **내가 친 명령**과 **터미널에 나온 결과 첫 줄**을 적으세요.

할 일 요약 (TODO 순서와 같아요):
1. `js-practice`에 **포트폴리오용 폴더** `js-practice/portfolio-notes/` 를 만들고 그 안에 `ideas.md` 파일을 만든다. 상태를 확인한다.
2. `ideas.md`만 담고 커밋한다. (메시지: `포트폴리오 아이디어 메모 추가`)
3. `ideas.md`에 아이디어 한 줄을 추가하고, **담기 전에** 무엇이 바뀌었는지 확인한다.
4. 3번 변경을 커밋한다. 메시지는 스스로 정한다.
5. `portfolio-notes/draft-secret.txt`를 만들고 `.gitignore`에 추가해 Git이 무시하게 한다. `.gitignore` 변경을 커밋한다.
6. 오늘 만든 커밋들을 한 줄씩 짧게 출력하고, 커밋이 몇 개인지 적는다.

### 도전 과제 — `exercises/challenge.md`

⏱ 훈련생 실습 22분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

**"이미 커밋해 버린 파일을 기록에서 빼기"** — 실수로 `password.txt`를 커밋해 버린 상황을 일부러 만들고, 파일은 내 컴퓨터에 남긴 채 Git만 더 이상 추적하지 않게 만들어 보세요. 힌트는 파일 안에 있어요.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 커밋 메시지 리뷰

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **3단계 · AI로 협업 문서 쓰기** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 리뷰어 | **커밋 규칙**에 맞는 메시지 쓰기 |

1. **맥락 주기**: `git log --oneline` 결과와 바꾼 내용 요약을 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 커밋 메시지들을 "type: 무엇을 왜" 규칙(feat, fix, docs…)으로 고친 예를 보여 줘. 바꾼 내용에 없는 말은 넣지 마.
[log]
```

3. **검증**: 다음 커밋부터 내가 직접 규칙대로 쓰고, AI 메시지와 비교해 더 정확한 쪽을 써요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| `git : The term 'git' is not recognized as the name of a cmdlet...` (한국어 Windows는 "…인식되지 않습니다") | Git 미설치, 또는 설치 후 VS Code를 다시 켜지 않음 | Git 설치 → **VS Code 완전히 종료 후 다시 실행** |
| `fatal: not a git repository (or any of the parent directories): .git` | 저장소가 아닌 폴더에서 명령을 침 | 프롬프트의 폴더 확인. VS Code로 `js-practice` 폴더를 열고 터미널을 새로 열기 |
| `Author identity unknown` … `*** Please tell me who you are.` … `fatal: unable to auto-detect email address` | Step 2(이름·이메일 설정)를 안 함 | `git config --global user.name "..."`, `git config --global user.email "..."` 실행 후 다시 커밋 |
| `git config user.email` 이나 `git log` 의 `Author` 에 내 진짜 이메일(네이버·Gmail 등)이 보임 | Step 2에서 noreply 주소 대신 진짜 이메일을 넣음 | `git config --global user.email "noreply주소"` 로 바로 고치기. **이미 진짜 이메일로 커밋했다면 강사를 부르세요**(내일 GitHub에 올리기 전에 함께 정리해요) |
| `no changes added to commit (use "git add" and/or "git commit -a")` | `git add` 없이 커밋 | `git add .` 후 다시 커밋 |
| `nothing to commit, working tree clean` | 바뀐 게 없음(저장 안 했거나 이미 커밋함) | VS Code 탭 이름 옆 ●(저장 안 됨 표시) 확인 → `Ctrl + S` |
| `warning: in the working copy of '...', LF will be replaced by CRLF ...` | 줄바꿈 문자 자동 변환 안내 | 오류 아님. 그대로 진행 |
| `git status`에 `On branch master` | Step 3 전에 저장소를 만듦 | `git branch -m main` 으로 이름 바꾸기 (이미 커밋이 있어도 됨) |
| `git log` 뒤 터미널이 멈춤, 맨 아래 `:` 또는 `(END)` | 긴 출력을 한 화면씩 보여 주는 중 | `q` 누르기 |
| `git commit`만 쳤더니 이상한 화면(맨 아래 `~` 줄이 잔뜩)이 열림 | 편집기가 **Vim**으로 열림(Step 3 설정 전) | `Esc` 누르고 `:q!` 치고 `Enter`(커밋 취소) → Step 3 설정 → `-m` 으로 다시 |
| `git add .` 할 때 `warning: adding embedded git repository: js-day01` (+ 긴 `hint`) | 안쪽 폴더(`js-day01`)에서도 `git init` 해서 **저장소 안에 저장소**가 생김. 이대로 커밋하면 그 폴더 **안의 파일은 기록되지 않음** | 강사와 함께: ① 숨긴 항목 보이기(Windows 11 탐색기 **보기 → 표시 → 숨긴 항목**, Mac Finder `Cmd + Shift + .`) ② **안쪽** `js-day01` 안의 `.git` 폴더만 삭제 (바깥 `js-practice` 의 `.git` 은 절대 지우지 않기) ③ `git rm --cached js-day01` ④ `git add js-day01` ⑤ `git commit -m "js-day01을 일반 폴더로 다시 추가"` |
| `error: 'js-day01/' does not have a commit checked out` / `fatal: adding files failed` | 위와 같은 원인 (안쪽 저장소에 커밋이 하나도 없을 때) | 위 ①② 후 `git add .` 다시 |
| `git status` 에 `AppData/`, `Documents/`, `Desktop/` 같은 내 PC 폴더가 잔뜩 보임 | **홈 폴더**(`C:\Users\내이름`)에서 `git init` 함 | 강사와 함께: 숨긴 항목 보이기 → `C:\Users\내이름` 바로 안의 `.git` 폴더 **하나만** 삭제 → VS Code로 `js-practice` 를 열고 Step 4부터 다시 |
| 엉뚱한 폴더에서 `git init` 했을 때 (예: 프로젝트를 모아 두는 상위 폴더 — Day 11부터 쓰는 `react-basic` 같은 곳 — 나 홈 폴더 `C:\Users\내이름` 에서 init 함) | 프롬프트의 폴더를 확인하지 않고 `git init` 을 침. 그 폴더 아래 전부가 한 저장소로 묶임 | 강사와 함께: ① 숨긴 항목 보이기(위 `embedded git repository` 행의 ① 방법) ② **잘못 init 한 그 폴더 바로 안의** `.git` 폴더 **하나만** 삭제 (다른 폴더의 `.git` 은 지우지 않기) ③ 올바른 폴더로 `cd` 한 뒤 프롬프트를 확인하고 `git init` 다시 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `git --version`으로 설치를 확인할 수 있다
- [ ] `git config --global --list`에 내 이름·이메일·`init.defaultbranch=main`이 보인다
- [ ] 작업 폴더 → 스테이징 → 커밋 세 칸을 그림으로 설명할 수 있다
- [ ] `git status`의 빨간색/초록색/`working tree clean`이 무슨 뜻인지 안다
- [ ] `git log --oneline`으로 내 커밋 목록을 볼 수 있다
- [ ] `.gitignore`에 적은 파일이 `git status`에서 사라지는 것을 확인했다
- [ ] VS Code 소스 제어 패널에서 + → 메시지 → Commit 으로 커밋할 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

오늘부터 **매 수업 끝에 이 블록**을 따라 합니다. 오늘 실습 과제까지 마친 `js-practice` 폴더에서:

```bash
git status
git add .
git commit -m "Day 09: Git 저장소 만들기와 .gitignore 실습"
git log --oneline
```

- `git status`에서 **올리면 안 되는 파일**(비밀번호, 개인 메모)이 보이면 먼저 `.gitignore`에 적으세요.
- 마지막 `git log --oneline` 맨 위에 방금 커밋이 보이면 끝! (`nothing to commit, working tree clean`이 나오면 이미 다 커밋한 상태예요.)
- **학원 공용 PC라면** 수업 끝에 내 이름·이메일을 지워, 다음 사람이 내 이름으로 커밋하지 않게 하세요. (내 노트북이면 하지 않아요.)
```bash
git config --global --unset user.name
git config --global --unset user.email
```
  지운 뒤 `git config user.name` 을 치면 아무것도 나오지 않아요. 다음 수업 시작 때 Step 2를 다시 하면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 기록은 **내 컴퓨터 안에만** 있어요. 노트북이 고장 나면 기록도 함께 사라지죠.
다음 시간에는 이 기록을 인터넷 저장 공간 **GitHub**에 올리고(`push`), 다른 컴퓨터에서 내려받고(`clone`), Day 08에 만든 상품 카드 앱을 **누구나 들어올 수 있는 웹 주소**로 배포해 봅니다. 오늘 받은 GitHub 아이디와 비밀번호를 꼭 기억해 오세요.
