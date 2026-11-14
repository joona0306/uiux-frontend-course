# Day 09 기본 과제 정답 예시

해시(예: `3f2a1c0`)와 숫자는 사람마다 달라요. 메시지·아이디어 문구도 달라도 정답이에요.

## TODO 1. 폴더와 파일을 만들고 상태 확인하기
```bash
git status
```
```
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	portfolio-notes/

nothing added to commit but untracked files present (use "git add" to track)
```
- 새 폴더라 **Untracked**(처음 보는 파일)에 나와요. 폴더 안의 파일이 처음 보이면 Git은 폴더 이름으로 묶어 보여 줘요.

## TODO 2. ideas.md 만 담고 커밋하기
```bash
git add portfolio-notes/ideas.md
git commit -m "포트폴리오 아이디어 메모 추가"
```
```
[main 3f2a1c0] 포트폴리오 아이디어 메모 추가
 1 file changed, 1 insertion(+)
 create mode 100644 portfolio-notes/ideas.md
```
- `git add .` 대신 경로를 적으면 **그 파일만** 담겨요. 커밋을 작게 나누고 싶을 때 써요.

## TODO 3. 담기 전에 바뀐 내용 확인하기
```bash
git diff
```
```
 # 포트폴리오 아이디어
+- 카드 UI 모음 페이지
```
- 추가한 줄 앞에 `+` 가 붙어요(초록). `git diff` 는 **아직 담지 않은** 변경만 보여 줘요.

## TODO 4. TODO 3의 변경을 커밋하기
```bash
git add .
git commit -m "포트폴리오 아이디어에 카드 UI 모음 추가"
```
- 메시지는 "수정"처럼 뭉뚱그리지 말고 **무엇을** 했는지 쓰면 정답이에요.

## TODO 5. 비밀 초안 파일을 Git이 무시하게 하기
`.gitignore` 맨 아래에 추가:
```gitignore
portfolio-notes/draft-secret.txt
```
```bash
git status
# → draft-secret.txt 는 안 보이고 modified: .gitignore 만 보임
git add .gitignore
git commit -m ".gitignore에 포트폴리오 비밀 초안 제외 추가"
```
- `draft-secret.txt` 한 줄만 적어도 동작해요(어느 폴더에 있든 그 이름이면 무시). 경로까지 적으면 **그 위치의 파일만** 무시해서 더 정확해요.
- `draft-secret.txt` 는 **커밋한 적이 없어서** `.gitignore` 가 바로 효과를 내요. (이미 커밋한 파일이면 도전 과제처럼 따로 빼야 해요.)

## TODO 6. 오늘 커밋 목록 보기
```bash
git log --oneline
```
```
9d8e7f6 (HEAD -> main) .gitignore에 포트폴리오 비밀 초안 제외 추가
5b4c3d2 포트폴리오 아이디어에 카드 UI 모음 추가
3f2a1c0 포트폴리오 아이디어 메모 추가
...
```
- 개수는 따라 치기에서 만든 커밋까지 포함해 사람마다 달라요. 따라 치기를 모두 했다면 **기본 과제 3개를 더해 대략 10개 안팎**이에요.
