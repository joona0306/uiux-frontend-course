# JS 마무리 실습 — 퍼블리싱 실습 페이지에 동작 붙이기

> 📅 과정 87~88일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 88분 · 훈련생 실습 총 312분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> W18~W20에서 만든 MY SHOP 가을 기획전 페이지, 기억나죠? "메뉴" 버튼은 눌러도 반응이 없고, 슬라이드는 첫 장에 멈춰 있고, "쿠폰 받기"를 눌러도 아무 일도 없었어요.
> 오늘은 그 페이지에 **JS로 동작만** 붙여요. 퍼블리셔가 만든 화면에 개발자가 숨을 불어넣는 순서 그대로예요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘 할 일 → 완료 기준 → 막히면 볼 곳

> ⏱ [첫날 1교시] 강사 설명 7분

| 오늘 할 일 | 완료 기준 | 막히면 볼 곳 |
|---|---|---|
| ① 메뉴 (Step 1~3) | 375px에서 "메뉴" → 펼침/접힘, `aria-expanded` 가 `true`/`false` 로 바뀜, Esc로 닫힘 | `examples/js/main.js`, 인터랙션 ① (73~74일차) |
| ② 슬라이드 (Step 4~6) | 이전·다음·화살표 키로 1 → 2 → 3 → 1 로 돌고, "2 / 3" 글자가 바뀜 | 인터랙션 ② (75~76일차) |
| ③ 모달·질문 (Step 7~9) | 쿠폰 모달이 열리고 Esc·닫기·바깥 클릭으로 닫힘, 질문은 하나만 열림 | 인터랙션 ②(75~76일차, `<dialog>`), 인터랙션 ①(73~74일차, `<details>`) |
| ④ 기본 과제 (북카페 페이지) | `exercises/` 의 TODO 6개 완료, 같은 확인을 통과 | `solutions/js/exercise.js` |

> 🧑‍🏫 **강사 체크포인트** — 첫날 끝: 모두 Step 6까지, 375px에서 메뉴·슬라이드 시연 / 둘째 날 2교시: Step 9까지, 키보드만으로 모달 열고 닫기 / 둘째 날 끝: 기본 과제 TODO 6개, 도전 과제 진행 확인

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 이미 있는 HTML·CSS의 클래스 이름을 찾아 JS로 동작을 붙일 수 있다.
- [ ] "이벤트 → 상태 바꾸기 → 화면 반영" 흐름으로 메뉴·슬라이드를 만들 수 있다.
- [ ] `aria-expanded`, 키보드(Esc·화살표), 포커스까지 챙겨 누구나 쓸 수 있게 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 상태 (state) | 화면이 기억해야 할 값. 오늘은 `isMenuOpen`(메뉴 열림?), `currentIndex`(지금 몇 번째 슬라이드?) (Day 08) |
| `setAttribute('이름', '값')` (셋 애트리뷰트) | 요소의 HTML 속성 값을 바꾸기. `aria-expanded` 처럼 `data-`·`aria-` 속성에 많이 써요 |
| `aria-expanded` | "이 버튼이 여는 것이 지금 펼쳐졌나?"를 스크린 리더에게 알려 주는 속성. 값은 글자 `'true'`/`'false'` |
| `!` (낫) | 참/거짓을 **뒤집기**. `!true` → `false` |
| `keydown` 이벤트 / `event.key` | 키를 누를 때 / 누른 키 이름. `'Escape'`, `'ArrowLeft'`, `'ArrowRight'` (Day 06 도전 과제) |
| `.focus()` (포커스) | 그 요소로 키보드 포커스를 옮기기 |
| `%` (나머지) | 나눈 나머지. `3 % 3` → `0`, `2 % 3` → `2` (Day 01) |
| `style.transform` | 요소의 `transform` 값을 JS로 바꾸기. 슬라이드 기차를 옆으로 밀 때 써요 |
| `showModal()` / `close()` | `<dialog>` 를 **모달로** 열기 / 닫기 |
| `toggle` 이벤트 | `<details>` 가 열리거나 닫힌 **뒤에** 일어나는 이벤트 |
| `.open` | `<details>` 가 열려 있으면 `true`. `false` 를 넣으면 접혀요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 6분 (합계 9분)

