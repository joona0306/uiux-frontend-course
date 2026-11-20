# JS 인터랙션 ② 슬라이드(캐러셀)·모달

> 📅 과정 75~76일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 91분 · 훈련생 실습 총 309분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 쇼핑몰 첫 화면의 **넘기는 배너(슬라이드)** 와, 상품을 누르면 뜨는 **상세 창(모달)** 을 만들어요.
> Figma 프로토타입의 **"After delay → Navigate"(자동 넘김)** 와 **"Open overlay"(모달)** 를 코드로 옮기는 날이에요. 오늘의 열쇠는 두 가지: 슬라이드는 **번호 하나(`currentIndex`)** 로, 모달은 브라우저가 주는 **`<dialog>`** 로.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 번호(`currentIndex`) 하나로 슬라이드를 이전·다음·키보드로 넘기고, 끝에서 처음으로 돌아가게 할 수 있다.
- [ ] 자동 넘김을 `setInterval`로 만들되, 기본은 꺼 두고 **멈춤 버튼**을 함께 둘 수 있다.
- [ ] `<dialog>`와 `showModal()`/`close()`로 모달을 만들고, Day 06의 클래스 모달과 무엇이 다른지 설명할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 캐러셀 (Carousel) / 슬라이드 | 여러 장의 내용을 **한 장씩 넘겨** 보여 주는 UI. 회전목마(carousel)에서 온 이름 |
| 인덱스 (`currentIndex`) | 지금 보이는 슬라이드의 **번호**. 0부터 (Day 04) |
| `setInterval` (셋 인터벌) | "이 함수를 **N밀리초마다** 계속 불러 줘". 1000밀리초(ms) = 1초 |
| `clearInterval` (클리어 인터벌) | `setInterval`로 켠 반복을 **끄기** |
| 타이머 번호 (`timerId`) | `setInterval`이 돌려주는 번호. 나중에 `clearInterval(번호)`로 끌 때 써요 |
| `aria-live` (아리아 라이브) | "이 영역 내용이 바뀌면 화면 읽기 프로그램이 **읽어 줘**". `polite`(하던 말 끝나고), `off`(읽지 않기) |
| `aria-roledescription` | 역할을 부르는 **이름**을 바꾸기. 슬라이드 묶음을 "carousel", 한 장을 "slide"라고 알려 줘요 |
| 모달 (Modal) | 화면 위에 떠서, 닫기 전에는 **뒤 화면을 쓸 수 없는** 창. Figma의 Overlay |
| `<dialog>` (다이얼로그) | 브라우저가 기본으로 주는 **대화 상자 태그** |
| `showModal()` / `close()` | `<dialog>`를 모달로 **열기** / **닫기** |
| `::backdrop` (백드롭) | `showModal()`로 열면 뒤에 깔리는 **막**. CSS로 색을 정해요 |
| 비활성 (inert, 이너트) | 모달이 열린 동안 뒤 페이지가 **누를 수도, Tab으로 갈 수도 없는** 상태 |
| `prefers-reduced-motion` | 사용자가 운영체제에서 **"동작 줄이기"** 를 켰는지 알려 주는 CSS 미디어 기능 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

1. `js-day06b` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day06b-interaction-2/examples/`에서 **`style.css`와 `images` 폴더를 통째로 복사**해 붙여 넣습니다.
   - `images` 폴더: 상품 사진 4장(`shirt.jpg`, `knit.jpg`, `denim.jpg`, `sneakers.jpg`). 폴더 **이름도 위치도 그대로** `index.html` 바로 옆에 두세요.
3. `index.html`, `main.js` 두 파일을 새로 만듭니다.

```
js-day06b/
├─ index.html   ← 직접 침
├─ main.js      ← 직접 침
├─ style.css    ← 복사
└─ images/      ← 폴더째 복사 (4장)
```

> 오늘도 HTML을 **Step마다 조금씩 추가**해요. JS는 따로 말이 없으면 **`main.js` 맨 아래에 이어서** 칩니다.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 슬라이드 — 번호 하나로 넘기기

> ⏱ [첫날 1~3교시] 강사 설명 총 28분 · 훈련생 실습 총 99분 (합계 127분)

### 개념 이해

⏱ 강사 설명 6분

슬라이드는 Day 06 탭, 어제(JS 인터랙션 ①) 탭과 **같은 생각**이에요. "전부 숨기고, 고른 번호 하나만 보이기". 다른 점은 **버튼이 탭마다 있는 게 아니라 ‹ › 두 개뿐**이라는 거예요. 그래서 "지금 몇 번인지"를 변수 하나에 **기억**해 둬요.

```
 currentIndex = 0          › 누르면 1 → 2 → 3 → 다시 0 (끝에서 처음으로)
 [셔츠] [니트] [데님] [스니커즈]
   보임   숨김   숨김    숨김
