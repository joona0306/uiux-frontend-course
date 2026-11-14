# Day 09 도전 과제 정답 예시

## 1. 상황 만들기
```bash
# js-practice 바로 아래에 password.txt 만들고 연습용 가짜 값 저장
git add password.txt
git commit -m "비밀번호 파일 (실수로 커밋)"
```
`.gitignore` 맨 아래에 `password.txt` 를 추가하고 저장한 뒤:
```bash
git status
```
```
Changes not staged for commit:
	modified:   .gitignore
```
- `password.txt` 를 고쳐 저장하면 `modified: password.txt` 도 계속 보여요. **이미 추적 중인 파일은 `.gitignore` 로 안 빠진다**는 증거예요.

## 2. Git 기록 목록에서만 빼기
```bash
git rm --cached password.txt
```
```
rm 'password.txt'
```
```bash
git status
```
```
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	deleted:    password.txt

Changes not staged for commit:
	modified:   .gitignore
```
- `--cached` 덕분에 **파일은 내 컴퓨터에 남고** Git 목록에서만 빠져요. (`--cached` 를 빼면 파일 자체가 지워지니 주의!)
- `deleted:` 는 "다음 커밋부터 Git이 이 파일을 기록하지 않음"이라는 뜻이에요.

## 3. 커밋하기
```bash
git add .gitignore
git commit -m "password.txt 추적 중단하고 .gitignore에 추가"
```

## 4. 확인
```bash
git status
# → nothing to commit, working tree clean
```
탐색기에는 `password.txt` 가 그대로 있고(흐리게 표시), `git status` 에는 더 이상 나오지 않아요.

## 생각해 보기 — 모범 답
- **예전 커밋에는 비밀번호가 그대로 남아요.** GitHub에 올리면 누구나 그 예전 커밋을 열어 볼 수 있어요. 그래서 진짜 비밀번호가 한 번이라도 올라갔다면 **비밀번호 자체를 바꾸는 것**이 가장 확실한 해결이에요.
- 비밀 파일은 **만들기 전에, 저장소를 만들자마자** `.gitignore` 에 적어 두는 게 정답이에요. 커밋하기 전 `git status` 를 꼭 보는 습관도 함께!