1. 강의 자료 `00-web/w20-publishing-3/examples/` 폴더를 통째로 복사해서 바탕화면(또는 수업 폴더)에 붙여 넣고, 이름을 `my-shop-js` 로 바꿉니다. (내가 W20에서 끝낸 `my-shop-season` 폴더를 써도 돼요. 클래스 이름이 같다면요.)
2. VS Code 메뉴 **File → Open Folder…** 로 `my-shop-js` 를 엽니다.
3. `js` 폴더를 만들고 그 안에 `main.js` 파일을 새로 만듭니다.

```
my-shop-js/
├─ index.html     ← 맨 아래에 <script> 한 줄만 추가
├─ css/           ← 오늘은 안 건드려요
├─ images/
└─ js/
   └─ main.js     ← 오늘 직접 침
```

> 💡 오늘은 **CSS를 한 줄도 고치지 않아요.** 메뉴가 열린 모양(`.site-nav.is-open`), 모달 뒤의 어두운 막(`::backdrop`), 슬라이드가 미끄러지는 움직임(`.slider-track` 의 `transition`)은 W19·W20에서 퍼블리셔(여러분)가 다 만들어 뒀어요. JS는 **클래스·속성을 바꾸기만** 하면 돼요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## Step 1. 시작 폴더 준비와 스크립트 연결

> ⏱ [첫날 1교시] 훈련생 실습 13분

⏱ 바로 아래 본문 — 훈련생 실습 10분

`index.html` 맨 아래, `</dialog>` 아래이자 `</body>` 바로 위에 칩니다.

```html
  </dialog>

  <!-- ===== Step 1. 시작 폴더 준비와 스크립트 연결 ===== -->
  <script type="module" src="js/main.js"></script>
</body>
```

`js/main.js` 에는 확인용으로 한 줄만 쳐 보세요.

```js
console.log('MY SHOP JS 연결 완료');
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`index.html` 을 **Open with Live Server** 로 열고 F12 → Console에 `MY SHOP JS 연결 완료` 가 보이면 성공. 확인했으면 이 `console.log` 줄은 **지워 주세요.**

> 💡 `type="module"` 이라서 Day 07처럼 **파일을 더블클릭해 열면 동작하지 않아요.** 꼭 Live Server로 여세요. 모듈은 HTML을 다 읽은 뒤에 실행돼서, 요소를 찾을 때 문제가 없어요.

---

## Step 2. 모바일 메뉴 열고 닫기

> ⏱ [첫날 1~2교시] 강사 설명 총 14분 · 훈련생 실습 총 24분 (합계 38분)

### 개념 이해

⏱ 강사 설명 5분

Day 08 앱의 규칙 그대로예요. **상태 하나**(`isMenuOpen`)를 두고, 버튼을 누르면 상태를 뒤집고, `renderMenu()` 가 상태를 보고 화면을 맞춰요.

| 상태 `isMenuOpen` | `.site-nav` 클래스 | 버튼 `aria-expanded` |
|---|---|---|
| `false` (처음) | `site-nav` | `"false"` |
| `true` | `site-nav is-open` | `"true"` |

### ✍️ 따라 치기

⏱ 훈련생 실습 16분

`js/main.js` 에 칩니다. (앞으로 모든 Step은 따로 말이 없으면 `main.js` 맨 아래에 이어서 칩니다.)

```js
// ===== Step 2. 모바일 메뉴 열고 닫기 =====
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');
let isMenuOpen = false; // 메뉴가 열려 있나? (상태)
```

이어서 바로 아래에 칩니다.

```js
// 상태를 보고 화면에 반영하는 함수
function renderMenu() {
  siteNav.classList.toggle('is-open', isMenuOpen);
  // 화면 읽기 프로그램에게 "지금 펼쳐졌어요/접혔어요"를 알려 줘요 (속성 값은 글자)
  menuButton.setAttribute('aria-expanded', isMenuOpen ? 'true' : 'false');
}
```

이어서 바로 아래에 칩니다.

```js
menuButton.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen; // 열려 있으면 닫고, 닫혀 있으면 열기
  renderMenu();
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