```

| Figma 프로토타입 | 코드 |
|---|---|
| 프레임 4장을 같은 자리에 겹쳐 두기 | 슬라이드 4개, 하나만 `hidden` 없이 |
| On click → Navigate to (다음 프레임) | › 버튼 → `showSlide(currentIndex + 1)` |
| 마지막 프레임에서 첫 프레임으로 연결 | `% slides.length` (어제 탭에서 쓴 나머지) |

### ✍️ 따라 치기 — Step 1. 페이지 뼈대 만들기

⏱ 훈련생 실습 18분

`index.html`에 칩니다. (`!` + Tab → `lang="ko"`로 고치고 안쪽만 쳐도 돼요. `viewport` 줄은 남겨 두세요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>JS 인터랙션 ② — 슬라이드·모달</title>
  <link rel="stylesheet" href="style.css">
</head>
```

이어서 본문:

```html
<body>
  <header class="header">
    <h1>MY SHOP 기획전</h1>
  </header>
```

바로 아래에 이어서:

```html
  <main class="container">
  </main>

  <script src="main.js"></script>
</body>
</html>
```

### ✍️ 따라 치기 — Step 2. 슬라이드 HTML 만들기

⏱ 훈련생 실습 24분

`<main class="container">`와 `</main>` **사이에** 칩니다. 먼저 조작 버튼 줄:

```html
    <section class="carousel" aria-roledescription="carousel" aria-label="이번 주 추천 상품">
      <div class="carousel-controls">
        <button class="play-btn" type="button">자동 넘김 시작</button>
        <button class="prev-btn" type="button" aria-label="이전 상품">‹</button>
        <p class="slide-status">1 / 4</p>
        <button class="next-btn" type="button" aria-label="다음 상품">›</button>
      </div>
```

바로 아래에 슬라이드 두 장:

```html
      <div class="slides" aria-live="polite">
        <div class="slide" role="group" aria-roledescription="slide" aria-label="1 / 4">
          <img src="images/shirt.jpg" alt="린넨 셔츠">
          <p class="slide-caption">린넨 셔츠 · 39,000원</p>
        </div>
        <div class="slide" role="group" aria-roledescription="slide" aria-label="2 / 4" hidden>
          <img src="images/knit.jpg" alt="오버핏 니트">
          <p class="slide-caption">오버핏 니트 · 49,000원</p>
        </div>
```

이어서 나머지 두 장과 닫는 태그:

