# W09. 배경·display·overflow

> 📅 과정 17~18일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 108분 · 훈련생 실습 총 292분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 지난 시간에 박스의 **크기와 여백**을 정했다면, 오늘은 박스를 **꾸미고(배경·모서리·그림자)**, **어떻게 놓일지(display)**, **넘치면 어떻게 할지(overflow)** 를 정해요.
> (Figma를 써 봤다면, 프레임의 **Fill(채우기) · Corner radius · Drop shadow · Clip content** 를 코드로 쓰는 날이라고 생각하면 돼요. Figma는 43~44일차 F01에서 배워요. 이 자료의 Figma 이름은 참고용이에요.)

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 배경색과 배경 이미지를 넣고, 이미지가 상자를 빈틈없이 덮게 할 수 있다.
- [ ] `display`의 block · inline · inline-block · none 차이를 화면으로 보여 주며 설명할 수 있다.
- [ ] `overflow` · `border-radius` · `box-shadow` · `object-fit` 으로 MY SHOP 상품 카드를 꾸밀 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 배경 (background) | 상자 안쪽(내용 + padding)에 까는 색이나 그림. Figma의 **Fill** |
| `url('…')` (유알엘) | CSS 안에서 파일 위치를 적는 방법. `url('images/landscape.jpg')` |
| `cover` (커버) | "그림 비율은 지키면서 상자를 **빈틈없이 덮어라**. 넘치는 부분은 잘려도 돼" |
| display (디스플레이) | 요소가 **어떤 방식으로 놓일지**(줄을 바꿀지, 옆에 붙을지, 아예 숨을지) 정하는 속성 |
| block (블록) | 한 줄을 **통째로 차지**하는 상자. 앞뒤로 줄이 바뀐다. 예: `<p>`, `<h1>`, `<div>`, `<li>` |
| inline (인라인) | 글자처럼 **줄 안에 흘러가는** 상자. `width`·`height`가 먹지 않는다. 예: `<span>`, `<a>`, `<strong>` |
| inline-block (인라인 블록) | 줄 안에 옆으로 놓이지만, `width`·`height`·위아래 여백이 **블록처럼 먹는** 상자 |
| overflow (오버플로) | 내용이 상자보다 **넘칠 때** 어떻게 할지. Figma 프레임의 **Clip content** 와 비슷 |
| 스크롤 막대 (scrollbar) | 넘친 내용을 굴려 볼 수 있게 상자 옆에 생기는 막대 |
| border-radius (보더 래디어스) | 모서리를 둥글게. Figma의 **Corner radius** |
| box-shadow (박스 섀도) | 상자 그림자. Figma의 **Drop shadow** 효과 |
| object-fit (오브젝트 핏) | `<img>` 사진을 정해진 상자 크기에 **어떻게 맞출지** 정하는 속성 |
| float (플로트) | 요소를 왼쪽·오른쪽으로 띄워 **글이 그 둘레를 흐르게** 하는 예전 방식 |
| 접근성 트리 (accessibility tree) | 화면 낭독기(글을 소리로 읽어 주는 프로그램)가 읽는 "페이지 목록". `display: none`인 요소는 여기서도 빠진다 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 19분 (합계 28분)

0. 강사가 나눠 준 강의 자료 폴더를 열어 두세요. 오늘 자료는 `00-web/w09-css-display/` 안에 있어요.
1. 바탕화면(또는 수업 폴더)에 `web-w09` 폴더를 새로 만듭니다. 따라 치기는 **여기에서 직접** 합니다.
2. `web-w09` 안에 `images` 폴더를 만들고, 강의 자료의 `00-web/w09-css-display/examples/images/` 안 그림 5장(`landscape.jpg`, `shirt.jpg`, `knit.jpg`, `denim.jpg`, `profile-1.jpg`)을 복사해 넣습니다. (같은 그림이 강의 자료 `docs/shared/images/` 에도 있어요.)
3. VS Code 메뉴 **File → Open Folder…** 로 `web-w09` 폴더를 엽니다.
4. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html`, `style.css` 두 파일을 만듭니다.

```
web-w09/
├─ images/
│  ├─ landscape.jpg  shirt.jpg  knit.jpg
│  └─ denim.jpg  profile-1.jpg
├─ index.html
└─ style.css
```

5. 오늘은 HTML을 **한 번에 다 치고**, CSS를 Step마다 조금씩 더해 갑니다. `index.html`에 아래를 직접 쳐 보세요. (지금까지 배운 태그뿐이에요. 길지만 W02~W05에서 친 것과 같은 모양이에요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W09 배경·display·overflow</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
```

이어서 `</head>` 아래에 `<body>`를 칩니다. 먼저 공지·배너 부분이에요.

```html
<body>
  <p class="notice">오늘만 전 상품 무료 배송!</p>

  <section class="banner">
    <h1 class="banner-title">여름 여행 준비 세일</h1>
  </section>

  <main class="content">
    <h2>오늘의 추천</h2>
```

`<h2>오늘의 추천</h2>` 아래에 상품 목록을 칩니다. 카드 하나를 먼저 치고, 그 `<li>`를 두 번 더 쳐서 니트(`knit.jpg`, 오버핏 니트, 상의, 49,000원)와 데님(`denim.jpg`, 와이드 데님, 하의, 59,000원)을 만드세요.