1. DevTools 기기 모드(**Toggle device toolbar**)에서 폭을 `375` 로.
2. "메뉴"를 누르면 메뉴 4개가 펼쳐지고, 다시 누르면 접혀요.
3. F12 → Elements에서 `<button class="menu-btn" ...>` 을 보면서 눌러 보세요. `aria-expanded="false"` ↔ `"true"` 가 바뀌는 게 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `classList.toggle('is-open', isMenuOpen)` | 두 번째 값이 `true` 면 붙이고, `false` 면 떼요 (Day 08 Step 8과 같은 모양) |
| `isMenuOpen ? 'true' : 'false'` | 참이면 글자 `'true'`, 거짓이면 글자 `'false'` (삼항 연산자, Day 02) |
| `isMenuOpen = !isMenuOpen` | 지금 값을 **뒤집어서** 다시 넣기 |

### 💡 왜 `aria-expanded` 까지 바꿀까?

⏱ 강사 설명 3분

눈으로 보는 사람은 메뉴가 펼쳐진 걸 바로 알지만, 스크린 리더 사용자는 버튼에서 "메뉴, 접힘" / "메뉴, 펼쳐짐" 같은 안내를 들어야 알 수 있어요. 버튼과 메뉴는 W18에서 `aria-controls="site-nav"` 로 이미 이어 뒀어요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

`document.querySelector('.menu-btn')` 을 `'.menu-button'` 으로 바꾸고 저장해 보세요.

```
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
```
`querySelector` 가 그런 클래스를 못 찾아 `null`(없음)을 줬고, 없는 것에 `addEventListener` 를 하려다 멈췄어요. 오늘처럼 **남이 만든 HTML에 붙일 때 가장 흔한 오류**예요. HTML의 클래스 이름과 한 글자씩 비교하고 되돌려 두세요.

---

## Step 3. 링크를 누르거나 Esc를 누르면 메뉴 닫기

> ⏱ [첫날 2~3교시] 강사 설명 총 3분 · 훈련생 실습 총 23분 (합계 26분)

### 개념 이해

⏱ 강사 설명 3분

모바일에서 "추천 상품"을 눌러 이동했는데 메뉴가 펼쳐진 채로 화면을 가리면 불편하죠. 또 키보드 사용자는 **Esc** 로 닫을 수 있어야 해요.

### ✍️ 따라 치기

⏱ 훈련생 실습 17분

```js
// ===== Step 3. 링크를 누르거나 Esc를 누르면 메뉴 닫기 =====
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    isMenuOpen = false;
    renderMenu();
  });
});
```

이어서 바로 아래에 칩니다.

```js
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen) {
    isMenuOpen = false;
    renderMenu();
    menuButton.focus(); // 키보드 사용자가 길을 잃지 않게 메뉴 버튼으로 돌아가요
  }
});
```

### 🔍 결과 확인 (375px)

⏱ 훈련생 실습 3분

- 메뉴를 열고 "혜택"을 누르면 → 그 구역으로 이동하면서 메뉴가 **접혀요.**
- 메뉴를 열고 `Tab` 으로 링크에 간 뒤 `Esc` → 메뉴가 접히고 **파란 포커스 테두리가 "메뉴" 버튼에** 있어요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`&& isMenuOpen` 을 빼면, 메뉴가 **닫혀 있을 때** 아무 데서나 Esc를 누르면 어떻게 될까요? 적어 본 다음 확인해 보세요.

<details>
<summary>정답 보기</summary>

메뉴와 상관없이 포커스가 갑자기 "메뉴" 버튼으로 **튀어 가요.** 사용자는 왜 그런지 몰라 당황하죠. 그래서 "열려 있을 때만"이라는 조건을 붙였어요. 확인했으면 되돌려 두세요.
</details>

---

## Step 4. 슬라이드 보여 주는 함수

> ⏱ [첫날 3교시] 강사 설명 총 13분 · 훈련생 실습 총 25분 (합계 38분)

### 개념 이해

⏱ 강사 설명 7분

W19에서 만든 **창문과 기차**를 떠올려 보세요. 기차(`.slider-track`)를 한 칸(100%)씩 왼쪽으로 밀면 다음 슬라이드가 창문에 들어와요. W19 바꿔보기에서 `translateX(-100%)` 를 손으로 넣어 봤죠? 그걸 JS가 해 줘요.

