# Day 27 기본 과제 정답 예시

조장 아이디 `jieun-lee`, 조원 `minji`(이슈 #2), `junho`(이슈 #3)로 가정한 예시예요. 해시는 사람마다 달라요.
조원 두 명이 합친 뒤의 최종 파일은 `team-site/` 폴더에 있어요.

## TODO 1. (조장) 팀 저장소 준비
```bash
git init
git add .
git commit -m "feat: 팀 사이트 시작 파일 추가"
git remote add origin https://github.com/jieun-lee/team-site.git
git push -u origin main
```
- 팀 저장소 주소: `https://github.com/jieun-lee/team-site`
- 보호 규칙: **Branch name pattern** `main`, **Require a pull request before merging** + **Require approvals** 1 + **Do not allow bypassing the above settings**. 시작 파일 push를 **먼저** 하고 규칙을 켜야 해요(켠 뒤에는 조장도 `main`에 직접 push 못 함).
- 저장소를 **Public** 으로 만들어야 무료 계정에서 보호 규칙을 쓸 수 있어요.

## TODO 2. (조장) 이슈와 보드
- 이슈 #2 `민지 소개 페이지 만들기` (담당: minji), 이슈 #3 `준호 소개 페이지 만들기` (담당: junho)
- (#1 은 조장 자신의 이슈라고 가정)
- 보드 연결: `team-site` → **Projects** 탭 → **Link a project** → `team-site 작업판`
- 조원 권한: 보드 **…** → **Settings** → **Manage access** → minji, junho 를 **Write** 로 초대. Write 가 있어야 조원이 자기 카드를 옮길 수 있어요.

## TODO 3. (조원) 브랜치에서 내 페이지 만들기
```bash
git clone https://github.com/jieun-lee/team-site.git
cd team-site
git switch -c feature/about-minji
# about-minji.html 작성, index.html 메뉴에 링크 추가
git add .
git commit -m "feat: 민지 소개 페이지 추가"
git push -u origin feature/about-minji
```
- 브랜치 이름: `feature/about-minji` (영어 소문자 + 하이픈)
- 커밋 메시지: `feat: 민지 소개 페이지 추가` (새 페이지 = `feat:`)

## TODO 4. PR과 리뷰
PR 제목: `feat: 민지 소개 페이지 추가`
```markdown
## 한 일
- about-minji.html 추가 (이름, 희망 직무, 한 줄 소개)
- index.html 메뉴에 민지 링크 추가

## 확인한 것
- [x] Live Server에서 메뉴 → 내 페이지 이동 확인

Closes #2
```
좋은 리뷰 예:
- `about-junho.html` 12번 줄: "희망 직무를 'UI 디자이너'처럼 구체적으로 쓰면 더 잘 읽힐 것 같아요!" → **Comment**
- 전체: "메뉴 링크와 페이지 모두 잘 열려요. 합쳐도 좋아요 👍" → **Approve**

## TODO 5. 머지하고 충돌 해결하기
민지 PR이 먼저 머지되면, 준호 PR은 `index.html` 메뉴의 같은 위치 때문에 충돌이 나요.
```bash
git switch main
git pull
git switch feature/about-junho
git merge main
# → CONFLICT (content): Merge conflict in index.html
```
충돌 부분(고치기 전):
```html
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
<<<<<<< HEAD
        <li><a href="about-junho.html">준호</a></li>
=======
        <li><a href="about-minji.html">민지</a></li>
>>>>>>> main
```
고친 뒤 (둘 다 남기기, 먼저 머지된 순서대로):
```html
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
        <li><a href="about-minji.html">민지</a></li>
        <li><a href="about-junho.html">준호</a></li>
```
```bash
git add index.html
git commit -m "fix: main 반영하며 메뉴 링크 충돌 해결"
git push
```
- **둘 다 남기는 이유**: 두 링크 모두 팀에 필요한 작업이에요. 한쪽만 남기면 다른 조원의 작업을 지우게 돼요.
- 세 번째 조원(예: `sora`)은 `=======` 아래에 민지·준호 **두 줄**이 보여요. 같은 규칙으로 두 줄 + 내 줄, 모두 세 줄을 남겨요.
- `git merge main` 은 "최신 `main` 을 **내 브랜치로** 가져와 합치기"예요. 충돌은 내 브랜치에서 해결되고, PR의 `main` 은 머지 버튼을 누를 때까지 그대로예요.

## TODO 6. 마무리 확인
```bash
git switch main
git pull
git log --oneline --graph
```
`index.html` 메뉴(완성본 `team-site/index.html` 참고):
```html
        <li><a href="index.html">홈</a></li>
        <!-- 이 줄 바로 아래에 내 페이지 링크를 한 줄 추가하세요 -->
        <li><a href="about-minji.html">민지</a></li>
        <li><a href="about-junho.html">준호</a></li>
```
- PR 본문의 `Closes #2`, `Closes #3` 덕분에 머지와 함께 이슈가 닫혀요.
