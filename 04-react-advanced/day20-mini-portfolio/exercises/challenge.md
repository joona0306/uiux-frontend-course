# Day 20 도전 과제 — 포트폴리오에 기능 더하기

기본 가이드(Step 1~8)와 체크리스트를 모두 끝냈다면 하나 이상 골라 해 보세요. TODO는 없어요.

## ① Projects 페이지 — 태그로 거르기
- `/projects` 위쪽에 `전체`, `모바일`, `UX 리서치`, `웹` … 태그 버튼을 만들고, 누른 태그가 들어 있는 프로젝트만 보여 주세요.
- 고른 버튼은 검은 배경으로 강조 (Day 19 Step 6의 필터 버튼과 같아요).

힌트
- 고른 태그는 바뀌는 값 → `useState('전체')`
- 태그 버튼 목록: 프로젝트마다 `tags` 배열이 있어요. `forEach` 를 두 번 겹쳐 돌며, 아직 없는 태그만 새 배열에 `push` 해 보세요. "배열에 이미 있나?"는 `배열.includes(값)` 으로 물어요(`true`/`false`).
- 거르기: Day 16 상품 앱의 카테고리 필터 `selectedCategory === '전체' || product.category === selectedCategory` 와 같은 모양이에요. 다른 점은 태그가 **배열**이라 `===` 대신 `project.tags.includes(selectedTag)` 로 물어본다는 것뿐!

## ② 상세 페이지 — "다른 프로젝트" 보기
- 상세 페이지 맨 아래에 **지금 프로젝트를 뺀** 나머지 프로젝트 카드를 보여 주세요.

힌트
- `projects.filter((item) => item.slug !== project.slug)`
- 카드는 이미 만든 `ProjectCard` 를 그대로 다시 써요.
- 아래쪽 카드를 누르면 주소는 바뀌는데 **화면이 아래로 내려간 채**예요. 같은 페이지 컴포넌트가 다시 그려질 뿐이라 스크롤이 그대로거든요. `slug` 가 바뀔 때마다 `window.scrollTo(0, 0)` 을 부르려면? (Day 16의 `useEffect` 와 의존성 배열 `[slug]`)

## ③ 나만의 꾸미기 (자유)
- 아래쪽에 footer(저작권 한 줄, 이메일 링크) 추가
- Home 첫 화면을 `md` 이상에서 "글 왼쪽 + 사진 오른쪽" 2단으로

정답 예시는 `solutions/src/pages/ProjectsPage.tsx` (①), `solutions/src/pages/ProjectDetailPage.tsx` (②) 에 있어요. 먼저 스스로 해 본 다음 비교하세요.