```html
        <div class="slide" role="group" aria-roledescription="slide" aria-label="3 / 4" hidden>
          <img src="images/denim.jpg" alt="와이드 데님">
          <p class="slide-caption">와이드 데님 · 59,000원</p>
        </div>
        <div class="slide" role="group" aria-roledescription="slide" aria-label="4 / 4" hidden>
          <img src="images/sneakers.jpg" alt="캔버스 스니커즈">
          <p class="slide-caption">캔버스 스니커즈 · 59,000원</p>
        </div>
      </div>
    </section>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

Live Server로 열면 흰 상자 위쪽에 `자동 넘김 시작`, `‹`, `1 / 4`, `›`가 있고, 아래에 **셔츠 그림**과 `린넨 셔츠 · 39,000원`이 보여요. 나머지 세 장은 `hidden`이라 숨어 있어요. (사진 자리에 글자만 보이면 `images` 폴더 위치를 확인하세요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `aria-roledescription="carousel"` + `aria-label` | "이 영역은 캐러셀이고, 이름은 '이번 주 추천 상품'" (W3C APG Carousel 패턴) |
| `aria-label="이전 상품"` (‹ 버튼) | ‹ 기호만으로는 무슨 버튼인지 들리지 않아요. 버튼 이름을 글자로 |
| `role="group"` + `aria-roledescription="slide"` + `aria-label="1 / 4"` | "이건 슬라이드 한 장, 4장 중 1번째" |
| `aria-live="polite"` | 이 안의 내용이 바뀌면 화면 읽기 프로그램이 (하던 말을 마치고) 읽어 줘요 |
| 자동 넘김 버튼이 **맨 앞** | APG 안내: 자동 넘김 버튼은 캐러셀 안에서 **Tab 순서 첫 번째**에 둬요 |

> 💡 `style.css`를 열어 보면 `.slide`에는 `display`를 **주지 않았어요.** Day 06에서 배운 것처럼, CSS로 `display`를 주면 `hidden` 속성보다 CSS가 이겨서 숨겨지지 않거든요.

### ✍️ 따라 치기 — Step 3. 슬라이드 하나만 보여 주는 함수 만들기

⏱ 훈련생 실습 12분

이제 `main.js`에 칩니다.

```js
const slides = document.querySelectorAll('.slide');
const slideStatus = document.querySelector('.slide-status');
let currentIndex = 0;
```

바로 아래에 이어서:

```js
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.hidden = i !== index;
  });
  slideStatus.textContent = `${index + 1} / ${slides.length}`;
  currentIndex = index;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`main.js` 맨 아래에 `showSlide(2);`를 잠깐 쳐서 저장하면 무엇이 보일까요? 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

**와이드 데님** 사진과 `3 / 4`. 번호는 0부터지만 사람에게 보여 줄 때는 `index + 1`로 1부터 세요. 확인했으면 `showSlide(2);` 줄은 **지워 주세요.**
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `let currentIndex = 0;` | 지금 보이는 번호. 넘길 때마다 **바뀌니까** `let` |
| `slide.hidden = i !== index;` | 고른 번호가 **아니면** 숨기기(`true`), 고른 번호면 보이기(`false`) |
| `` `${index + 1} / ${slides.length}` `` | `3 / 4`처럼 "몇 번째 / 전체" |
| `currentIndex = index;` | 마지막에 "지금 번호"를 기억해 둬요. 다음에 ›를 누를 때 여기서 출발해요 |

### ✍️ 따라 치기 — Step 4. 이전·다음 버튼 연결하기

⏱ 훈련생 실습 14분

`main.js` 맨 아래에 이어서 칩니다. 먼저 버튼 찾기와 두 함수:

```js
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');

function showNext() {
  showSlide((currentIndex + 1) % slides.length);
}

function showPrev() {
  showSlide((currentIndex - 1 + slides.length) % slides.length);
}
```

이어서 버튼에 연결:

```js
nextButton.addEventListener('click', showNext);
prevButton.addEventListener('click', showPrev);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`›`를 누를 때마다 니트 → 데님 → 스니커즈 → **다시 셔츠**(`1 / 4`). `‹`는 반대로, 셔츠에서 누르면 **스니커즈**(`4 / 4`)로 가요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `(currentIndex + 1) % slides.length` | 4장이면 0→1→2→3→**0**. 어제 탭의 방향키와 같은 계산 |
| `(currentIndex - 1 + slides.length) % slides.length` | 0에서 ‹: `(0 - 1 + 4) % 4` = `3` (마지막) |
| `addEventListener('click', showNext)` | 함수 **이름만** 넘기기 (Day 06 도전 과제). 누를 때 브라우저가 대신 불러 줘요 |

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`nextButton.addEventListener('click', showNext);`를 `showNext()`처럼 **괄호를 붙여** 쓰면 어떻게 될까요? 바꿔서 저장해 보세요.

<details>
<summary>정답 보기</summary>

오류는 안 나요. 그런데 ① 페이지를 열자마자 **니트(2 / 4)** 가 보이고 ② `›`를 눌러도 **아무 일도 안 일어나요.** `showNext()`는 그 자리에서 **바로 실행**되고, 그 결과(`undefined`)가 리스너로 넘어갔거든요. 확인했으면 괄호를 지워 두세요.
</details>

### ✍️ 따라 치기 — Step 5. 키보드 ←/→ 로 넘기기

⏱ 훈련생 실습 11분

`main.js` 맨 아래에 이어서 칩니다.

```js
const carousel = document.querySelector('.carousel');

