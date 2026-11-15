# Day 27 도전 과제 정답 예시

## 1~2. 각자 브랜치에서 색 바꾸기
```bash
# A
git switch main
git pull
git switch -c style/menu-color-blue
# style.css 의 .menu a 에서 color: #3b5bdb; → color: #1971c2;
git commit -am "style: 메뉴 링크 색을 진한 파랑으로"
git push -u origin style/menu-color-blue

# B
git switch main
git pull
git switch -c style/menu-color-green
# style.css 의 .menu a 에서 color: #3b5bdb; → color: #2b8a3e;
git commit -am "style: 메뉴 링크 색을 초록으로"
git push -u origin style/menu-color-green
```
- 브랜치·커밋 종류가 `style` 인 이유: 동작은 그대로이고 **모양(CSS)만** 바꿨기 때문이에요.

## 3~4. A 머지 후 B의 충돌
A의 PR을 머지한 뒤, B가 최신 `main` 을 합치면:
```bash
git switch main
git pull
git switch style/menu-color-green
git merge main
```
```
Auto-merging style.css
CONFLICT (content): Merge conflict in style.css
Automatic merge failed; fix conflicts and then commit the result.
```
```css
.menu a {
<<<<<<< HEAD
  color: #2b8a3e;
=======
  color: #1971c2;
>>>>>>> main
  text-decoration: none;
}
```

## 5. PR 댓글로 합의 (예시)
> **A**: 헤더 로고와 버튼이 파랑 계열이라 링크도 파랑이면 한 가지 '누를 수 있는 색'으로 통일돼요.
> **B**: 주제가 친환경이라 초록을 쓰고 싶었는데, 버튼 색과 다르면 링크인지 헷갈릴 수 있겠네요. 파랑으로 할게요. 초록은 강조 배지 색으로 따로 정해요.

## 6. 합의대로 해결 (A의 색 = main 쪽)
```css
.menu a {
  color: #1971c2;
  text-decoration: none;
}
```
VS Code의 **Accept Incoming Change** 를 눌러도 같은 결과예요(`main` 에서 들어오는 쪽).
```bash
git add style.css
git commit -m "style: 메뉴 링크 색 충돌 해결 (팀 합의로 진한 파랑)"
git push
```
- 커밋 메시지에 **결정 이유**를 짧게 남기면, 나중에 기록만 보고도 왜 이 색인지 알 수 있어요.
- B의 PR은 이제 `main` 과 색이 같아 **실제로 바뀌는 내용이 없어질 수** 있어요. 그렇다면 머지 대신 PR을 닫아도(Close) 괜찮아요. 합의 결과를 PR 댓글에 남겨 두는 것이 중요해요.

## 생각해 보기 — 모범 답
- 색·간격·글꼴 같은 값을 **디자인 토큰**(F05 Variables와 스타일에서 처음 배운 것. 예: `--color-link: #1971c2;`)으로 **프로젝트 첫날 정해 두면**, 각자 색을 새로 고를 일이 줄어 같은 줄을 동시에 고치는 충돌도 줄어요.
- 공통 파일(`style.css`, 메뉴 같은 공용 컴포넌트)은 **담당자를 정하거나**, 고치기 전에 이슈로 먼저 알리는 규칙도 효과가 있어요.