> 💡 06b(75~76일차)에서는 `hidden` 으로 한 장만 보이게 했어요. 오늘 페이지는 W19·W20에서 기차 모양과 미끄러지는 `transition` 을 만들어 뒀으니, `hidden` 대신 `transform` 으로 밀어요. "지금 번호(`currentIndex`)를 바꾸고 → 화면에 반영"하는 생각은 같아요. 06b의 이름과 오늘 이름의 짝은 Step 7의 표에 있어요.

| `currentIndex` | 기차 위치 | 글자 |
|---|---|---|
| 0 | `translateX(-0%)` | 1 / 3 |
| 1 | `translateX(-100%)` | 2 / 3 |
| 2 | `translateX(-200%)` | 3 / 3 |

마지막(2) 다음은 처음(0)으로, 처음(0) 이전은 마지막(2)으로 **돌게** 할 거예요.

### ✍️ 따라 치기

⏱ 훈련생 실습 19분

```js
// ===== Step 4. 슬라이드 보여 주는 함수 =====
const slider = document.querySelector('.slider');
const sliderTrack = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const sliderStatus = document.querySelector('.slider-status');
let currentIndex = 0; // 지금 보이는 슬라이드 번호 (0부터)
```

이어서 바로 아래에 칩니다.

```js
function showSlide(index) {
  // 마지막 다음은 처음으로, 처음 이전은 마지막으로 — 나머지(%)로 돌려요
  currentIndex = (index + slides.length) % slides.length;
  // 기차(track)를 한 칸(100%)씩 왼쪽으로 밀어요
  sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  sliderStatus.textContent = `${currentIndex + 1} / ${slides.length}`;
```

이어서 **함수 안 맨 끝에** 칩니다.

```js
  // 안 보이는 슬라이드는 화면 읽기 프로그램도 건너뛰게 해요
  slides.forEach((slide, i) => {
    slide.setAttribute('aria-hidden', i === currentIndex ? 'false' : 'true');
  });
}

showSlide(0); // 처음 상태를 한 번 그려 둬요
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

슬라이드가 3장(`slides.length` 는 3)일 때, 아래 값을 먼저 적어 보세요. (계산만 해요. 치지 않아도 돼요.)

```js
(-1 + 3) % 3   // showSlide(-1): 처음에서 "이전"
(3 + 3) % 3    // showSlide(3): 마지막에서 "다음"
(1 + 3) % 3    // showSlide(1)
```

<details>
<summary>정답 보기</summary>

`2`, `0`, `1`. 장 수를 한 번 더한 뒤 나머지를 구하면, -1은 마지막(2)이 되고 3은 처음(0)이 돼요. 그 사이 숫자는 그대로예요.
</details>

### 🔍 결과 확인

⏱ 훈련생 실습 3분

아직 버튼은 안 이었지만, Console에서 `showSlide` 를 바로 부를 수는 없어요(모듈 안의 함수라서요). Step 5에서 버튼을 이으면 확인할 수 있어요. 지금은 F12 → Elements에서 `<li class="slide" aria-hidden="false">` 가 첫 장에, 나머지 두 장에 `aria-hidden="true"` 가 붙었는지 보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `slides.length` | 찾은 슬라이드 개수 → 3. 슬라이드를 4장으로 늘려도 코드는 그대로 |
| `` `translateX(-${currentIndex * 100}%)` `` | 템플릿 문자열로 CSS 값 글자를 만들기 → `'translateX(-100%)'` |
| `forEach((slide, i) => …)` | 두 번째 값 `i` 는 순서 번호 (Day 06 탭 메뉴에서 쓴 `index` 와 같아요) |
| `aria-hidden="true"` | 스크린 리더가 이 요소를 **읽지 않게** |

---

## Step 5. 이전·다음 버튼 연결

> ⏱ [첫날 3~4교시] 훈련생 실습 20분

⏱ 바로 아래 본문 — 훈련생 실습 13분

```js
// ===== Step 5. 이전·다음 버튼 연결 =====
const prevButton = document.querySelector('.slider-prev');
const nextButton = document.querySelector('.slider-next');

prevButton.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});
```

이어서 바로 아래에 칩니다.

```js
nextButton.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- "다음 →"을 누를 때마다 슬라이드가 **옆으로 미끄러지며**(W20의 `transition`) 바뀌고, 글자가 `2 / 3` → `3 / 3` → `1 / 3` 으로 돌아요.
- 처음 상태에서 "← 이전"을 누르면 `3 / 3`(늦은 저녁 약속).

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