carousel.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    showNext();
  } else if (event.key === 'ArrowLeft') {
    showPrev();
  }
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

**Tab** 키로 `‹`나 `›` 버튼까지 간 다음 **→ / ←** 를 눌러 보세요. 슬라이드가 넘어가요. 포커스가 슬라이드 **밖**에 있을 때는 방향키가 원래대로(페이지 스크롤) 동작해요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `carousel.addEventListener('keydown', ...)` | 버튼마다 달지 않고 **바깥 상자 하나**에 달았어요. 안쪽 버튼에서 일어난 키 입력이 바깥까지 **올라오기** 때문이에요 (Day 06 모달 배경 클릭에서 본 것과 같은 원리) |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `index.html`에 슬라이드를 한 장 더 넣어 보세요. 마지막 `slide` 아래에 `<div class="slide" role="group" aria-roledescription="slide" aria-label="5 / 5" hidden><img src="images/shirt.jpg" alt="린넨 셔츠"><p class="slide-caption">앙코르! 린넨 셔츠</p></div>`. (기존 `aria-label`의 `/ 4`와 상태 글자 `1 / 4`는 그대로라 어긋나지만 연습이니 괜찮아요.) JS는 그대로인데 `›`를 누르면 `5 / 5`까지 갔다가 처음으로 돌아와요. `slides.length`가 알아서 5가 되니까요. 확인했으면 지워 두세요.

---

## 2. 자동 넘김 — 켜되, 멈출 수 있게

> ⏱ [첫날 3~4교시] 강사 설명 총 15분 · 훈련생 실습 총 31분 (합계 46분)

### 개념 이해

⏱ 강사 설명 6분

Figma의 **After delay**처럼 "3초마다 다음 장"을 만들 수 있어요. 그런데 저절로 움직이는 화면은 어떤 사용자에게는 **불편하거나 어지러워요.** 읽는 속도가 느린 사람, 화면 읽기 프로그램을 쓰는 사람, 움직임에 예민한 사람이요. 그래서 W3C APG Carousel 패턴은 이렇게 안내해요.

| APG 안내 | 오늘 코드 |
|---|---|
| 자동 넘김에는 **멈추고 다시 켜는 버튼**이 있어야 한다 | `자동 넘김 시작` / `자동 넘김 멈춤` 버튼 |
| 버튼 이름은 **지금 누르면 할 일**로 바뀐다 ("Stop/Start slide rotation") | 글자를 시작 ↔ 멈춤으로 |
| 자동으로 넘어가는 동안은 `aria-live="off"`, 아닐 때는 `polite` | 켜고 끌 때 함께 바꾸기 |

이 수업에서는 한 발 더 나가 **기본은 꺼 둬요.** 보고 싶은 사람만 켜면 돼요.

### ✍️ 따라 치기 — Step 6. 자동 넘김과 멈춤 버튼

⏱ 훈련생 실습 21분

`main.js` 맨 아래에 이어서 칩니다. 먼저 준비와 "켜기" 함수:

```js
const playButton = document.querySelector('.play-btn');
const slidesBox = document.querySelector('.slides');
let timerId = null;

function startAutoPlay() {
  timerId = setInterval(showNext, 3000);
  playButton.textContent = '자동 넘김 멈춤';
  slidesBox.setAttribute('aria-live', 'off');
}
```

이어서 "끄기" 함수:

```js
function stopAutoPlay() {
  clearInterval(timerId);
  timerId = null;
  playButton.textContent = '자동 넘김 시작';
  slidesBox.setAttribute('aria-live', 'polite');
}
```

마지막으로 버튼 연결:

