# React 점검 — 필기 문제 (40점, 40분)

- 코드는 **읽기만** 하세요. 실행해 보지 않고 답을 적어요.
- 답은 공책이나 강사가 나눠 준 답안지에 **번호와 함께** 적어요.
- 이 시간에는 README·강의 자료·검색·AI 도구를 보지 않아요. (모르는 문제는 "모름"이라고 쓰는 것도 좋은 답이에요. 보충할 곳을 정확히 알 수 있거든요.)

---

### 문제 1. JSX 고치기 (3점) — Day 11
아래 JSX에서 **틀린 곳 두 군데**를 찾아 고쳐 쓰세요.
```tsx
function Card() {
  return (
    <div class="card">
      <img src="/images/shirt.jpg" alt="린넨 셔츠">
    </div>
  );
}
```

### 문제 2. props 기본값 (3점) — Day 12
```tsx
function Badge({ label, color = 'gray' }: { label: string; color?: string }) {
  return <span className={`badge badge-${color}`}>{label}</span>;
}

<Badge label="NEW" />
```
화면에 그려지는 HTML을 쓰세요.

### 문제 3. state 스냅숏 (3점) — Day 13
```tsx
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  console.log(count);
}
```
버튼을 **처음 한 번** 눌렀을 때 ① 화면의 숫자 ② 콘솔에 찍히는 값을 쓰세요.

### 문제 4. `&&` 와 0 (3점) — Day 14
```tsx
const likedCount = 0;
return <p>{likedCount && `좋아요 ${likedCount}개`}</p>;
```
① 화면에 무엇이 보이나요? ② "좋아요가 있을 때만 문구를 보여 주려면" 어떻게 고치나요?

### 문제 5. 배열 state에 추가하기 (3점) — Day 15
할 일 목록 `todos` 에 `newTodo` 를 **추가**하는 코드로 **알맞은 것을 모두** 고르세요.
```
① todos.push(newTodo); setTodos(todos);
② setTodos([...todos, newTodo]);
③ setTodos(todos.concat(newTodo));
④ todos[todos.length] = newTodo;
```
(힌트: `concat` 은 두 배열을 이은 **새 배열**을 돌려주는 함수예요.)

### 문제 6. 입력창 (3점) — Day 15
```tsx
const [text, setText] = useState('');
return <input value={text} />;
```
이 입력창에 글자를 치면 어떻게 되나요? 고친 코드를 쓰세요.

### 문제 7. useEffect 실행 시점 (3점) — Day 16
```tsx
useEffect(() => {
  console.log('A');
}, []);

useEffect(() => {
  console.log('B');
}, [searchText]);
```
`npm run build` 로 배포한 사이트(StrictMode 검사 없음)에서 ① 처음 화면이 뜬 뒤 콘솔에 찍히는 것 ② 검색창에 글자를 하나 쳤을 때 **더** 찍히는 것을 쓰세요.

### 문제 8. state는 어디에? (3점) — Day 15·17
① `App` 안에 `Header`(장바구니 개수 표시)와 `ProductListPage`(담기 버튼)가 있어요. 장바구니 state를 둘 컴포넌트와 그 **이유**를 한 문장으로 쓰세요. (2점)
② 페이지가 늘어 담기 버튼이 `App` 에서 여러 층 아래로 내려가자, props 로 계속 넘기기가 번거로워졌어요. Day 17에서 배운 방법으로 바꾸면 `App` 의 내용을 **무엇으로 감싸고**, 담기 버튼 컴포넌트에서는 **무엇으로** 값을 꺼내나요? (1점)

### 문제 9. 주소와 Route (4점) — Day 17
```tsx
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<ProductListPage />} />
    <Route path="/products/:id" element={<ProductDetailPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```
아래 주소에서 그려지는 페이지 컴포넌트 이름을 쓰세요.
① `/products/7` ② `/products/hello` ③ `/products/7/review` ④ `/cart`

### 문제 10. useParams (3점) — Day 17
`/products/3` 에서 아래 `product` 는 무엇이 되나요? 이유와 고친 코드를 쓰세요. (`products` 의 `id` 는 숫자예요)
```tsx
const { id } = useParams<'id'>();
const product = products.find((item) => item.id === id);
```

### 문제 11. CSS Modules (3점) — Day 18
`Card.module.css` 에 `.like-btn { ... }` 을 만들고 JSX에서 `className={styles.like-btn}` 이라고 썼어요. 무엇이 문제이고, 어떻게 고치나요?

### 문제 12. Tailwind (6점) — Day 19
① 디자이너 수치 "안쪽 여백 24px, 위 바깥 여백 8px, 모서리 12px" 를 Tailwind class로 쓰세요. (3점)
② `className="w-full sm:w-55 lg:w-60"` 인 카드는 화면 너비 **375px / 800px / 1280px** 에서 각각 너비가 얼마인가요? (3점)
