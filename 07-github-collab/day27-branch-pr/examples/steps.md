# Day 27 따라 치기 완성본 (명령 모음)

막혔을 때 내가 친 명령과 **한 줄씩** 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
`#` 로 시작하는 줄은 설명이라 치지 않아요. `minji`/`junho` 는 **내 이름(영어)** 으로, `조장아이디` 는 조장의 GitHub 아이디로 바꿔 읽으세요.
`branch-practice/index.html` 은 Step 1~6을 모두 마친 뒤의 최종 파일이에요. (**바꿔보기 제외** — 푸터 바꿔보기를 했다면 내 파일에는 `<footer>` 줄이 더 있어요.)

## Step 1. 연습 저장소 만들기
```bash
# 바탕화면/branch-practice 폴더에 index.html 작성 후
# 프롬프트가 ...\branch-practice> 인지 확인
git status
# → fatal: not a git repository ...  ← 이게 정상
git init
git add .
git commit -m "feat: 브랜치 연습 첫 페이지 추가"
```

## Step 2. 브랜치 만들고 이동하기
```bash
git branch
git switch -c feature/banner
git branch
```

## Step 3. 브랜치에서 커밋하기
```bash
# <h1> 바로 아래에 <p class="banner">신상품 입고!</p> 추가·저장
git add .
git commit -m "feat: 신상품 배너 추가"
git log --oneline
git switch main
# → index.html 에서 배너 줄이 사라짐
```

## Step 4. main에 합치기
```bash
git merge feature/banner
# → Fast-forward
git branch -d feature/banner

# (바꿔보기)
git switch -c feature/footer
# </body> 바로 위에 <footer>© 2026 우리 가게</footer> 추가·저장
git add .
git commit -m "feat: 푸터 추가"
git switch main
# → 푸터 줄이 사라짐
git merge feature/footer
git branch -d feature/footer

# (일부러 틀려 보기)
git switch feature/none
# → fatal: invalid reference: feature/none
git switch -c main
# → fatal: a branch named 'main' already exists
```

## Step 5. 충돌 일부러 만들기
```bash
git switch -c feature/sale
# 공지 줄: 할인 없음 → 10% 할인
git commit -am "공지를 10% 할인으로 변경"
git switch main
# 공지 줄: 할인 없음 → 무료 배송
git commit -am "feat: 공지를 무료 배송으로 변경"
git log --oneline --graph --all
git merge feature/sale
# → CONFLICT (content): Merge conflict in index.html
git status
# → both modified: index.html
```

## Step 6. 충돌 해결하기
```bash
# index.html 에서 <<<<<<< ~ >>>>>>> 다섯 줄을 지우고
#   <p class="notice">공지: 이번 주 10% 할인 + 무료 배송</p>
# 한 줄만 남기고 저장. Ctrl + F 로 <<< 가 없는지 확인
git add index.html
git status
# → All conflicts fixed but you are still merging.
git commit -m "fix: 공지 충돌 해결 (할인과 무료 배송 모두 표시)"
git log --oneline --graph
git branch -d feature/sale

# 처음부터 다시 하고 싶을 때 (충돌 중에만)
# git merge --abort
```

## Step 7. 팀 저장소 만들고 팀원 초대하기
```bash
# (조장) GitHub: + → New repository → team-site → Public → 추가 옵션 끔 → Create repository
# 바탕화면/team-site 에 exercises/team-starter 의 파일 3개 복사 후
git init
git add .
git commit -m "feat: 팀 사이트 시작 파일 추가"
git remote add origin https://github.com/조장아이디/team-site.git
git push -u origin main
# Settings → (Access) Collaborators → Add people → 조원 아이디 → Add 아이디 to team-site
# (조원) 초대 메일에서 수락
```

## Step 8. main 보호 규칙 켜기
```text
(조장) Settings → (Code, planning, and automation) Branches
→ Add classic branch protection rule
→ Branch name pattern: main
→ [v] Require a pull request before merging
   → [v] Require approvals : 1
→ [v] Do not allow bypassing the above settings
→ Create
```

## Step 9. 이슈로 할 일 나누고 보드에 올리기
```text
(조장) Issues → New issue → Title: 민지 소개 페이지 만들기 → 본문 체크박스 → Assignees → Create 또는 Submit new issue
(조장) 프로필 사진 → Your profile → Projects → New project → Board → team-site 작업판 → Create project
       보드 맨 아래 + 입력줄에 이슈 주소 붙여넣기 → Enter
(조장) team-site 저장소 Projects 탭 → Link a project → team-site 작업판 클릭
(조장) 보드 … (More options) → Settings → Manage access → Invite collaborators → 조원 → Write → Invite
```

## Step 10. 내 브랜치에서 페이지 만들고 올리기
```bash
# (조원) branch-practice 밖으로 나가서
cd ~/Desktop
# (실패하면) cd "탐색기 주소창에서 복사한 경로"
git clone https://github.com/조장아이디/team-site.git
cd team-site
# VS Code: File → Open Folder… → team-site → 새 터미널, 프롬프트 ...	eam-site> 확인
git switch -c feature/about-minji
# about-template.html 복사 → about-minji.html, 내 정보로 수정
# index.html 주석 바로 아래에 <li><a href="about-minji.html">민지</a></li>
git add .
git commit -m "feat: 민지 소개 페이지 추가"
git push -u origin feature/about-minji
```

## Step 11. Pull Request 만들기
```text
Compare & pull request → base: main / compare: feature/about-minji
제목: feat: 민지 소개 페이지 추가
본문: 한 일 / 확인한 것 / Closes #2
Create pull request → Reviewers 에서 조원 선택
```

## Step 12. 리뷰하고 머지하기
```text
(리뷰어) Pull requests → PR 열기 → Files changed → 줄 번호의 + → 의견 → Start a review
         → Review changes → Comment / Approve / Request changes → Submit review
(작성자) 고칠 점: 같은 브랜치에서 커밋 → git push (PR에 자동 추가)
(작성자) Merge pull request → Confirm merge → (브랜치 삭제)
```

## Step 13. PR 충돌 해결하기
```bash
git switch main
git pull
git switch feature/about-junho
git merge main
# (충돌 없으면) MERGE_MSG 탭 → 수정 없이 탭을 닫으면 진행 → git push 로 끝
# → CONFLICT (content): Merge conflict in index.html
# index.html: 표시 세 줄 지우고 ======= 아래(main 쪽) 모든 줄 + 내 줄 남기기 → 저장
#   (세 번째 사람이면 main 쪽 두 줄 + 내 줄 = 세 줄)
# Live Server 로 메뉴 링크 모두 동작 확인
git add index.html
git commit -m "fix: main 반영하며 메뉴 링크 충돌 해결"
git push
```

## Step 14. 끝난 뒤 main 최신으로 맞추기
```bash
git switch main
git pull
git log --oneline --graph
git branch -d feature/about-minji
```