```js
playButton.addEventListener('click', () => {
  if (timerId === null) {
    startAutoPlay();
  } else {
    stopAutoPlay();
  }
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`자동 넘김 시작`을 누르고 10초를 기다리면 슬라이드는 몇 번 넘어갈까요? 그리고 `자동 넘김 멈춤`을 누른 뒤에는요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 누르면 버튼 글자가 `자동 넘김 멈춤`으로 바뀌고, **3초마다** 다음 장으로 넘어가요. 10초면 3번(3초, 6초, 9초).
- `자동 넘김 멈춤`을 누르면 그 자리에 멈추고 글자는 `자동 넘김 시작`으로.
- F12 → Elements에서 `.slides`의 `aria-live`가 `off` ↔ `polite`로 바뀌는 것도 보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `let timerId = null;` | "타이머가 없음"을 `null`(Day 05: 없음)로 표시. 켜고 끌 때 바뀌니 `let` |
| `setInterval(showNext, 3000)` | 3000밀리초(3초)마다 `showNext`를 불러 줘. 함수 **이름만** 넘겨요 |
| `timerId = setInterval(...)` | `setInterval`은 **타이머 번호**를 돌려줘요. 나중에 끄려면 이 번호가 필요해요 |
| `clearInterval(timerId)` | 그 번호의 타이머 끄기 |
| `timerId === null` | 타이머가 없으면(꺼져 있으면) 켜고, 있으면 끄기 |

### 💡 왜 기본을 꺼 둘까?

⏱ 강사 설명 3분

`style.css`에는 슬라이드가 나타날 때 살짝 미끄러지는 애니메이션이 있고, `@media (prefers-reduced-motion: reduce)` 안에서 그 애니메이션을 **꺼 두었어요**. 화면 모양은 CSS로 배려했고, 이제 "저절로 넘어가는 것"은 **사용자가 고르게** 하는 거예요. 디자인 시안에서도 "자동 재생"을 그릴 때 **멈춤 버튼 자리**를 함께 그려 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 6의 `setInterval(showNext, 3000)`에서 3000을 **1000**으로 고치면? → 1초마다 넘어가요. 너무 빠르죠? 읽을 시간을 생각해서 정해요. 확인했으면 3000으로 돌려 두세요.
- Step 6의 `setInterval(showNext, 3000)`에서 `showNext`를 `showPrev`로 고치면? → 거꾸로 넘어가요. 확인했으면 돌려 두세요.

---

## 3. 모달 — `<dialog>`로 다시 만들기

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 26분 · 훈련생 실습 총 55분 (합계 81분)

### 개념 이해

⏱ 강사 설명 9분

Day 06에서는 `<div class="modal">`에 `is-open` 클래스를 붙였다 떼며 모달을 만들었어요. 보기에는 잘 됐지만 **빠진 게 많았어요.** HTML에는 모달 전용 태그 **`<dialog>`** 가 있어요. MDN에 따르면 2022년 3월부터 주요 브라우저에서 모두 쓸 수 있는(Baseline Widely available) 기능이에요.

| 할 일 | Day 06 `div` + 클래스 | `<dialog>` + `showModal()` |
|---|---|---|
| 열기 / 닫기 | `classList.add/remove('is-open')` | `showModal()` / `close()` |
| 어두운 배경 | `.modal`에 배경색 직접 | `::backdrop`이 자동으로 깔림 (색만 CSS로) |
| **Esc 키로 닫기** | 직접 코드 (Day 06 도전 과제) | **브라우저가 해 줌** |
| 뒤 페이지를 누르거나 **Tab으로 가지 못하게** | 안 됨 (Tab을 누르면 뒤 페이지 버튼으로 가 버려요) | **브라우저가 해 줌** (뒤 페이지를 비활성(inert)으로) |
| 열 때 포커스를 모달 안으로 | 안 됨 | **브라우저가 해 줌** (첫 번째 누를 수 있는 요소로) |
| 화면 읽기 프로그램에 "대화 상자"라고 알리기 | 안 됨 | 기본 역할 `dialog` |
| 바깥(배경) 눌러 닫기 | 직접 코드 | 직접 코드 (Step 9) |

> 💡 "브라우저가 이미 해 주는 것을 먼저 쓴다" — 어제 `<details>`와 같은 원칙이에요.

### ✍️ 따라 치기 — Step 7. dialog HTML 만들기

⏱ 훈련생 실습 15분

먼저 여는 버튼. `index.html`에서 `</section>`(슬라이드 끝) **바로 아래**, 아직 `</main>` 안에 칩니다.

```html
    <section class="section">
      <h2>오늘의 상품</h2>
      <p>린넨 셔츠 · 39,000원</p>
      <button class="open-dialog-btn" type="button">자세히 보기</button>
    </section>
