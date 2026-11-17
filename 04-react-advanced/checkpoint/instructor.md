# React 점검 — 강사용 안내 (과정 123~124일차, Day 20 다음)

> 학생에게 이 파일을 나눠 주지 않아요. 학생용은 `README.md`, `exercises/` 예요.
> 목적은 **줄 세우기가 아니라 보충할 곳 찾기**예요. Next.js 단원(Day 21~)은 React 문법을 그대로 쓰므로, 여기서 비어 있는 곳을 메우고 넘어가야 해요.

## 1. 이틀 운영 (하루 4교시 기준)

하루 4교시(교시마다 수업 50분 + 쉬는 시간 10분) × 이틀 = 수업 400분. "수업 분"은 쉬는 시간을 뺀 누적 시간이고, README 절마다 적힌 시간과 같아요.

| 언제 (수업 분) | 할 일 | 자료 |
|---|---|---|
| 첫날 1교시 (0–20분) | 오늘 진행 안내, 규칙(자료 열람 범위·AI 금지) 공지 | README "오늘 진행 순서" |
| 첫날 1교시 (20–40분) | 워밍업 따라 치기 (Step 1·2) — 손 풀기, 점수 없음 | README 1장, `examples/` |
| 첫날 1~2교시 (40–80분) | **필기 문제** 40점 (자료 열람 금지). 끝나면 답안 걷기 | `exercises/questions.md` |
| 첫날 2~4교시 (80–200분) | **코딩 문제** 60점 (README·examples 열람 허용, solutions·AI 금지) | `exercises/coding-test.md`, `exercises/test-shop/` |
| 첫날 수업 뒤 | 강사 채점 | `solutions/answers.md`, 아래 3장 |
| 둘째 날 1교시 (200–250분) | 전체 풀이: 많이 틀린 문제 3개 + 버그 8개 시연 | `solutions/test-shop/` |
| 둘째 날 1~4교시 (250–379분) | **결과별 보충** (4장 처방표) — 소그룹 | 각 회차 README |
| 둘째 날 4교시 (379–400분) | 개인 피드백 한 줄 + 자기 점검표 + 커밋 | README 체크리스트 |

> 💡 코딩 문제는 시간이 빠듯하면 버그 8개만 필수로 하고 기능 2개는 보충 시간에 이어서 하게 해도 돼요. 이 경우 채점은 버그 32점 + 품질 10점을 42점 만점으로 환산(× 60/42)해요.

## 2. 코딩 문제 — 버그 8개와 정답

학생이 보는 순서대로 적었어요. (앞 버그를 고쳐야 뒤 버그가 보여요)

| # | 파일 | 버그 | 학생이 보는 증상 (실제 메시지) | 정답 | 확인하는 개념 |
|---|---|---|---|---|---|
| 1 | `main.tsx` | `<BrowserRouter>` 로 안 감쌈 | 화면 하양 + `Uncaught Error: useRoutes() may be used only in the context of a <Router> component.` | `import { BrowserRouter } from 'react-router'` + `<BrowserRouter><App /></BrowserRouter>` | Day 17 Step 2 |
| 2 | `pages/HomePage.tsx` | `onClick={setSelectedCategory(category)}` | VS Code 빨간 밑줄·`npm run build`: `error TS2322: Type 'void' is not assignable to type 'MouseEventHandler<HTMLButtonElement> \| undefined'.` / 실행하면 화면 하양 + `Uncaught Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.` | `onClick={() => setSelectedCategory(category)}` | Day 13 틀려 보기 |
| 3 | `pages/HomePage.tsx` | `<ProductCard>` 에 `key` 없음 | Console: `Each child in a list should have a unique "key" prop.` … `Check the render method of \`HomePage\`.` | `key={product.id}` | Day 14 Step 4 |
| 4 | `pages/HomePage.tsx` | `grid-cols-2 sm:grid-cols-1 lg:grid-cols-4` | 오류 없음. 폰 크기에서 2칸, 태블릿에서 1칸 (사양과 반대) | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | Day 19 Step 7 모바일 우선 |
| 5 | `App.tsx` | `likedIds.push(id); setLikedIds(likedIds);` | 오류 없음. 하트를 처음 누르면 안 바뀜 | `setLikedIds([...likedIds, id])` | Day 15 불변성 |
| 6 | `pages/ProductDetailPage.tsx` | `item.id === id` | Console 오류는 없음. 모든 상세가 `상품을 찾을 수 없어요`. TS는 `error TS2367: This comparison appears to be unintentional because the types 'number' and 'string \| undefined' have no overlap.` 로 알려 줌 | `item.id === Number(id)` | Day 17 Step 9 |
| 7 | `App.tsx` | `element={AboutPage}` | TS: `error TS2322: Type '() => Element' is not assignable to type 'ReactNode'.` / 실행하면 `/about` 본문이 비고 Console: `Functions are not valid as a React child. This may happen if you return AboutPage instead of <AboutPage /> from render. ...` | `element={<AboutPage />}` | Day 17 Step 4 틀려 보기 |
| 8 | `components/Layout.tsx` | 소개 메뉴가 `<a href="/about">` | 오류 없음. 찜한 뒤 소개 → 상품으로 오면 찜이 모두 사라짐, 소개 메뉴가 굵어지지 않음 | `<NavLink className={getNavClassName} to="/about">` | Day 17 Step 5·7 |

