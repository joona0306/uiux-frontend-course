# Day 10 기본 과제 정답 예시

주소의 `minji-kim` 은 예시 아이디예요. 해시와 날짜는 사람마다 달라요.

## TODO 1
내 저장소 주소: `https://github.com/minji-kim/js-practice`

## TODO 2·3 — 완성된 README.md 예시
`readme-solution.md` 파일에 전체 예시가 있어요. 핵심만 보면:

```markdown
## 결과물
- [Day 08 상품 카드 앱 보기](js-day08/)
- [배포 주소로 보기](https://minji-kim.github.io/js-practice/js-day08/)

### 구현한 기능
- [x] products.json을 불러와 상품 카드로 보여 주기
- [x] 이름 검색과 카테고리 버튼으로 거르기
- [x] 하트 버튼으로 좋아요 토글

## 만든 사람
- 이름: 김민지
- GitHub: [minji-kim](https://github.com/minji-kim)
```
- 링크 두 개의 차이: `js-day08/` 은 **상대 경로**(저장소 안 폴더), `https://...` 은 **전체 주소**. README 안에서는 둘 다 동작하지만, 다른 곳(메신저, 이력서)에 붙일 때는 전체 주소를 써야 해요.
- 체크박스는 `- [x]` 처럼 `[` 와 `]` 사이에 소문자 `x` 를 넣으면 체크된 상자가 돼요. `-` 뒤와 `]` 뒤에 띄어쓰기 필수.

커밋 메시지 예:
```bash
git add README.md
git commit -m "README 회차 표 완성과 만든 사람 추가"
git push

git add README.md
git commit -m "README에 배포 주소와 구현 기능 목록 추가"
git push
```

## TODO 4
```bash
git pull
```
```
From https://github.com/minji-kim/js-practice
   6742d81..fb95704  main       -> origin/main
Updating 6742d81..fb95704
Fast-forward
 README.md | 1 +
 1 file changed, 1 insertion(+)
```
- 내 컴퓨터에 새 커밋이 없었기 때문에 합칠 필요 없이 `Fast-forward`(앞으로 감기)로 끝나요.

## TODO 5
- README 화면 주소: `https://minji-kim.github.io/js-practice/`
- Day 08 앱 주소: `https://minji-kim.github.io/js-practice/js-day08/`
- 휴대폰에서 상품 카드가 안 보이면 Day 08 코드의 `fetch` 경로가 `/`로 시작하지 않는지(상대 경로인지) 확인하세요.
