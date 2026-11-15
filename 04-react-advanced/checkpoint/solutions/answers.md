# React 점검 — 필기 문제 정답과 채점 기준 (40점)

부분 점수 기준은 "**왜 그런지**를 맞게 썼는가"예요. 결과만 맞고 이유가 틀리면 절반을 줘요. 틀린 문제는 옆의 **보충 자료**를 다시 봐요.

| 번호 | 정답 | 배점 · 부분 점수 | 보충 자료 |
|---|---|---|---|
| 1 | `class` → `className`, `<img ...>` → `<img ... />` (닫는 `/`) | 3점 · 하나만 맞으면 1.5점 | Day 11 Step 5·6 |
| 2 | `<span class="badge badge-gray">NEW</span>` | 3점 · `badge-gray` 를 빼먹으면 1점 | Day 12 기본값 |
| 3 | ① `1` ② `0` | 3점 · 하나만 맞으면 1.5점 | Day 13 "set 함수는 다음 그림을 예약해요", React 복습 ① 문제 3 |
| 4 | ① 숫자 `0` ② `{likedCount > 0 && ...}` 처럼 **비교식** | 3점 · ①②각 1.5점 | Day 14 틀려 보기 |
| 5 | ②, ③ (둘 다 **새 배열**) | 3점 · ②만 고르면 2점, ①이나 ④를 고르면 0점 | Day 15 불변성 |
| 6 | 글자가 **안 쳐져요**(읽기 전용, 콘솔 경고). `<input value={text} onChange={(event) => setText(event.target.value)} />` | 3점 · 증상 1점 + 코드 2점 | Day 15 Step 1 |
| 7 | ① `A`, `B` (한 번씩) ② `B` | 3점 · ①2점 ②1점 | Day 16 Step 1·2 |
| 8 | ① **App**. Header(보여 주기)와 ProductListPage(바꾸기)가 **함께** 쓰니 가장 가까운 공통 부모에 둬요 ② Context: `CartProvider`(Provider)로 감싸고, 버튼에서는 `useCart()`(안에서 `useContext`)로 꺼내요 | 3점 · ① 컴포넌트 1점 + 이유 1점, ② 1점(Provider·useCart 둘 다 맞아야) | Day 15 끌어올리기, React 복습 ① 문제 8, Day 17 Step 13~15(Context) |
| 9 | ① ProductDetailPage ② ProductDetailPage ③ NotFoundPage ④ NotFoundPage | 4점 · 하나에 1점 | Day 17 Step 8·11, React 복습 ② 문제 1 |
| 10 | `undefined`. 주소에서 꺼낸 `id` 는 문자열 `'3'`(타입 `string \| undefined`), 데이터 `id` 는 숫자 `3` 이라 `===` 가 거짓. `item.id === Number(id)`. (TS가 `error TS2367` 로 미리 알려 준다고 덧붙이면 잘 이해한 것) | 3점 · 결과 1점 + 이유 1점 + 코드 1점 | Day 17 Step 9 |
| 11 | `styles.like-btn` 은 JS에서 `styles.like` **빼기** `btn` 으로 읽혀요(TS: `error TS2304: Cannot find name 'btn'.`, 실행하면 화면이 하얘지고 `btn is not defined`). CSS 이름을 camelCase `.likeBtn` 으로 바꾸고 `styles.likeBtn` | 3점 · 문제점 1.5점 + 고친 방법 1.5점 | Day 18 Step 3 틀려 보기 |
| 12 | ① `p-6 mt-2 rounded-xl` ② 375px: 꽉 채움(`w-full`) / 800px: 220px / 1280px: 240px | 6점 · ① class 하나에 1점 ② 하나에 1점 | Day 19 대응표·Step 7, React 복습 ② 문제 7·8 |

## 해설 메모 (강사가 풀이할 때)
- 3번: state는 **그 그림의 사진**이라 함수 안에서 바로 바뀌지 않아요. "두 번 불렀는데 왜 1이지?"를 학생 스스로 말하게 해 보세요.
- 5번: ③ `concat` 은 수업에서 거의 안 썼지만 힌트로 뜻을 줬어요. "새 배열이면 된다"는 **원리**를 아는지 보는 문제예요.
- 7번: 개발 중(`npm run dev`)에는 StrictMode 때문에 처음에 `A`, `B` 가 두 번씩 찍힐 수 있다는 것을 **덧붙여 쓴 학생**은 잘 이해한 거예요(감점 없음).
- 9번: `/products/hello` 를 404로 답하는 학생이 많아요. "`:id` 자리에는 아무 글자나 들어온다 → 상세 페이지 안에서 '찾을 수 없어요'를 처리한다"를 다시 짚어 주세요.
- 12번 ②: 800px은 `sm`(640) 이상, `lg`(1024) 미만이에요. `md:` 가 없으니 `sm:w-55` 가 그대로 이어져요.