> 🔎 **`npm run lint` 허용 여부**: 허용해요(README·examples 열람과 같은 "도구 사용"으로 봐요). 시험 프로젝트의 `oxlint` 는 버그 3(key)을 `react(jsx-key)` 경고로 보여 주는데, 나머지 7개는 잡지 못해요. 린트로 찾아도 버그 3은 만점이에요. 단, 학생에게 먼저 알려 주지는 않아요 — `npm run lint` 는 Day 24에서 본격적으로 배우므로, 스스로 떠올려 쓴 학생은 관찰 메모에 적어 두세요.

> 🔎 **TypeScript로 바뀐 점(2026-11-15 확인)**: `exercises/test-shop` 에서 `npx tsc -b` 를 돌리면 버그 **2·6·7** 이 타입 오류(TS2322·TS2367·TS2322)로 나와요. 버그 1·3·4·5·8 은 TS가 못 잡아요(3은 `npm run lint` 의 `react(jsx-key)` 경고). TS 메시지로 찾았어도 만점이에요 — 실무에서도 타입 오류부터 읽어요. 기록표의 "증상" 칸에 TS 메시지를 적어도 맞게 봐요.

> 버그 4·5·8은 **어떤 오류 메시지도 없는** 버그예요(6은 Console은 조용하지만 TS가 알려 줘요). "사양표와 다르다"를 스스로 발견하는지가 핵심이에요. 30분이 지나도 못 찾으면 "사양표의 각 줄을 직접 눌러 보세요"까지만 힌트를 줘요.

### 기능 2개 정답
- 기능 1 검색창: `solutions/test-shop/src/pages/HomePage.tsx` (`searchText` state, `matchSearch`, 제어 입력창, 0개 문구)
- 기능 2 404: `solutions/test-shop/src/pages/NotFoundPage.tsx` + `App.tsx` 의 `<Route path="*" ... />` (맨 아래)

## 3. 채점 기준

### 필기 40점
`solutions/answers.md` 의 부분 점수 표대로. 이유가 틀리면 절반.

### 코딩 60점
| 영역 | 배점 | 기준 |
|---|---|---|
| 버그 8개 | 각 4점 = 32점 | 고침 2점 + 기록표의 원인 설명 2점. 다른 방법으로 고쳤어도 원리가 맞으면 만점 (예: 버그 5를 `concat` 으로) |
| 기능 1 검색창 | 9점 | 제어 입력창 3 · 카테고리와 함께 거르기(`&&`) 3 · 0개 문구(비교식) 3 |
| 기능 2 404 | 9점 | 파일·컴포넌트 3 · `path="*"` Route가 Layout 안 맨 아래 3 · `Link` 로 홈 이동 3 |
| 품질 | 10점 | 이유 주석 4 · `npm run build` 통과 3 · 코드 규칙(2칸·작은따옴표·이름) 3 |

