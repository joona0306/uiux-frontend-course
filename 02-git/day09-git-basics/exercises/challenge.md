# Day 09 도전 과제 — 이미 커밋해 버린 파일을 기록에서 빼기

이번엔 TODO가 없어요. 상황을 읽고 명령 순서를 스스로 설계해 보세요.

## 상황
민지는 `js-practice` 안에 `password.txt` 를 만들어 사이트 관리자 비밀번호(연습용 가짜 값)를 적어 두었어요.
그런데 `git add .` → `git commit` 을 하면서 **`password.txt` 까지 커밋해 버렸어요.**
뒤늦게 `.gitignore` 에 `password.txt` 를 적었지만, 고친 내용을 저장하고 `git status` 를 봐도 Git이 여전히 이 파일을 추적합니다.

## 할 일
1. 위 상황을 **일부러** 만드세요. (`password.txt` 만들기 → 커밋 → `.gitignore` 에 추가)
2. `password.txt` 파일은 **내 컴퓨터에 그대로 남겨 두고**, Git만 더 이상 추적하지 않게 만드세요.
3. 결과를 커밋하세요.
4. `git status` 에 `password.txt` 가 더 이상 나오지 않고, 탐색기에는 파일이 그대로 있는지 확인하세요.

## 힌트
- `.gitignore` 는 "아직 기록하지 않은 파일"에만 효과가 있어요. 이미 기록 중인 파일은 **기록 목록에서 빼는** 명령이 따로 필요해요.
- 오늘 Step 6의 `git status` 안내문에 이런 줄이 있었어요: `(use "git rm --cached <file>..." to unstage)` — `--cached` 는 "파일은 두고 Git 기록 목록에서만" 이라는 뜻이에요.
- 명령 뒤 `git status` 에 `deleted:` 가 보여도 놀라지 마세요. "Git 목록에서 지운다"는 뜻이지 파일이 지워진 게 아니에요.

## 생각해 보기 (글로 답하기)
- 이렇게 빼도 **예전 커밋 안에는** `password.txt` 내용이 남아 있어요. 그래서 내일 GitHub에 올리면 어떤 문제가 생길까요?
- 그렇다면 비밀번호 같은 파일은 **언제** `.gitignore` 에 적어야 할까요?