```

이번엔 `</main>` **바로 아래**, `<script>` 줄 **위**에 모달을 칩니다.

```html
  <dialog class="product-dialog" aria-labelledby="dialog-title">
    <div class="dialog-box">
      <h2 id="dialog-title">린넨 셔츠</h2>
      <img src="images/shirt.jpg" alt="린넨 셔츠">
      <p>시원한 린넨 100% 셔츠예요. 39,000원</p>
      <button class="close-dialog-btn" type="button">닫기</button>
    </div>
  </dialog>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`오늘의 상품` 상자와 `자세히 보기` 버튼이 보여요. 모달은 **안 보여요.** `<dialog>`는 열기 전까지 기본으로 숨어 있어요(CSS를 안 써도요).

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `<dialog class="product-dialog">` | 대화 상자. `open` 속성이 없으면 숨어 있어요 |
| `aria-labelledby="dialog-title"` | 이 대화 상자의 이름은 `id="dialog-title"`인 제목 글자 → "린넨 셔츠 대화 상자" |
| `<div class="dialog-box">` | 안쪽 내용을 **꽉 채우는 상자**. `style.css`에서 `<dialog>` 자신의 `padding`은 0, 여백은 이 상자가 가져요. 이유는 Step 9에서! |
| `</main>` 밖에 둔 이유 | 화면 전체를 덮는 창이라 본문 흐름 밖에 둬요 (Day 06 모달과 같아요) |

### ✍️ 따라 치기 — Step 8. showModal 과 close 로 열고 닫기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다.

```js
const dialog = document.querySelector('.product-dialog');
const openDialogButton = document.querySelector('.open-dialog-btn');
const closeDialogButton = document.querySelector('.close-dialog-btn');

openDialogButton.addEventListener('click', () => {
  dialog.showModal();
});
```

바로 아래에 이어서:

```js
closeDialogButton.addEventListener('click', () => {
  dialog.close();
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

1. `자세히 보기` → 화면이 어두워지고 가운데에 셔츠 창이 떠요. 브라우저가 포커스를 모달 안 **첫 번째 버튼(`닫기`)** 으로 옮겨요. 키보드로 열면(Tab으로 `자세히 보기`까지 가서 Enter) `닫기` 버튼에 주황 포커스 테두리가 보여요.
2. `닫기` → 창이 닫히고, 포커스는 **`자세히 보기` 버튼으로 돌아와요.**
3. 다시 열고 **Esc** 키 → 닫혀요. **Esc 코드는 한 줄도 안 썼어요!**
4. 다시 열고 **Tab** 키를 여러 번 → 포커스가 뒤 페이지의 `‹`, `›` 버튼으로 **가지 않아요.** 뒤 페이지가 비활성(inert)이라서요.
5. 어두운 배경을 눌러 보세요 → **안 닫혀요.** 다음 Step에서 만들어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `dialog.showModal()` | **모달로** 열기: `::backdrop` 깔기, 뒤 페이지 비활성, Esc로 닫기, 포커스 옮기기 |
| `dialog.close()` | 닫기 |

> 📌 `dialog.show()`라는 메서드도 있어요. 이건 **모달이 아닌** 창으로 열어서(뒤 페이지를 계속 쓸 수 있음) 배경 막도, Esc 닫기도 없어요. 오늘처럼 "닫기 전에는 뒤를 못 쓰는" 창은 꼭 `showModal()`을 쓰세요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

Step 8의 `document.querySelector('.product-dialog')`를 `document.querySelector('.dialog-box')`로 바꾸고 저장한 뒤, `자세히 보기`를 눌러 보세요.

```
Uncaught TypeError: dialog.showModal is not a function
```
`.dialog-box`는 `<dialog>`가 아니라 그 **안의 `<div>`** 예요. `showModal`은 `<dialog>` 요소에만 있는 메서드라서 "showModal이라는 기능이 없어요"라고 해요(Day 01의 `console.lg is not a function`과 같은 종류). **메서드가 없다고 나오면, 점 앞의 요소가 내가 생각한 그 요소가 맞는지** 확인하세요. 다시 `'.product-dialog'`로 고쳐 두세요.

### ✍️ 따라 치기 — Step 9. 바깥(막) 클릭으로 닫기

⏱ 훈련생 실습 9분

`main.js` 맨 아래에 이어서 칩니다. Day 06 Step 10과 같은 모양이에요.

```js
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 어두운 막을 누르면 → 닫혀요.
- 창 안의 사진·글자·여백을 누르면 → 안 닫혀요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `event.target === dialog` | 막(`::backdrop`)을 누르면 클릭은 **`<dialog>` 자신**에서 일어난 것으로 와요 |
| 왜 `.dialog-box`가 꽉 채워야 하나 | `<dialog>`에 `padding`이 있으면, 창 **안쪽 여백**을 눌러도 `target`이 `<dialog>` 자신이라 닫혀 버려요. 그래서 `<dialog>`의 `padding`은 0, 여백은 안쪽 상자가 갖게 했어요 |