### 결과 구간
| 합계 (100점) | 판정 | 다음 행동 |
|---|---|---|
| 80점 이상 | 통과 | 보충 시간에 도전 과제(`exercises/challenge.md`) → Day 21 예습(README 1장 읽기) |
| 60–79점 | 부분 보충 | 4장 처방표에서 **틀린 영역만** 보충 과제 1개씩 |
| 60점 미만 | 집중 보충 | 강사와 소그룹. 4장 처방표의 "집중" 과제 + 다음 날 아침 20분 재점검(필기 틀린 문제 다시 풀기) |

> 점수는 학생 본인에게만 알려요. 피드백은 "잘한 점 1개 + 보충할 곳 1개 + 그 자료 위치"로 짧게.

## 4. 보충 학습 처방표 (틀린 곳 → 할 것)

| 틀린 곳 | 보충 (부분) | 보충 (집중) |
|---|---|---|
| 필기 1·2, 버그 3 (JSX·props·key) | Day 12 README "바꿔보기" 다시 하기 | Day 14 기본 과제를 **보지 않고** 다시 |
| 필기 3·6, 버그 2 (state·이벤트·제어 입력) | React 복습 ① 문제 3·6·8 다시 풀고 설명하기 | React 복습 ① 작은 실습 Step 4(폼) 다시 |
| 필기 4, 기능 1 (조건부·거르기) | Day 14 Step 2 틀려 보기 다시 | Day 16 Step 8·9 따라 치기 다시 |
| 필기 5·8, 버그 5 (불변성·끌어올리기·Context) | React 복습 ① 문제 7·9 + 피드백 보드 TODO 3, 필기 8②가 틀리면 Day 17 Step 13~15 다시 | React 실습(Day 16a) Step 6~8 다시 |
| 필기 7 (useEffect) | Day 16 Step 1·2 다시 | Day 16 기본 과제 다시 |
| 필기 9·10, 버그 1·6·7·8, 기능 2 (Router) | React 복습 ② 문제 1~4 | React 복습 ② 작은 실습 Step 2·4·6 다시 |
| 필기 11 (CSS Modules) | Day 18 Step 3 틀려 보기 | Day 18 기본 과제 다시 |
| 필기 12, 버그 4 (Tailwind·반응형) | React 복습 ② 문제 7~10 | Day 19 Step 7 + React 복습 ② Step 3 다시 |

> 현재 기수 일정(`docs/현재-기수-일정표.md`)처럼 이 점검 회차를 빼고 진행하는 경우, 이 처방표와 `exercises/` 는 **Next.js 실습(day24b) 시작 전 보충 과제**로 쓸 수 있어요.

## 5. 관찰 체크 (코딩 시간에 돌아다니며)
- [ ] 화면이 하얄 때 **Console부터** 여는가? (Network·Elements를 먼저 헤매지 않는가)
- [ ] 오류 메시지의 **파일 이름과 컴포넌트 이름**(`Check the render method of HomePage`)을 읽는가?
- [ ] 오류가 없는 버그(4·5·8)를 사양표와 비교해 찾는가, 아니면 손을 놓는가?
- [ ] VS Code 빨간 밑줄·`error TS...` 를 파일:줄:칸부터 읽는가?
- [ ] 고친 뒤 **직접 눌러서** 확인하는가?
- [ ] 한 번에 여러 곳을 고치지 않고 **하나씩** 고치고 저장하는가?

## 6. 준비물 확인 (전날)
- `exercises/test-shop/` 과 `solutions/test-shop/` 을 강의실 PC에서 `npm install` → `npm run build` 해 보기 (2026-11-14 기준 둘 다 통과 확인)
- 필기 답안지(문제 번호 1~12 칸) 인쇄 또는 온라인 양식
- 기록표 양식 (`exercises/coding-test.md` 아래 표)
