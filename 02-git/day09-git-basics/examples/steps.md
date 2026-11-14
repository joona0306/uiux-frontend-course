# Day 09 따라 치기 완성본 (명령 모음)

막혔을 때 내가 친 명령과 **한 줄씩** 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
모든 명령은 VS Code에서 `js-practice` 폴더를 열고, **Terminal → New Terminal** 로 연 터미널에서 칩니다.
`#` 로 시작하는 줄은 설명(주석)이라 치지 않아요.

함께 들어 있는 `gitignore-example.txt` 는 Step 10에서 만든 `.gitignore` 의 완성본이에요.
(강의 자료 폴더 안에서 진짜 `.gitignore` 로 두면 자료 폴더 자체에 영향을 줄 수 있어서 이름을 바꿔 두었어요. 내용만 비교하세요.)

## Step 1. Git 설치 확인하기
```bash
git --version
# → git version 2.56.1.windows.1  (숫자는 달라도 됨)
```

## 필수 준비. GitHub 가입하고 비공개 이메일 주소 받기
```text
https://github.com/signup 가입 (이메일 인증까지)
→ 프로필 사진 → Settings → (Access) Emails → Keep my email addresses private 켜기
→ noreply 주소 복사 (12345678+아이디@users.noreply.github.com 모양)
→ Block command line pushes that expose my email 은 켜지 않기
```

## Step 2. 내 이름과 이메일 등록하기
```bash
git config --global user.name "Kim Minji"
git config --global user.email "12345678+minji-kim@users.noreply.github.com"
# 확인
git config user.name
git config user.email
# → ...@users.noreply.github.com 으로 끝나야 함
```

## Step 3. 기본 브랜치 이름과 편집기 정하기
```bash
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global pull.rebase false
git config --global --list
git config init.defaultBranch
# → main  (컴퓨터 전체 설정에 master 가 있어도 내 설정이 이김)

# (바꿔보기) 이름 덮어쓰기 → 되돌리기
git config --global user.name "김민지"
git config user.name
git config --global user.name "Kim Minji"
```

## Step 4. 저장소 만들기
```bash
# ① 프롬프트가 ...\js-practice> 로 끝나는지 먼저 확인! (PS C:\Users\내이름> 이면 홈 폴더 → 멈춤)
# ② 아직 저장소가 아닌지 확인
git status
# → fatal: not a git repository (or any of the parent directories): .git  ← 이게 정상
git init
# → Initialized empty Git repository in .../js-practice/.git/
```

## Step 5. 상태 보기
```bash
git status
# → On branch main / No commits yet / Untracked files: js-day01/ ...

# (일부러 틀려 보기) 저장소 밖에서
cd ..
git status
# → fatal: not a git repository (or any of the parent directories): .git
cd js-practice
```

## Step 6. 장바구니에 담기
```bash
git add js-day01
git status
git add .
git status
```

## Step 7. 첫 커밋 하기
```bash
git commit -m "Day 01~08 JS 실습 파일 추가"
git status
# → nothing to commit, working tree clean

# (바꿔보기) js-day01/main.js 맨 아래에 console.log('Git 연습'); 추가·저장 후
git status
git add .
git commit -m "Day 01 main.js에 Git 연습 출력 추가"
```

## Step 8. 기록 보기
```bash
git log
# 화면이 멈추면 q
git log --oneline

# (바꿔보기)
git log --oneline -2
git log --oneline -- js-day01
git log --oneline -- js-day02
```

## Step 9. 바뀐 내용 비교하기
```bash
# js-day01/main.js 맨 아래에 console.log('diff 연습'); 추가·저장 후
git diff
git add .
git diff
# → 아무것도 안 나옴 (담은 변경은 git diff 에 안 보임)
git diff --staged
git commit -m "Day 01 main.js에 diff 연습 출력 추가"

# (일부러 틀려 보기) js-day02 의 .js 파일에 // 주석 연습 추가·저장 후
git commit -m "주석 추가"
# → no changes added to commit ...
git add .
git commit -m "Day 02 주석 연습 추가"
```

## Step 10. .gitignore로 제외하기
```bash
# js-practice 바로 아래에 memo.txt 만들기 → git status 에 보임
git status
# js-practice 바로 아래에 .gitignore 만들기 (내용은 gitignore-example.txt 참고)
git status
# → memo.txt 가 사라지고 .gitignore 만 보임
git add .gitignore
git commit -m ".gitignore 추가"

# (바꿔보기) test.log 만들고 .gitignore 맨 아래에 *.log 추가 후
git status
git add .
git commit -m ".gitignore에 로그 파일 제외 추가"
```

## Step 11. VS Code 소스 제어 패널로 커밋하기
```text
1. js-day03 의 .js 파일 맨 아래에 // 소스 제어 패널 연습 추가 → 저장
2. 왼쪽 소스 제어 아이콘 (Ctrl + Shift + G)
3. Changes 의 파일 이름 클릭 → 비교 화면 확인
4. 파일 이름 위 + (Stage Changes) → Staged Changes 로 이동
5. 메시지 입력칸: Day 03 소스 제어 패널 연습 주석 추가 → Commit
```
```bash
git log --oneline
```
```text
(바꿔보기) js-day04 의 .js 파일에 // 담기 취소 연습 추가·저장
→ + 로 담기 → Staged Changes 의 − (Unstage Changes) → Changes 로 돌아감
```
```bash
git status
# → Changes not staged for commit: ... modified: js-day04/...
```
```text
→ 다시 + → 메시지: Day 04 담기 취소 연습 주석 추가 → Commit
```