> 📌 **알아 두기 — `closedby="any"`**: `<dialog closedby="any">`라고 쓰면 JS 없이도 바깥 클릭으로 닫혀요. 하지만 MDN에서 이 기능은 아직 **Limited availability**(일부 주요 브라우저에서 안 됨)로 표시돼 있어요(MDN 호환성 표 기준, 2026-11 확인: Chrome·Edge 134, Firefox 141부터 지원하고 Safari는 아직 지원하지 않아요). 그래서 오늘은 모든 브라우저에서 되는 **JS 방법**을 써요. 닫기 버튼도 꼭 따로 둬요. 나중에 Baseline이 되면 그때 바꾸면 돼요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `style.css`의 `.product-dialog::backdrop { background: rgb(0 0 0 / 50%); }`에서 `50%`를 `80%`로 고치면? → 막이 더 어두워져요. Figma Overlay의 배경 투명도와 같은 값이에요.
- Step 7의 `<button class="close-dialog-btn" type="button">닫기</button>`에 `autofocus`를 붙여 `<button class="close-dialog-btn" type="button" autofocus>닫기</button>`로 바꿔도 결과는 같아요(이미 첫 번째 버튼이라서). MDN은 "모달을 열면 **사용자가 가장 먼저 쓸 요소**에 `autofocus`를 두라"고 안내해요. 나중에 입력칸이 있는 모달을 만들면 그 입력칸에 붙이세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 114분

### 기본 과제 — 가을 추천 슬라이드와 사이즈 안내