```html
    <ul class="product-list">
      <li class="product-card">
        <img class="product-image" src="images/shirt.jpg" alt="린넨 셔츠">
        <div class="product-info">
          <span class="product-category">상의</span>
          <h3 class="product-name">린넨 셔츠</h3>
          <p class="product-price">39,000원</p>
        </div>
      </li>
```

세 번째 `</li>` 아래에 목록을 닫고, 나머지를 칩니다. 후기 글은 길게(4~5줄 이상) 써야 Step 7이 잘 보여요. 아래 글을 그대로 쳐도, 여러분 글로 바꿔도 돼요.

```html
    </ul>

    <p class="empty">조건에 맞는 상품이 없어요.</p>
```

`<p class="empty">` 아래에 후기 부분과 닫는 태그를 칩니다.

```html
    <h2>구매 후기</h2>
    <div class="review">
      <img class="avatar" src="images/profile-1.jpg" alt="후기 작성자 민지">
      <p>린넨 셔츠를 샀어요. 얇고 시원해서 한여름에도 답답하지 않아요. 세탁기에 돌려도 모양이 잘 안 변하고, 구김도 생각보다 적어요. 색이 사진과 거의 같아서 좋았어요. 사이즈는 평소대로 M을 골랐는데 살짝 넉넉한 느낌이에요. 다음에는 다른 색도 사 보려고요. 배송도 이틀 만에 와서 여행 가기 전에 받을 수 있었어요.</p>
    </div>
  </main>
</body>
</html>
```

6. `index.html`에서 마우스 오른쪽 버튼 → **Open with Live Server** 로 엽니다. 아직 CSS가 비어 있으니 **사진이 큼직하게 세로로 쌓인 맨 HTML 화면**이 보이면 준비 끝!

> 💡 `examples/index.html` 은 오늘 HTML의 완성본이에요. 상품 카드 클래스 이름(`product-card`, `product-image`, `product-info`, `product-category`, `product-name`, `product-price`)은 나중에 JavaScript·React로 상품 목록을 만들 때도 **똑같이** 써요. 오늘은 화면 안에 `<h2>`가 있어서 상품 이름을 `<h3>`로 썼어요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 배경 — 색 칠하기와 그림 깔기

> ⏱ [첫날 1~3교시] 강사 설명 총 22분 · 훈련생 실습 총 50분 (합계 72분)

### 개념 이해

⏱ 강사 설명 5분

상자에 색이나 그림을 까는 것이 CSS의 `background` 예요. (Figma를 써 봤다면 프레임의 **Fill** 에 색이나 이미지를 넣는 것과 같아요.)
배경은 상자의 **내용 + padding 영역**까지 칠해지고, margin(바깥 여백)에는 칠해지지 않아요.

| Figma | CSS |
|---|---|
| Fill → 단색 | `background-color: #eff6ff;` |
| Fill → Image | `background-image: url('images/landscape.jpg');` |
| Image의 **Fill** 모드 (꽉 채우기) | `background-size: cover;` |
| Image의 **Fit** 모드 (다 보이게) | `background-size: contain;` |

### ✍️ 따라 치기 — Step 1. 배경색 칠하기

⏱ 훈련생 실습 15분

`style.css` 맨 위부터 칩니다. 첫 규칙은 W08에서 배운 "크기 계산을 테두리까지"로 바꾸는 줄이에요.

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

이어서 아래에 칩니다.

```css
body {
  margin: 0;
  font-family: 'Noto Sans KR', sans-serif;
  color: #111827;
  background-color: #f3f4f6;
}
```

이어서 아래에 공지 띠를 칩니다.

```css
.notice {
  margin: 0;
  padding: 8px 24px;
  text-align: center;
  color: #2563eb;
  background-color: #eff6ff;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 페이지 전체 바탕이 **아주 연한 회색**이 됩니다.
- 맨 위에 **연한 파란 띠**가 가로로 꽉 차고, 가운데에 파란 글자 `오늘만 전 상품 무료 배송!` 이 보여요.
- 띠는 `<p>`(block)라서 **화면 너비를 통째로** 차지해요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `background-color: #f3f4f6;` | 배경색. 내용과 padding 영역을 칠해요 |
| `body { margin: 0; }` | 브라우저가 `body`에 기본으로 주는 바깥 여백(보통 8px)을 없애서, 띠가 화면 끝까지 닿게 해요 |

### ✍️ 따라 치기 — Step 2. 배경 이미지 깔기

⏱ 훈련생 실습 8분

`style.css` 맨 아래에 이어서 칩니다. (앞으로 따로 말이 없으면 **맨 아래에 이어서** 칩니다.)