`index.html` 에서 슬라이드 `<li class="slide">…</li>` 하나를 통째로 복사해 네 번째로 붙여 넣고(그림은 `images/market.jpg`, 제목은 아무거나), "1 / 3" 글자도 "1 / 4" 로 고쳐 보세요. **JS는 한 글자도 안 고쳤는데** 4장이 돌아요. `slides.length` 덕분이에요. 확인했으면 네 번째 슬라이드를 지우고 "1 / 3" 으로 돌려 두세요.

---

## Step 6. 키보드 화살표로 넘기기

> ⏱ [첫날 4교시] 강사 설명 총 3분 · 훈련생 실습 총 16분 (합계 19분)

⏱ 바로 아래 본문 — 훈련생 실습 13분

```js
// ===== Step 6. 키보드 화살표로 넘기기 =====
// 슬라이드 안의 버튼에 포커스가 있을 때만 반응해요 (페이지 전체를 막지 않게)
slider.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    showSlide(currentIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    showSlide(currentIndex + 1);
  }
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`Tab` 으로 "다음 →" 버튼에 간 뒤 키보드 `→`, `←` 를 눌러 보세요. 슬라이드가 넘어가요. 버튼이 아닌 다른 곳(예: 메뉴 링크)에 포커스가 있을 때는 화살표가 슬라이드를 움직이지 **않아요.**

### 💡 왜 `document` 가 아니라 `slider` 에 달까?

⏱ 강사 설명 3분

`document` 에 달면 페이지 어디서든 화살표를 누를 때마다 슬라이드가 넘어가요. 다른 입력을 하던 사람에게는 방해가 되죠. **필요한 곳에만** 다는 게 좋아요. (반대로 Esc 메뉴 닫기는 "어디서든" 닫혀야 해서 `document` 에 달았어요.)

---

## Step 7. 쿠폰 모달 열기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 18분 (합계 27분)

### 개념 이해

⏱ 강사 설명 9분

**06b(75~76일차)에서 만든 `<dialog>` 와 같아요.** `showModal()` 로 열면 뒤가 막히고, Esc로 닫히고, 닫히면 연 버튼으로 포커스가 돌아가는 것도 그때 확인했죠. 오늘은 이름만 다른 같은 구조에 붙여요.

| 06b(75~76일차) 이름 | 오늘 페이지 이름 | 무엇 |
|---|---|---|
| `.product-dialog` | `.modal` | `<dialog>` 자신 |
| `.dialog-box` | `.modal-box` | 안쪽 흰 상자 |
| `.open-dialog-btn` | `.coupon-btn` | 여는 버튼 |
| `.close-dialog-btn` | `.modal-close` | 닫기 버튼 |
| `.carousel` | `.slider` | 슬라이드 전체 (Step 4~6) |
| `.prev-btn` / `.next-btn` | `.slider-prev` / `.slider-next` | 이전·다음 버튼 |
| `.slide-status` | `.slider-status` | "1 / 3" 글자 |
| `currentIndex` | `currentIndex` | 지금 슬라이드 번호 (같은 이름) |

> 💡 이름이 다른 이유: 오늘 페이지는 퍼블리싱 실습(W18)에서 먼저 만들어졌어요. 현업에서도 퍼블리셔가 정한 이름에 개발자가 맞춰요. **이름이 달라도 생각은 같아요.**

### ✍️ 따라 치기

⏱ 훈련생 실습 11분

```js
// ===== Step 7. 쿠폰 모달 열기 =====
const couponModal = document.querySelector('.modal');
const couponButton = document.querySelector('.coupon-btn');