⏱ 훈련생 실습 72분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `day06b-interaction-2/exercises/` 폴더를 VS Code로 열고 `exercise.js`의 **TODO**를 순서대로 채우세요. `index.html`을 Live Server로 열어 직접 눌러 보며 확인합니다. (`index.html`, `style.css`, `images` 폴더는 이미 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

할 일 요약:
1. `showSlide(index)` 함수와 `currentIndex`
2. `showNext`·`showPrev` 함수와 ‹ › 버튼 (끝에서 처음으로)
3. 키보드 ←/→
4. 자동 넘김 시작/멈춤 버튼 (`setInterval`, `clearInterval`, `aria-live`)
5. 사이즈 안내 `<dialog>` 열고 닫기 (`showModal`, `close`)
6. 바깥 막 클릭으로 닫기

### 도전 과제 — 더 친절한 슬라이드

⏱ 훈련생 실습 22분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고 `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!) 먼저 **기본 과제를 끝낸 `exercise.js` 내용을 전부 `challenge.js`에 복사**해서 시작해요.
- 점(인디케이터) 버튼으로 바로 가기 + 지금 점에 `aria-current="true"`
- 자동 넘김 중 **마우스를 올리면 잠깐 멈춤**, 나가면 다시 (단, 사용자가 끈 상태면 그대로. 다시 켜기 전에 이미 켜져 있는지 확인) — APG도 "마우스가 올라가 있는 동안은 멈춘다"고 안내해요
- "동작 줄이기"를 켠 사용자에게는 자동 넘김 버튼 숨기기 (`matchMedia`)
- (HTML만) 닫기 버튼을 `<form method="dialog">`로 감싸 JS 없이 닫기

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 모달 포커스 관리 리뷰

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 접근성 리뷰어 | 동작을 **사람이 시연해 검증** |

1. **맥락 주기**: 모달 열고 닫는 코드를 붙여요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 모달이 열릴 때·닫힐 때 포커스가 어디로 가는지 설명하고, 키보드 사용자에게 문제가 있으면 알려 줘.
[코드]
```

3. **검증**: Tab·Esc로 **직접** 열고 닫으며 포커스 위치를 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: dialog.showModal is not a function` | `<dialog>`가 아닌 요소(안쪽 `div` 등)를 찾음 | 선택자가 `<dialog>` 자체를 가리키는지 확인 |
| `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` | 선택자 오타, 또는 그 HTML(Step 7 등)을 아직 안 침 | 클래스 이름·HTML 확인 |
| 처음부터 2번 슬라이드가 보이고 › 를 눌러도 반응 없음 (오류 없음) | `addEventListener('click', showNext())` — 괄호를 붙여 바로 실행됨 | 함수 이름만: `showNext` |
| ›를 누르다 슬라이드가 모두 사라짐, `5 / 4` 같은 글자 | `% slides.length`를 빠뜨려 없는 번호가 됨 | `(currentIndex + 1) % slides.length` |
| `hidden`을 붙였는데 모든 슬라이드가 보임 | `.slide`에 CSS로 `display`를 줌 (CSS가 `hidden`보다 이김) | `.slide`에는 `display`를 주지 않기 |
| 자동 넘김이 점점 빨라짐 | `stopAutoPlay` 없이 `startAutoPlay`를 여러 번 불러 타이머가 여러 개 켜짐 | `timerId === null`일 때만 켜기 |
| 멈춤을 눌러도 계속 넘어감 | `clearInterval`에 타이머 번호를 안 넘김 / `timerId = setInterval(...)`로 번호를 안 받아 둠 | 번호를 받아 두고 `clearInterval(timerId)` |
| 모달 안쪽을 눌러도 닫힘 | 바깥 클릭 리스너에 `event.target === dialog` 확인이 없음, 또는 `<dialog>`에 `padding`이 있음 | Step 9의 `if`, `padding: 0` + 안쪽 상자 |
| 바깥(막)을 눌러도 안 닫힘 | 원래 `<dialog>`는 바깥 클릭으로 닫히지 않아요 | Step 9 코드 추가 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 번호 하나(`currentIndex`)로 슬라이드를 넘기고 `%`로 끝에서 처음으로 돌아갈 수 있다
- [ ] `setInterval`이 돌려준 번호로 `clearInterval` 해서 멈출 수 있다
- [ ] 자동 넘김은 기본으로 끄고 멈춤 버튼을 둔다 (이유도 말할 수 있다)
- [ ] `showModal()`로 열면 브라우저가 해 주는 것 세 가지(Esc 닫기, 뒤 페이지 비활성, 포커스 이동)를 말할 수 있다
- [ ] 바깥 클릭 닫기는 `event.target === dialog`로 직접 만든다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 모달 안에는 글자만 있었죠. 다음 시간에는 회원가입처럼 **입력칸이 있는 폼**을 다뤄요. HTML이 기본으로 해 주는 검사(`required`, `type="email"`)부터 확인하고, JS로 **친절한 오류 문구**를 입력칸 바로 아래에 보여 주는 법을 배워요. Day 06에서 배운 `submit`과 `preventDefault`를 다시 꺼내 씁니다.