```css
.banner {
  height: 240px;
  padding: 24px;
  background-color: #111827; /* 그림을 못 불러올 때 대신 보이는 색 */
  background-image: url('images/landscape.jpg');
  background-repeat: no-repeat;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 공지 띠 아래에 높이 240px짜리 **진한 남색 띠**가 생기고, 그 **왼쪽 위 구석**에 산 사진(가로 300px × 세로 200px)이 **원래 크기 그대로 딱 한 장** 놓여요.
- 그림이 없는 오른쪽은 `background-color`의 남색이 보여요.
- 제목 `여름 여행 준비 세일`은 진한 글자라 잘 안 보여요. Step 3에서 고칩니다.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `background-image: url('images/landscape.jpg');` | 배경에 그림 깔기. 경로는 **CSS 파일 위치 기준**이에요 (지금은 `style.css`와 `images/`가 같은 폴더) |
| `url('…')` | 따옴표 안에 파일 경로를 적어요 |
| `background-repeat: no-repeat;` | 그림을 **한 번만** 그려요. 이 줄이 없으면 바둑판처럼 반복돼요 |
| `background-color` 를 같이 쓰는 이유 | 그림이 늦게 오거나 없을 때도 글자가 보일 바탕을 깔아 두는 **안전장치** |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 2의 `background-repeat: no-repeat;` 줄 맨 앞에 `/*`, 맨 뒤에 `*/` 를 붙여 **주석 처리**하고 저장해 보세요. 어떻게 될까요? → 산 사진이 **가로로 여러 장 반복**되어 띠를 채워요. 확인했으면 주석 기호를 지워 되돌리세요.

### ✍️ 따라 치기 — Step 3. 배경 이미지 꽉 채우기

⏱ 훈련생 실습 11분

**Step 2에서 만든 `.banner { }` 안**, `background-repeat: no-repeat;` 줄 **바로 아래에** 두 줄을 넣습니다.

```css
  background-repeat: no-repeat;
  background-size: cover; /* ← 새로 추가 */
  background-position: center; /* ← 새로 추가 */
}
```

그다음 `style.css` 맨 아래에 제목 스타일을 칩니다.

```css
.banner-title {
  margin: 0;
  padding: 8px 16px;
  font-size: 1.5rem;
  color: #fff;
  background-color: rgb(0 0 0 / 50%); /* 반투명 검정 */
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

산 사진은 가로:세로가 3:2인데, 배너는 아주 넓고 낮아요(예: 가로 1100px × 세로 240px). `cover`로 덮으면 그림의 **어느 부분이 잘릴까요?** 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

**위아래가 잘려요.** 가로를 배너 너비에 맞추려고 그림을 크게 키우면, 세로가 240px보다 훨씬 길어져서 넘치는 위·아래가 잘립니다. `background-position: center` 때문에 **가운데 부분**이 보여요. 창 너비를 줄이면 잘리는 양이 줄어들어요.
</details>

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 산 사진이 커져서 배너를 **빈틈없이** 덮어요. 남색 바탕은 더 이상 보이지 않아요.
- 배너 위쪽에 **가로로 긴 반투명 검은 띠**가 생기고, 그 안에 **흰 글자** `여름 여행 준비 세일` 이 보여요. 띠 뒤로 산 사진이 비쳐 보여요.
- 브라우저 창 너비를 바꿔 보세요. 그림이 늘 배너를 꽉 채운 채로 **잘리는 부분만** 달라져요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `background-size: cover;` | 비율은 지키며 상자를 **빈틈없이 덮기**. 넘치는 부분은 잘림 (Figma 이미지 **Fill** 모드) |
| `background-size: contain;` | 비율은 지키며 **그림 전체가 다 보이게**. 빈 곳이 생길 수 있음 (Figma 이미지 **Fit** 모드) |
| `background-position: center;` | 그림의 **가운데**를 기준으로 놓기. `top`, `left bottom` 처럼도 써요 |
| `rgb(0 0 0 / 50%)` | W07에서 배운 투명도 있는 색. 검정을 50%만 칠해서 뒤가 비쳐요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 3에서 넣은 `background-size: cover;` 의 `cover`를 `contain`으로 바꿔 보세요. → 산 사진 **전체**가 보이도록 작아지고, 좌우에 빈 곳이 생겨요(`no-repeat`라서 빈 곳은 남색). 확인했으면 `cover`로 되돌리세요.
- `background-position: center;` 의 `center`를 `top`으로 바꿔 보세요. → 그림의 **윗부분(해 쪽)** 이 보여요. 되돌려 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

배너처럼 **크기가 화면마다 달라지는 상자**에 그림을 깔 때는 `cover` + `center`가 기본 조합이에요. 어떤 화면에서도 빈틈이 생기지 않고, 그림의 중요한 가운데가 보이니까요.
그리고 사진 위에 글자를 얹을 때는 글자 뒤에 **반투명 바탕**을 깔아 읽기 쉽게 해 주세요(대비, 접근성).

---

## 2. display — 상자가 놓이는 방식

> ⏱ [첫날 3~4교시] 강사 설명 총 18분 · 훈련생 실습 총 49분 (합계 67분)

### 개념 이해

⏱ 강사 설명 5분

HTML 요소는 태어날 때부터 놓이는 방식이 정해져 있어요.

```
block (p, h1, div, li …)          inline (span, a, strong …)
┌──────────────────────────┐      글자 글자 [span] 글자 [a링크] 글자
│ 한 줄 통째로              │      ↑ 글자처럼 줄 안에서 옆으로 흘러감
└──────────────────────────┘
┌──────────────────────────┐      inline-block
│ 다음 block은 아래 줄로    │      글자 [ 너비·높이 있는 상자 ] 글자
└──────────────────────────┘      ↑ 줄 안에 놓이지만 크기를 가질 수 있음
```

| display | 줄 바꿈 | `width`·`height` | 예 |
|---|---|---|---|
| `block` | 앞뒤로 줄이 바뀜 | 먹음 | 문단, 제목, 목록 항목 |
| `inline` | 줄 안에서 옆으로 | **안 먹음** (위아래 padding은 칠해지지만 줄 간격을 밀어내지 않음) | 글자 일부 강조, 링크 |
| `inline-block` | 줄 안에서 옆으로 | 먹음 | 태그 칩, 버튼 |
| `none` | — | — | **화면에서 사라짐** (자리도 없음) |

> 💡 (Figma를 써 본 적이 있다면) Figma로 비유하면, block은 **세로 Auto Layout 안에서 Fill container로 늘어난 레이어**, inline은 **텍스트 레이어 안 글자 일부**, inline-block은 **글자 사이에 끼운 작은 프레임**이에요.

### ✍️ 따라 치기 — Step 4. inline 요소에 너비 주어 보기

⏱ 훈련생 실습 8분

`style.css` 맨 아래에 이어서 칩니다. 상품 분류(`상의`, `하의`)를 감싼 `<span>`을 꾸며요.

```css
.product-category {
  width: 80px;
  padding: 4px 8px;
  font-size: 0.75rem;
  color: #2563eb;
  background-color: #eff6ff;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`width: 80px` 를 줬으니 `상의` 칸은 80px 너비가 될까요? 저장하기 전에 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `상의`, `하의` 글자 뒤에 연한 파란 바탕이 생기지만, 바탕은 **글자 길이만큼만** 칠해져요. 80px가 되지 **않아요.**
- `<span>`은 inline이라서 `width`를 무시하기 때문이에요.
- **F12 → Elements** 에서 `<span class="product-category">`를 클릭하고 오른쪽 **Styles** 를 보세요. `width: 80px` 줄이 **흐리게** 보이고 옆에 작은 아이콘이 붙어요. 아이콘에 마우스를 올리면 "이 속성은 지금 효과가 없다"는 이유가 영어로 나와요. (Chrome 버전에 따라 모양이나 문구가 다를 수 있어요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `width: 80px;` | 너비 80px. 하지만 **inline 요소에는 먹지 않아요** |
| `padding: 4px 8px;` | 좌우 8px는 글자를 밀어내요. 위아래 4px는 바탕만 칠해지고 윗줄·아랫줄과의 간격은 그대로예요 |

### ✍️ 따라 치기 — Step 5. inline-block으로 바꾸기

⏱ 훈련생 실습 23분

**Step 4에서 만든 `.product-category { }` 안**, `background-color: #eff6ff;` 줄 **바로 아래에** 두 줄을 넣습니다.

```css
  background-color: #eff6ff;
  display: inline-block; /* ← 새로 추가 */
  text-align: center; /* ← 새로 추가 */
}
```

이제 카드를 옆으로 나란히 놓아 볼게요. `style.css` 맨 아래에 이어서 칩니다.

```css
.content {
  padding: 24px;
}

.product-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
```

이어서 아래에 칩니다.

```css
.product-card {
  display: inline-block;
  width: 220px;
  margin: 0 16px 16px 0;
  vertical-align: top; /* 카드 윗선을 맞춰요 */
  background-color: #fff;
}
```

이어서 아래에 카드 안쪽 글자를 다듬습니다.

```css
.product-info {
  padding: 16px;
}

.product-name {
  margin: 8px 0 4px;
  font-size: 1rem;
}
```

이어서 아래에 가격을 칩니다.

```css
.product-price {
  margin: 0;
  font-weight: 700;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- `상의` 칩이 이제 **너비 80px**로 넓어지고, 글자가 칩 가운데에 와요.
- 카드 3개가 **옆으로 나란히** 놓여요. (창이 좁으면 다음 줄로 내려가요.) 목록 앞의 점(•)도 사라졌어요.
- 하지만 사진이 카드 너비(220px)를 **삐져나가** 크게 보이거나 옆 카드와 겹쳐 보일 수 있어요. Step 10에서 고쳐요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `display: inline-block;` | 줄 안에 옆으로 놓이면서, `width`·위아래 padding도 먹는 상자로 바꾸기 |
| `list-style: none;` | 목록 앞 점(•) 없애기 |
| `vertical-align: top;` | inline-block 상자끼리 **윗선**을 맞춰요. 없으면 글자 기준선(아랫선 근처)에 맞춰져 카드 높이가 다를 때 들쭉날쭉해요 |

> 💡 inline-block 카드 사이에는 `margin` 말고도 **글자 한 칸 정도의 작은 틈**이 더 생겨요. HTML에서 `</li>`와 `<li>` 사이의 줄바꿈이 띄어쓰기 한 칸처럼 취급되기 때문이에요. 이런 불편 때문에 요즘은 카드를 나란히 놓을 때 **flex**(W10)를 써요. 오늘은 display 공부를 위해 inline-block으로 해 봅니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 5의 `.product-card { }` 안 `display: inline-block;` 을 `display: block;` 으로 바꿔 보세요. → 카드가 다시 **세로로** 한 줄에 하나씩 쌓여요. 너비는 220px 그대로예요(block도 `width`는 먹으니까요). 확인했으면 `inline-block`으로 되돌리세요.

### ✍️ 따라 치기 — Step 6. display: none으로 숨기기

⏱ 훈련생 실습 6분

지금 화면에 `조건에 맞는 상품이 없어요.` 가 보여요. 상품이 있으니 숨겨야 해요. `style.css` 맨 아래에 이어서 칩니다.

```css
.empty {
  display: none;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`조건에 맞는 상품이 없어요.` 문장이 사라지고, 그 아래 `구매 후기` 제목이 **빈자리 없이 위로 올라와요.** `display: none`은 보이지만 않는 게 아니라 **자리까지 통째로** 없애요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `display: none;` | 화면에서도, 화면 낭독기가 읽는 **접근성 트리**에서도 빼요. Figma에서 레이어 눈(👁)을 끈 것과 비슷해요 |

> 💡 HTML에도 숨기는 방법이 있어요: `<p class="empty" hidden>`. 브라우저는 `hidden` 속성이 있으면 보통 `display: none`처럼 숨겨요. 단, CSS에서 같은 요소에 `display: block` 등을 주면 **CSS가 이겨서 다시 보여요.** 나중에 JavaScript 단원에서 "결과가 0개일 때만 보이기"를 `hidden`으로 켜고 끄게 됩니다.

---

## 3. overflow — 넘치는 내용 다루기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 11분 · 훈련생 실습 총 18분 (합계 29분)

### 개념 이해

⏱ 강사 설명 5분

상자 높이를 정해 두었는데 글이 더 길면? 기본값(`visible`)은 **상자 밖으로 삐져나와** 보여요. (Figma로 치면 프레임의 **Clip content** 를 끈 상태예요.)

| overflow 값 | 넘친 내용 | 스크롤 막대 |
|---|---|---|
| `visible` (기본) | 상자 밖으로 삐져나와 보임 | 없음 |
| `hidden` | 상자 경계에서 **잘려서 안 보임** | 없음 (Figma **Clip content** 켠 상태) |
| `auto` | 잘림 | **넘칠 때만** 생김 |
| `scroll` | 잘림 | 넘치지 않아도 **항상** 생김 |

### ✍️ 따라 치기 — Step 7. overflow로 넘치는 글 다루기

⏱ 훈련생 실습 12분

먼저 넘치는 모습을 봐야 하니, `style.css` 맨 아래에 **`overflow` 줄 없이** 칩니다.

```css
.review {
  max-width: 480px;
  height: 120px;
  padding: 16px;
  background-color: #fff;
}
```

이어서 아래에 칩니다.

```css
.review p {
  margin: 0;
  line-height: 1.6;
}
```

저장하고 화면을 보세요. 후기 글이 **흰 상자 아래로 삐져나와** 회색 바탕 위에 이어져요. 프로필 사진도 아직 원래 크기(200×200px)라 상자보다 크게 삐져나와 보여요. 사진은 Step 8에서 작게 줄여요.
이제 `.review { }` 안, `background-color: #fff;` 줄 **바로 아래에** 한 줄을 넣습니다.

```css
  background-color: #fff;
  overflow: auto; /* ← 새로 추가 */
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 흰 후기 상자가 **높이 120px**에서 딱 잘리고, 오른쪽에 **스크롤 막대**가 생겨요.
- 상자 안에 마우스를 올리고 휠을 굴리면 **상자 안의 글만** 위아래로 움직여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `max-width: 480px;` | W08에서 배운 "최대 너비". 창이 좁으면 더 줄어들어요 |
| `height: 120px;` | 높이를 고정 → 글이 길면 넘쳐요 |
| `overflow: auto;` | 넘칠 때만 스크롤 막대를 만들어 상자 안에서 굴려 보게 해요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 방금 넣은 `overflow: auto;` 의 `auto`를 `hidden`으로 바꿔 보세요. → 스크롤 막대가 사라지고, 넘친 글은 **잘려서 안 보여요.** (읽을 수 없게 되니 글 상자에는 조심해서 써요.)
- `hidden`을 `scroll`로 바꾸고, 후기 글을 한 문장만 남겨 짧게 줄여 보세요. → 넘치지 않는데도 **스크롤 막대 자리가 항상** 보여요(운영체제 설정에 따라 막대가 흐리게 보일 수 있어요). 확인했으면 `auto`와 원래 글로 되돌리세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

고정 높이 + `overflow: auto`는 **약관 동의 상자, 채팅창, 긴 옵션 목록**처럼 "정해진 칸 안에서만 굴러가야 하는" UI에 써요. 하지만 일반 글은 높이를 고정하지 않는 게 기본이에요. 글이 늘어나면 상자도 같이 늘어나는 게 가장 안전하니까요.

---

## 4. 모서리·그림자·사진 맞추기 — 카드 완성

> ⏱ [둘째 날 1~2교시] 강사 설명 총 22분 · 훈련생 실습 총 47분 (합계 69분)

### 개념 이해

⏱ 강사 설명 6분

Figma 이름은 참고용이에요(Figma는 43~44일차 F01에서 배워요). CSS 열만 보면 돼요.

| Figma | CSS | 예 |
|---|---|---|
| Corner radius 16 | `border-radius: 16px;` | 카드 |
| Corner radius를 아주 크게 | `border-radius: 9999px;` | 알약(pill) 모양 칩 |
| 정사각형에 Corner radius 50% | `border-radius: 50%;` | 동그란 프로필 |
| Effects → Drop shadow (X 0, Y 1, Blur 4, 검정 8%) | `box-shadow: 0 1px 4px rgb(0 0 0 / 8%);` | 카드 그림자 |
| Clip content 켜기 | `overflow: hidden;` | 둥근 카드 밖으로 사진 모서리가 안 삐져나오게 |
| 이미지 Fill 모드 | `object-fit: cover;` | `<img>` 사진을 상자에 꽉 채우기 |

### ✍️ 따라 치기 — Step 8. border-radius로 모서리 둥글게

⏱ 훈련생 실습 13분

이번 Step은 **이미 있는 규칙 3곳에 한 줄씩** 더하고, 새 규칙 하나를 만들어요.

① Step 5의 `.product-card { }` 안, `background-color: #fff;` 줄 **바로 아래에**:

```css
  background-color: #fff;
  border-radius: 16px; /* ← 새로 추가 */
  overflow: hidden; /* ← 새로 추가 */
}
```

② Step 4의 `.product-category { }` 안, `text-align: center;` 줄 **바로 아래에**:

```css
  text-align: center;
  border-radius: 9999px; /* ← 새로 추가 */
}
```

③ Step 7의 `.review { }` 안, `overflow: auto;` 줄 **바로 아래에**:

```css
  overflow: auto;
  border-radius: 8px; /* ← 새로 추가 */
}
```

④ `style.css` 맨 아래에 이어서 칩니다.

```css
.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 카드 네 모서리가 **둥글게** 바뀌어요.
- `상의`·`하의` 칩이 **양 끝이 반원인 알약 모양**이 돼요.
- 후기 상자 모서리가 살짝 둥글어지고, 프로필 사진이 **동그라미**가 돼요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `border-radius: 16px;` | 네 모서리를 반지름 16px로 둥글게 |
| `border-radius: 9999px;` | 상자 높이보다 훨씬 큰 값 → 짧은 쪽이 완전한 반원이 되어 알약 모양 |
| `border-radius: 50%;` | %는 상자 크기 기준. **정사각형**에 50%를 주면 원이 돼요 (직사각형이면 타원) |
| `overflow: hidden;` (카드) | 카드 밖으로 나가는 부분을 잘라요. 사진의 **네모난 모서리**가 둥근 카드 곡선에 맞춰 잘려요 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

①에서 넣은 `overflow: hidden;` 줄을 잠깐 지우고 저장해 보세요. (Step 10까지 마친 뒤에 하면 더 잘 보여요.)
- 카드 **아래쪽** 모서리는 둥근데, **위쪽** 모서리는 사진 때문에 다시 **뾰족한 네모**로 보여요.
- 이유: `border-radius`는 카드 자신의 배경과 테두리만 둥글게 할 뿐, **안에 든 사진까지 잘라 주지는 않아요.** 사진을 잘라 주는 건 `overflow: hidden`이에요.
- DevTools로 확인: **F12 → Elements** 에서 `<li class="product-card">`를 고르고, **Styles** 에서 `overflow: hidden` 왼쪽 **체크 상자**를 껐다 켜 보세요. 지우지 않고도 같은 비교를 할 수 있어요.

확인했으면 `overflow: hidden;` 을 **다시 넣어 두세요.**

### ✍️ 따라 치기 — Step 9. box-shadow로 그림자 넣기

⏱ 훈련생 실습 8분

Step 5의 `.product-card { }` 안, `overflow: hidden;` 줄 **바로 아래에** 한 줄을 넣습니다.

```css
  overflow: hidden;
  box-shadow: 0 1px 4px rgb(0 0 0 / 8%); /* ← 새로 추가 */
}
```

그리고 `style.css` 맨 아래에 마우스를 올렸을 때 그림자를 칩니다.

```css
.product-card:hover {
  box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 카드 아래쪽에 **아주 옅은 그림자**가 생겨 카드가 바탕에서 살짝 떠 보여요.
- 카드에 마우스를 올리면 그림자가 **더 크고 진하게** 바뀌어 카드가 더 떠오른 느낌이 나요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

`box-shadow: 0 1px 4px rgb(0 0 0 / 8%);` 의 값 4개는 순서가 정해져 있어요.

| 순서 | 값 | 뜻 | Figma Drop shadow |
|---|---|---|---|
| 1 | `0` | 오른쪽으로 얼마나 (가로 이동) | X |
| 2 | `1px` | 아래로 얼마나 (세로 이동) | Y |
| 3 | `4px` | 얼마나 흐리게 퍼질지 | Blur |
| 4 | `rgb(0 0 0 / 8%)` | 그림자 색 (검정 8%) | 색 · 투명도 |

> 💡 흐림 다음에 값을 하나 더 쓰면 **Spread**(그림자 크기 키우기)예요: `0 1px 4px 2px …`. 그림자는 상자 크기나 다른 요소의 자리에 **영향을 주지 않아요.** 그냥 그려지기만 해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `.product-card { }` 안 `box-shadow` 의 `0 1px 4px` 를 `8px 8px 0` 으로 바꿔 보세요. 어떤 그림자가 될까요? → 오른쪽 아래로 8px 밀린, **흐림 없는 딱딱한 그림자**(레트로 스티커 느낌). 확인했으면 `0 1px 4px` 로 되돌리세요.

### ✍️ 따라 치기 — Step 10. object-fit으로 사진 꽉 채우기

⏱ 훈련생 실습 7분

`style.css` 맨 아래에 이어서 칩니다.

```css
.product-image {
  display: block;
  width: 100%;
  height: 160px;
  object-fit: cover;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

상품 사진은 원래 가로 400px × 세로 300px(4:3)이에요. 카드 너비 220px × 높이 160px 상자에 `object-fit: cover`로 넣으면 사진이 **찌그러질까요, 잘릴까요?**

<details>
<summary>정답 보기</summary>

**잘려요(찌그러지지 않아요).** `cover`는 비율을 지키며 상자를 꽉 채우고, 남는 부분은 잘라 냅니다. 220×160 상자는 4:3보다 아주 조금 납작해서 **위아래가 살짝** 잘려요. `object-fit`이 없으면(기본값 `fill`) 비율을 무시하고 상자에 억지로 맞춰서 **찌그러져요.**
</details>

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 사진이 카드 너비에 딱 맞고 높이 160px로 정리돼요. 세 카드의 사진 높이가 **모두 같아요.**
- Step 8의 `overflow: hidden` 덕분에 사진 **위쪽 모서리도 카드 곡선대로 둥글게** 잘려 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `display: block;` | `<img>`는 원래 inline이라 글자처럼 줄 위에 앉아서 **아래에 작은 틈**이 생겨요. block으로 바꾸면 틈이 없어져요 |
| `width: 100%;` | 부모(카드) 너비에 맞추기 |
| `height: 160px;` | 높이 고정 → 사진마다 원래 비율이 달라도 같은 높이 |
| `object-fit: cover;` | `<img>`판 `background-size: cover`. 비율 지키며 꽉 채우고 넘치는 부분은 잘라요 |

| 비교 | 배경 그림 | `<img>` 사진 |
|---|---|---|
| 꽉 채우기 | `background-size: cover` | `object-fit: cover` |
| 언제 | 꾸미기용 그림(배너 장식) | **내용인 사진**(상품 사진 — `alt`로 설명이 필요한 것) |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `object-fit: cover;` 의 `cover`를 `contain`으로 바꿔 보세요. → 사진 **전체가 다** 보이도록 작아지고, 좌우에 빈 곳이 생겨요. `fill`로 바꾸면 → 사진이 살짝 **납작하게 찌그러져요.** 확인했으면 `cover`로 되돌리세요.

---

## 5. float — 예전 방식은 "글 감싸기"에만

> ⏱ [둘째 날 2교시] 강사 설명 총 7분 · 훈련생 실습 총 11분 (합계 18분)

### 개념 이해

⏱ 강사 설명 3분

예전에는 `float`로 카드를 옆으로 나란히 놓는 **페이지 배치**까지 했어요. 하지만 띄운 요소가 부모 높이에서 빠져 버리는 등 고칠 일이 많아서, 지금은 배치에 **flex(W10~W11)와 grid(W13)** 를 써요.
`float`는 원래 목적인 **"사진 옆으로 글이 흐르게"** 할 때만 알아 두면 돼요. 잡지 기사에서 사진 둘레를 글이 감싸는 모양이에요.

### ✍️ 따라 치기 — Step 11. 예전 방식 float으로 글 흐르게 하기

⏱ 훈련생 실습 6분

Step 8의 `.avatar { }` 안, `border-radius: 50%;` 줄 **바로 아래에** 두 줄을 넣습니다.

```css
  border-radius: 50%;
  float: left; /* ← 새로 추가 */
  margin-right: 16px; /* ← 새로 추가 */
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 프로필 동그라미가 후기 상자 **왼쪽 위**에 붙고, 후기 글이 그 **오른쪽을 감싸며** 흘러요.
- 글이 동그라미보다 길어지면, 동그라미 아래부터는 글이 다시 **왼쪽 끝까지** 넓게 흘러요. 이게 float의 "감싸기"예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `float: left;` | 요소를 왼쪽으로 띄우고, 뒤따르는 글이 오른쪽 둘레를 흐르게 해요 |
| `margin-right: 16px;` | 사진과 글 사이 숨 쉴 틈 |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `float: left;` 의 `left`를 `right`로 바꾸고, `margin-right` 를 `margin-left` 로 바꿔 보세요. → 동그라미가 **오른쪽 위**로 가고 글이 왼쪽을 감싸요. 확인했으면 되돌리세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 93분

### 기본 과제 — MY SHOP 상품 카드 꾸미기

⏱ 훈련생 실습 59분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `style.css`의 **TODO** 를 순서대로 채우세요. `index.html`을 **Open with Live Server** 로 열어 확인합니다.
`/* TODO … */` 는 주석(메모)이에요. 지우지 말고, **그 아래 빈 줄에** 코드를 치세요. HTML은 이미 완성되어 있어서 고치지 않아도 돼요.

할 일 요약:
1. `.header`에 배경 이미지(`images/landscape.jpg`)를 깔고, 빈틈없이 덮게 하기(`cover`, `center`, 반복 없음)
2. `.filter-btn` 을 알약 모양 버튼으로 (모서리 `9999px`, 흰 배경, 회색 테두리)
3. `.filter-btn.is-active` 를 파란 배경(`#2563eb`) · 흰 글자로
4. `.product-card` 를 inline-block으로 나란히 놓기 (너비 220px, 윗선 맞추기)
5. `.product-card` 모서리 16px, 사진 모서리 잘라 내기, 그림자 넣기
6. `.product-image` 를 카드 너비 · 높이 160px로 꽉 채우기(`object-fit`)
7. `.product-category` 를 inline-block 알약 칩으로
8. `.empty` 숨기기

완성하면: 산 사진 배너 위에 `MY SHOP` 제목과 검색창, 그 아래 알약 버튼 5개(`전체`만 파란색), `4개 상품` 문구, 둥근 카드 4장이 옆으로 나란히(창 너비에 따라 줄바꿈), `조건에 맞는 상품이 없어요.` 는 안 보여요.

### 도전 과제 — 이벤트 배너와 후기 카드

⏱ 훈련생 실습 19분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 을 열어 보세요. HTML은 완성되어 있고, `challenge.css` 는 **힌트만** 있어요. 아래 모습이 되게 직접 설계해 보세요.
- 배너: 산 사진이 꽉 차고, 그 위 글자가 잘 읽히게(반투명 바탕 또는 진한 바탕색). 배너 모서리는 둥글게, 사진 모서리도 함께 둥글게.
- 후기 카드 3개: 흰 바탕, 둥근 모서리, 옅은 그림자. 동그란 프로필 사진 옆으로 글이 흐르게(float).
- 후기 글이 길면 카드 높이는 그대로 두고 카드 **안에서만** 스크롤.
- "더 보기" 링크(`<a>`)를 inline-block 버튼처럼(너비·위아래 여백이 먹게).

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — overflow 문제 해결 가설 세우기

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 짝 디버거 | 가설 → 확인 → 결론 순서로 기록하기 |

1. **맥락 주기**: 글자가 넘치는 상자 코드를 붙여요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 상자에서 글자가 넘쳐. 해결 방법 3가지를 장단점과 함께 표로 줘(코드는 한 줄씩만).
[코드]
```

3. **검증**: 세 방법 중 **두 가지를 직접 적용**해 화면을 비교하고, 내 페이지에 맞는 하나를 이유와 함께 고르세요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

CSS는 틀려도 빨간 오류 메시지가 **나오지 않아요.** 그냥 "적용이 안 될" 뿐이에요. 그래서 **F12 → Elements → Styles** 에서 내 규칙이 보이는지, 줄이 그어졌거나 흐린지부터 봐요.

| 증상 | 원인 | 해결 |
|---|---|---|
| 배경 그림이 안 보임 (Console에 `404 (Not Found)` 와 그림 이름이 보임) | `url()` 경로 오타, 또는 `images/` 폴더에 그림을 안 넣음 | 경로는 **CSS 파일 기준**. 파일 이름·폴더 철자 확인 |
| 배경 그림이 안 보이는데 404도 없음 | 상자에 높이가 없음(내용이 없거나 적음) | `height` 나 `padding`으로 상자 크기를 만들어 주기 |
| 배경 그림이 바둑판처럼 반복됨 | `background-repeat: no-repeat` 빠짐 | 추가하거나 `background-size: cover` 함께 쓰기 |
| `<span>`, `<a>`에 `width`가 안 먹음 (Styles에서 흐리게 표시) | inline 요소 | `display: inline-block` (또는 block) |
| inline-block 카드 높이가 들쭉날쭉 정렬됨 | 기본 정렬이 글자 기준선 | `vertical-align: top` |
| 카드는 둥근데 사진 모서리가 뾰족함 | 카드에 `overflow: hidden` 없음 | 카드에 `overflow: hidden` |
| 사진이 찌그러짐 | 너비·높이를 둘 다 정했는데 `object-fit` 없음 | `object-fit: cover` |
| 사진 아래에 작은 틈이 있음 | `<img>`가 inline이라 글자 줄 아래 여유가 생김 | `display: block` |
| 숨긴 요소 자리가 비어 있음 | `visibility: hidden`(자리는 남김)을 씀 | 자리까지 없애려면 `display: none` |
| `hidden` 속성을 줬는데 보임 | CSS에서 같은 요소에 `display: block` 등을 줌 → CSS가 이김 | 그 CSS 줄을 빼거나 클래스로 나눠 쓰기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `background-color`와 `background-image`를 함께 쓰는 이유를 말할 수 있다
- [ ] `background-size: cover`와 `contain`의 차이를 화면으로 보여 줄 수 있다
- [ ] block · inline · inline-block의 차이를 `<span>`에 `width`를 줘서 설명할 수 있다
- [ ] `display: none`은 자리까지 없앤다는 것을 안다
- [ ] 둥근 카드 + `overflow: hidden` + `object-fit: cover` 로 사진 카드를 만들 수 있다
- [ ] `box-shadow` 값 4개(가로·세로·흐림·색)를 말할 수 있다 (선택: Figma Drop shadow와 짝짓기)
- [ ] float는 "글 감싸기"용 예전 방식이고, 배치는 flex·grid로 한다는 것을 안다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 카드를 inline-block으로 나란히 놓아 봤는데, 사이에 생기는 작은 틈과 `vertical-align` 같은 손볼 곳이 많았어요.
다음 시간(W10)에는 **Flexbox** 로 Figma **Auto Layout** 과 똑같이 "방향 · 간격 · 정렬"을 정해, 카드와 헤더를 훨씬 쉽고 깔끔하게 배치해 봅니다.