couponButton.addEventListener('click', () => {
  // showModal: 뒤를 막고(배경 클릭·Tab 이동 안 됨), Esc로 닫히고, 안쪽 버튼에 포커스가 가요
  couponModal.showModal();
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- "쿠폰 받기"를 누르면 화면 가운데에 쿠폰 창이 뜨고 **뒤가 어두워져요.**
- **Esc** 를 누르면 닫혀요(JS로 만든 적 없는데도!).
- 열린 상태에서 `Tab` 을 눌러 보세요. 뒤쪽 메뉴·버튼으로 **가지 않아요.**

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

`showModal()` 을 `show()` 로 바꾸고 저장해 보세요. 창이 가운데가 아니라 **화면 맨 아래(푸터 아래)에 생겨요(스크롤해 보세요).** 뒤가 어두워지지 않고, Esc로도 닫히지 않고, 뒤쪽 버튼도 눌려요. `show()` 는 "그냥 보이기"(모달이 아님)라서 그래요. W19에서 `open` 속성을 붙였을 때와 같은 모습이에요. 다시 `showModal()` 로 돌려 두세요.

---

## Step 8. 모달 닫기 — 닫기 버튼과 배경 클릭

> ⏱ [둘째 날 1교시] 훈련생 실습 21분

⏱ 바로 아래 본문 — 훈련생 실습 14분

```js
// ===== Step 8. 모달 닫기 — 닫기 버튼과 배경 클릭 =====
const modalCloseButton = document.querySelector('.modal-close');

modalCloseButton.addEventListener('click', () => {
  couponModal.close(); // 닫히면 포커스는 "쿠폰 받기" 버튼으로 돌아가요
});
```

이어서 바로 아래에 칩니다.

```js
couponModal.addEventListener('click', (event) => {
  // 흰 상자(.modal-box) 바깥 = dialog 자신을 눌렀을 때만 닫기 (Day 06 모달과 같은 생각)
  if (event.target === couponModal) {
    couponModal.close();
  }
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- "닫기" 버튼 → 닫힘. 닫힌 뒤 포커스 테두리가 **"쿠폰 받기" 버튼**에 있어요(키보드로 열었을 때 잘 보여요).
- 어두운 배경을 클릭 → 닫힘.
- 흰 상자 안(제목·쿠폰 번호)을 클릭 → 안 닫힘.

### 🤔 예상해 보기

⏱ 훈련생 실습 4분

W19 Step 7에서 `.modal { padding: 0; }` 으로 dialog 자신의 여백을 없애고 `.modal-box` 에 여백을 줬어요. 만약 dialog 자신에 `padding: 24px` 이 있었다면, 흰 상자 **안쪽 가장자리**를 클릭할 때 어떻게 될까요?

<details>
<summary>정답 보기</summary>

그 가장자리 24px은 `.modal-box` 가 아니라 dialog 자신이라서 `event.target === couponModal` 이 참이 돼요. 그래서 **상자 안을 눌렀는데 닫혀 버려요.** W18에서 `.modal-box` 로 한 번 더 감싼 이유가 바로 이거예요. 퍼블리싱 때의 작은 결정이 JS를 쉽게 만들어요.
</details>

> 💡 **알아 두기**: `<dialog closedby="any">` 속성을 쓰면 JS 없이도 바깥 클릭으로 닫히지만, 2026년 11월 현재 MDN에서 **Baseline이 아니라**(일부 주요 브라우저 미지원) 오늘은 JS로 만들었어요.

---

## Step 9. 자주 묻는 질문 — 하나만 열기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 10분 · 훈련생 실습 총 22분 (합계 32분)

### 개념 이해

⏱ 강사 설명 3분

06a(73~74일차)에서 `<details name="faq">` 처럼 **같은 `name`** 을 주면 HTML만으로 하나씩만 열리는 방법을 이미 배웠어요. 오늘은 그 방법 대신, **`toggle` 이벤트를 연습하려고** 같은 일을 JS로 해 봐요. "열림/닫힘이 바뀌면 → 나머지를 접는다"는 흐름이에요.

### ✍️ 따라 치기

⏱ 훈련생 실습 19분

```js
// ===== Step 9. 자주 묻는 질문 — 하나만 열기 =====
const faqItems = document.querySelectorAll('.faq-item');
```

이어서 바로 아래에 칩니다.

```js
// 방금 연 항목(openedItem)만 빼고 나머지를 접는 함수
function closeOtherFaqs(openedItem) {
  faqItems.forEach((other) => {
    if (other !== openedItem) {
      other.open = false; // 나머지는 접기
    }
  });
}
```

이어서 바로 아래에 칩니다.

```js
faqItems.forEach((item) => {
  // toggle: <details>가 열리거나 닫힌 "뒤에" 일어나는 이벤트
  item.addEventListener('toggle', () => {
    if (item.open) {
      closeOtherFaqs(item);
    }
  });
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

첫 질문을 연 뒤 두 번째 질문을 열면, 첫 질문이 **저절로 접혀요.**

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `'toggle'` | 열림·닫힘이 **바뀐 뒤**에 불려요. 그래서 `item.open` 은 이미 새 값이에요 |
| `closeOtherFaqs(item)` | 방금 연 항목을 넘겨서 "이것 말고 나머지 접어 줘" (Day 03 함수의 매개변수) |
| `other !== openedItem` | "방금 연 그 항목이 아니면" |
| `other.open = false` | 접기. 이때 `other` 에도 `toggle` 이 일어나지만 `open` 이 `false` 라 `if` 안으로 안 들어가서 끝없이 돌지 않아요 |

> 💡 실제 페이지에서는 06a의 `name` 방법이 더 간단해요(JS가 필요 없어요). JS 방법은 "열릴 때 다른 일도 하고 싶을 때"(예: 연 질문을 기록하기) 쓸모가 있어요.

---

## 정리 — 오늘 붙인 동작 한눈에

> ⏱ [둘째 날 2교시] 강사 설명 7분

| 동작 | 이벤트 | 바뀌는 상태 | 화면 반영 |
|---|---|---|---|
| 메뉴 | 버튼 `click`, 링크 `click`, `document` 의 `keydown`(Esc) | `isMenuOpen` | `is-open` 클래스, `aria-expanded` |
| 슬라이드 | 버튼 `click`, `slider` 의 `keydown`(←/→) | `currentIndex` | `style.transform`, "2 / 3", `aria-hidden` |
| 모달 | 버튼 `click`, dialog `click` | (dialog가 스스로 기억) | `showModal()` / `close()` |
| 질문 | 각 details 의 `toggle` | (details가 스스로 기억) | 나머지 `open = false` |

> 💡 **퍼블리싱과 개발이 만나는 곳**: JS는 W18에서 정한 **클래스 이름**(`.menu-btn`, `.slider-track`, `.modal` …)과 W19에서 미리 만든 **상태 모양**(`.is-open`)만 믿고 움직였어요. 이름이 약속처럼 지켜졌기 때문에 CSS를 한 줄도 고치지 않았어요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 119분

### 기본 과제 — 북카페 페이지에 동작 붙이기

⏱ 훈련생 실습 75분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 복사해 VS Code로 열고, `index.html` 을 Live Server로 엽니다. W20 예시 답안이었던 **READING ROOM 북카페** 페이지예요. 클래스 이름이 MY SHOP과 같아요.
`js/exercise.js` 의 TODO를 **오늘 친 코드를 보지 않고** 채워 보세요. TODO 줄은 지우지 말고 그 아래에 쳐요.

할 일 요약:
1. 모바일 메뉴 열고 닫기 (`aria-expanded` 포함)
2. 메뉴 링크를 누르거나 Esc를 누르면 메뉴 닫기
3. 슬라이드 보여 주는 함수 `showSlide` 만들기
4. 이전·다음 버튼과 화살표 키 연결
5. 쿠폰 모달 열고 닫기 (닫기 버튼, 배경 클릭)
6. 자주 묻는 질문 — 하나만 열기

확인: 이 README의 Step 2~9 "결과 확인"을 북카페 페이지에서 똑같이 해 보세요. 정답은 `solutions/js/exercise.js`.

> 💡 내 W20 페이지가 있다면, 클래스 이름이 MY SHOP과 같은지 확인한 뒤 그 페이지에도 붙여 보세요. 다른 이름을 썼다면 `querySelector` 의 이름만 내 이름으로 바꾸면 돼요.

### 도전 과제 — 추천 메뉴를 JSON에서 불러오기

⏱ 훈련생 실습 24분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

힌트만 있어요. `exercises/js/challenge.js` 에 힌트가 더 있어요.
- 먼저 `exercises/index.html` 맨 아래의 `<!-- <script type="module" src="js/challenge.js"></script> -->` 줄에서 **앞의 `<!--` 와 뒤의 `-->` 를 지워야** challenge.js가 실행돼요.
- `data/menu.json` 에 메뉴 6개가 있어요. Day 07의 `fetch` + `async/await` + `try...catch`, Day 08의 카드 함수를 떠올리세요.
- 카드 구조와 클래스는 HTML에 직접 쓴 카드와 **똑같이**(`h3.product-name` 주의). 그래야 W19 CSS가 그대로 먹어요.
- 불러오기에 실패하면 HTML에 써 둔 카드 4개가 그대로 남게 해 보세요(빈 화면보다 낫죠).
- 두 파일 모두 `type="module"` 이라 `exercise.js` 와 변수 이름이 겹쳐도 괜찮아요. 모듈은 파일마다 이름 공간이 따로예요.

정답은 `solutions/js/challenge.js`, `solutions/js/utils.js`.

### 🤖 AI 실무 — 클론 사이트 인터랙션 구현 계획 받기

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 계획 보조 | **코드 전에 계획** 받기 |

1. **맥락 주기**: 클론 대상 사이트의 탭·슬라이드 동작을 말로 적어요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 동작을 오늘 배운 방식(classList, aria, dialog)으로 만들 계획을 단계별로 줘. 코드는 아직 주지 마. 단계마다 "끝났는지 확인하는 방법"도.
[동작 설명]
```

3. **검증**: 계획 단계마다 확인 방법대로 **직접 구현하며** 체크해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` | `querySelector` 의 클래스 이름이 HTML과 다름 → `null` | HTML에서 클래스 이름을 한 글자씩 비교 (`.menu-btn` vs `.menu-button`) |
| 콘솔에 CORS 관련 빨간 오류, 아무 동작 없음 | `index.html` 을 더블클릭(`file://`)으로 엶 | Live Server로 열기 (Day 07) |
| 메뉴 버튼을 눌러도 안 펼쳐짐 (오류 없음) | 화면 폭이 1024px 이상이라 원래 버튼이 숨어 있음, 또는 CSS에 `.site-nav.is-open` 이 없음 | 기기 모드 375px에서 확인, W19 Step 2 확인 |
| `aria-expanded` 가 안 바뀜 | `setAttribute` 속성 이름 오타 (`aria-expand`) | `aria-expanded` |
| 슬라이드가 순간이동함 | `.slider-track` 에 `transition` 이 없음, 또는 동작 줄이기 설정이 켜져 있음 | W20 Step 1 확인 (동작 줄이기면 정상) |
| "3 / 3" 다음에 "4 / 3" 이 나오고 빈 화면 | `%` 로 돌리지 않음 | `(index + slides.length) % slides.length` |
| 모달이 떠도 뒤가 안 어둡고 Esc가 안 됨 | `show()` 를 씀, 또는 HTML에 `open` 속성이 남아 있음 | `showModal()`, HTML의 `open` 지우기 |
| `InvalidStateError` 가 `showModal` 에서 남 | HTML의 `<dialog>` 에 `open` 이 붙은 채로 `showModal()` 을 부름 | W19에서 확인용으로 붙인 `open` 지우기 |
| 모달 안을 눌러도 닫힘 | dialog 자신에 `padding` 이 있음 | `.modal { padding: 0; }`, 여백은 `.modal-box` 에 |
| `favicon.ico` 404 | 사이트 아이콘 파일이 없음 | 동작과 상관없어요. 무시해도 돼요 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 남이 만든 HTML에서 클래스 이름을 찾아 `querySelector` 로 쓸 수 있다
- [ ] 상태 변수 → render 함수 흐름으로 메뉴를 만들었다
- [ ] `aria-expanded` 를 `'true'`/`'false'` 로 바꿀 수 있다
- [ ] `%` 로 슬라이드를 처음과 끝에서 돌게 만들 수 있다
- [ ] `showModal()` 이 Esc·포커스·뒤쪽 막기를 해 준다는 걸 확인했다
- [ ] 키보드만으로 메뉴·슬라이드·모달·질문을 모두 써 봤다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간은 **JS 점검**(89~90일차)이에요. Day 01부터 오늘까지의 JavaScript를 문제로 풀고 약한 곳을 보충해요. 그다음부터는 **Git** 으로 오늘 같은 작업을 저장하고 되돌리는 법을 배워요.
점검 회차를 건너뛰는 반은 바로 **Git 첫걸음(Day 09)** 으로 가요.
오늘 만든 `my-shop-js` 폴더는 지우지 말고 보관해 두세요. Git 첫 시간에 `js-day01` 같은 다른 JS 실습 폴더와 함께 `js-practice` 폴더에 모아 첫 기록을 남겨요.
