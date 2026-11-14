# Day 10 따라 치기 완성본 (명령 모음)

막혔을 때 내가 친 명령과 **한 줄씩** 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
`아이디` 는 **내 GitHub 아이디**로 바꿔 읽으세요. `#` 로 시작하는 줄은 설명이라 치지 않아요.
Step 4에서 완성한 README는 `readme-example.md` 와 비교하세요.

## 필수 준비 A. 커밋 이메일 확인하기
```bash
git config user.email
git log --format="%h %ae %s"
# → 모든 줄이 ...@users.noreply.github.com 이어야 함
# 진짜 이메일이 한 줄이라도 보이면 push 하지 말고 강사 호출
```

## 필수 준비 B. 올리기 전 개인정보 점검
```text
Ctrl + Shift + F 로 010, @, 주소, password, 비밀번호 검색 → 진짜 개인정보는 가짜 값으로 바꾸거나 삭제·저장
(진짜 전화번호·주소·비밀번호였다면 push 하지 말고 강사 부르기)
```
```bash
# 고친 것이 있을 때만
git add .
git commit -m "공개 전 개인정보 삭제"
```

## Step 1. GitHub에 빈 저장소 만들기
```text
+ (Create something new) → New repository
Owner: 내 아이디 / Repository name: js-practice / Public
README, .gitignore, license 추가 옵션은 모두 끔
Create repository → Quick setup 화면의 HTTPS 주소 복사
```

## Step 2. 원격 저장소 연결하기
```bash
git remote add origin https://github.com/아이디/js-practice.git
git remote -v

# (바꿔보기)
git remote
# → origin
```

## Step 3. 처음으로 올리기
```bash
git push -u origin main
# 처음 한 번: 브라우저 로그인 창 (Git Credential Manager)
git push
# → Everything up-to-date
git status
# → Your branch is up to date with 'origin/main'.
```

## Step 4. README.md 작성하기
```bash
# js-practice 바로 아래에 README.md 작성 (readme-example.md 참고)
# 미리 보기: Ctrl + Shift + V
git add README.md
git commit -m "README 작성"
git push
```

## Step 5. GitHub에서 고치고 내려받기
```text
GitHub에서 README.md → 연필(Edit file) → 맨 아래 "- 2026년 UIUX 과정" 추가
→ Commit changes... → 메시지 "README에 과정 정보 추가" → main에 바로 커밋 → Commit changes
```
```bash
git pull
# → Fast-forward
git log --oneline

# (바꿔보기) 웹에서 README 에 "- [ ] 포트폴리오에 링크 걸기" 추가·커밋 후
git pull
# → 1 file changed, 1 insertion(+)
```

## Step 6. 다른 폴더로 복제하기
```bash
cd ~/Desktop
# (실패하면) 탐색기 주소창 경로 복사 → cd "붙여넣은경로"
mkdir clone-test
cd clone-test
git clone https://github.com/아이디/js-practice.git
cd js-practice
git log --oneline
git remote -v
# VS Code: File → Open Folder… → clone-test/js-practice → 새 터미널, 프롬프트 확인

# (바꿔보기) 복제한 폴더의 README.md 맨 아래에 "- 집 PC에서 추가" 후
git add .
git commit -m "README에 집 PC 메모 추가"
git push
# VS Code: File → Open Folder… → 원래 js-practice → 새 터미널
git pull
```

## (6절) 일부러 틀려 보기 — push가 거절될 때
```bash
# 원래 js-practice 가 열려 있는지 프롬프트 확인
# GitHub 웹에서 README 한 번 더 고친 뒤, 내 컴퓨터에서는 pull 없이
# js-day01/main.js 맨 아래에 // push 거절 연습 추가·저장
git add .
git commit -m "Day 01 push 거절 연습 주석"
git push
# → ! [rejected] main -> main (fetch first)
git pull
# → MERGE_MSG 탭이 열리면 수정 없이 탭을 닫으면 진행 → Merge made by the 'ort' strategy.
git push

# (바꿔보기)
git log --oneline --graph -5
```

## Step 7. GitHub Pages로 배포하기
```text
Settings → (Code, planning, and automation) Pages
→ Build and deployment → Source: Deploy from a branch
→ Branch: main, / (root) → Save
최대 10분 뒤 Settings → Pages 의 Visit site
주소: https://아이디.github.io/js-practice/          (README)
      https://아이디.github.io/js-practice/js-day08/ (Day 08 앱)
(바꿔보기) https://아이디.github.io/js-practice/js-day08/data/products.json 열어 보기
```

## Step 8. 배포한 앱 고치고 다시 올리기
```bash
# js-day08/index.html 의 <h1>MY SHOP</h1> → <h1>MY SHOP by 민지</h1>
git add .
git commit -m "Day 08 앱 제목에 이름 추가"
git push
# 몇 분 뒤 앱 주소 새로고침 (Ctrl + Shift + R)
```
