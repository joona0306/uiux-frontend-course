# Day 10 도전 과제 정답 예시

아이디가 `minji-kim` 이라고 가정한 예시예요. 프로필 README 예시는 `profile-readme-example.md` 에 있어요.

## 1~3. 로컬 저장소 만들고 첫 커밋
```bash
# 바탕화면/minji-kim 폴더를 VS Code로 열고 README.md 작성 후
git init
git add README.md
git commit -m "프로필 README 작성"
```
- `git init` 은 **이 폴더에서 한 번**. `js-practice` 안에서 하지 않는 이유: 저장소 안에 저장소가 생기면 바깥 저장소가 안쪽 파일을 제대로 기록하지 못해요.

## 4. GitHub에 같은 이름 저장소 만들고 push
GitHub: **+ → New repository** → Repository name `minji-kim` → **Public** → README 추가 옵션 끔 → **Create repository**
```bash
git remote add origin https://github.com/minji-kim/minji-kim.git
git remote -v
git push -u origin main
```
- README 추가 옵션을 끄는 이유: 로컬에 이미 커밋이 있으므로, GitHub에도 커밋이 생기면 첫 push가 `rejected` 돼요.

## 5. 확인
`https://github.com/minji-kim` 첫 화면 위쪽에 README 내용이 보이면 성공이에요.

안 보일 때 확인 순서:
1. 저장소 이름이 아이디와 **글자·대소문자까지** 같은가?
2. Public 인가?
3. README.md가 폴더 안이 아니라 **맨 바깥**에 있는가? (GitHub 저장소 첫 화면 파일 목록에 바로 보여야 함)
4. push가 성공했는가? (`git status` 가 `up to date with 'origin/main'`)

## 더 해 보기 — 이미지
```markdown
![Day 08 상품 카드 앱 화면](screenshot.png)
```
```bash
git add screenshot.png README.md
git commit -m "프로필 README에 앱 화면 캡처 추가"
git push
```
- `screenshot.png` 만 쓰면 **README와 같은 폴더**의 파일을 뜻해요(상대 경로). 이미지 파일을 커밋하지 않으면 GitHub에서 깨진 이미지로 보여요.
