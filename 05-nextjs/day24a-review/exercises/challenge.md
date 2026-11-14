# Next.js 복습 도전 과제 — 프로젝트 검색

이번엔 TODO 가 없어요. 기본 과제(TODO 4)의 `ProjectList` 에 기능을 더해 보세요.

## 요구사항
1. 태그 버튼 줄 **위에** `프로젝트 이름 검색` 입력창을 두세요. 제목에 검색어가 들어간 프로젝트만 보여요.
2. 검색과 태그가 **함께** 적용돼요. 예) `웹` 태그를 고른 채 `카페` 를 치면 0개.
3. 0개면 `조건에 맞는 프로젝트가 없어요.` 를 보여 주세요.

## 힌트
- `ProjectList` 는 이미 클라이언트 컴포넌트라 `useState` 를 하나 더 쓰면 돼요. (Day 23 기본 과제의 검색창과 같은 모양)
- 거르는 조건은 `const matchTag = ...;` `const matchSearch = ...;` 두 개를 `&&` 로. state에는 그대로, 거를 때만 `trim()`.
- 0개 문구는 `{visibleProjects.length === 0 && (...)}` — `&&` 왼쪽은 비교식.
- 데이터 읽기는 여전히 `page.tsx`(서버)에서. 클라이언트 파일에서 데이터를 새로 import 하지 않아도 돼요.

정답 예시는 `solutions/components/ProjectList.tsx` 에 있어요.
