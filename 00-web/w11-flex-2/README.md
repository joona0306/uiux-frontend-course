# W11. Flexbox ② 늘이기·줄이기·줄바꿈, 레이아웃 실습

> 📅 과정 21~22일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 69분 · 훈련생 실습 총 331분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 지난 시간이 **부모(플렉스 컨테이너)** 의 설정이었다면, 오늘은 **안에 든 아이템 하나하나**의 크기 설정이에요.
> "내용만큼 · 남는 만큼 꽉 · 정한 크기 그대로" 세 가지(Figma에서는 **Hug · Fill · Fixed** 라고 불러요)를 CSS로 만들고, MY SHOP 상품 8개 목록을 완성합니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `flex-wrap` 으로 넘치는 아이템을 다음 줄로 넘길 수 있다.
- [ ] `flex-grow` · `flex-shrink` · `flex-basis` (그리고 줄임말 `flex`)로 아이템이 늘어나고 줄어드는 정도를 정할 수 있다.
- [ ] "내용만큼(Hug) · 꽉 채우기(Fill) · 고정(Fixed)" 크기를 CSS로 만들어 MY SHOP 헤더와 상품 목록을 완성할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| `flex-wrap` (플렉스 랩) | 아이템이 한 줄에 다 안 들어갈 때 **다음 줄로 넘길지** 정하는 속성. **부모**에 쓴다 |
| `flex-grow` (플렉스 그로우) | **남는 공간**을 이 아이템이 얼마나 가져갈지(늘어나기). 기본 `0` = 안 늘어남 |
| `flex-shrink` (플렉스 슈링크) | 공간이 **모자랄 때** 이 아이템이 얼마나 줄어들지. 기본 `1` = 줄어듦 |
| `flex-basis` (플렉스 베이시스) | 늘이고 줄이기 전의 **시작 크기**. 기본 `auto` = `width` 값, 없으면 내용 크기 |
| `flex` (플렉스, 줄임말) | 위 세 개를 한 줄에 쓰는 방법. `flex: 늘어나기 줄어들기 시작크기` |
| `align-self` (얼라인 셀프) | **이 아이템 하나만** 교차축 정렬을 따로 정하기 |
| `order` (오더) | 아이템이 **화면에 보이는 순서**를 바꾸는 속성 (주의해서 쓴다) |
| Hug contents (허그) | Figma: 내용물 크기에 딱 맞추기 |
| Fill container (필) | Figma: 부모의 남는 공간을 꽉 채우기 |
| Fixed (픽스드) | Figma: 정한 크기(예: 220) 그대로 유지하기 |
| `min-width` / `max-width` | 최소 너비 / 최대 너비. Figma의 Min width / Max width |
| 가로 스크롤 | 내용이 화면보다 넓어서 페이지가 옆으로 밀리는 현상. 보통 레이아웃이 깨졌다는 신호 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 5분 (합계 7분)

0. 오늘 자료는 강의 자료의 `00-web/w11-flex-2/` 안에 있어요. `examples/`(완성본), `exercises/`(실습 파일)를 수업 중에 씁니다.
1. 바탕화면(또는 수업 폴더)에 `web-w11` 폴더를 새로 만듭니다.
2. VS Code 메뉴 **File → Open Folder…** 로 `web-w11` 폴더를 엽니다.
3. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html`, `style.css`, `shop.html`, `shop.css` 네 파일을 만듭니다.
4. **새 폴더** 아이콘을 눌러 `images` 폴더를 만듭니다.
5. 윈도우 파일 탐색기(Mac은 Finder)로 강의 자료의 `docs/shared/images/` 를 열고, 상품 그림 **8장**(`shirt.jpg` `knit.jpg` `denim.jpg` `chino.jpg` `sneakers.jpg` `loafer.jpg` `crossbag.jpg` `tote.jpg`)을 VS Code의 `images` 폴더 위로 끌어다 놓습니다. (같은 그림이 `00-web/w11-flex-2/examples/images/` 에도 있어요.)

```
web-w11/
├─ images/      ← 상품 그림 8장
├─ index.html   ← 1~2절 놀이터
├─ style.css
├─ shop.html    ← 4절 MY SHOP
└─ shop.css
```

> 💡 HTML 파일은 마우스 오른쪽 버튼 → **Open with Live Server** 로 엽니다.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 줄바꿈 — flex-wrap

> ⏱ [첫날 1~2교시] 강사 설명 총 4분 · 훈련생 실습 총 50분 (합계 54분)

### 개념 이해

⏱ 강사 설명 4분

W10 마지막에 카드에 `width: 220px` 을 줬는데, 창을 줄이니 카드가 220px보다 **좁아졌죠?** 플렉스 아이템은 기본으로 "한 줄에 다 넣기 위해 **줄어드는**" 성질이 있기 때문이에요. 아이템이 많아지면 줄어드는 대신 **다음 줄로 넘기는** 게 더 자연스러울 때가 많아요. 그게 `flex-wrap` 이에요. Figma Auto Layout의 **Wrap** 설정과 같습니다.

| `flex-wrap` 값 | 자리가 모자라면 |
|---|---|
| `nowrap` (노랩, **기본값**) | 한 줄을 고집하고, 아이템을 **줄여서** 넣는다 |
| `wrap` (랩) | 들어가지 않는 아이템을 **다음 줄로** 넘긴다 |

### ✍️ 따라 치기 — Step 1. 놀이터 준비하기

⏱ 훈련생 실습 25분

`index.html` 에 기본 뼈대를 칩니다. (W10과 같은 모양이에요. `!` + Tab 으로 만들고 고쳐도 됩니다.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W11 플렉스 놀이터 2</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
```

이어서 `</head>` **바로 아래**에 칩니다.

```html
<body>
  <h1>플렉스 놀이터 2 — 아이템 속성</h1>
  <p>오늘은 부모가 아니라 <strong>아이템(자식)</strong>에 쓰는 속성을 배워요.</p>
</body>
</html>
```

`style.css` 에 기본 스타일을 칩니다. W10 `style.css` 의 Step 1 부분과 **똑같아요.** (W10 파일에서 복사해 와도 괜찮아요 — 이미 쳐 본 코드니까요.)

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
body {
  margin: 0;
  padding: 24px;
  font-family: 'Noto Sans KR', sans-serif;
  background-color: #f3f4f6;
  color: #111827;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
h2 {
  margin: 0 0 8px;
  font-size: 1rem;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo {
  margin-bottom: 24px;
  padding: 16px;
  border: 2px dashed #6b7280;
  background-color: #fff;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.box {
  padding: 16px;
  border-radius: 8px;
  background-color: #2563eb;
  color: #fff;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`index.html` 을 **Open with Live Server** 로 열면, 회색 화면에 제목과 안내 문장 한 줄만 보여요. 아직 실험 상자는 없어요.

### ✍️ 따라 치기 — Step 2. flex-wrap으로 줄바꿈하기

⏱ 훈련생 실습 13분

`index.html` 의 `</body>` **바로 위**에 칩니다. (앞으로 놀이터 HTML은 따로 말이 없으면 `</body>` 바로 위에, CSS는 `style.css` 맨 아래에 이어서 칩니다.)

```html
  <h2>Step 2. flex-wrap</h2>
  <div class="demo demo-wrap">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
    <div class="box">4</div>
    <div class="box">5</div>
    <div class="box">6</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다. 컨테이너를 일부러 **좁게(최대 480px)** 만들어 줄바꿈이 잘 보이게 했어요.

```css
.demo-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 480px;
}

.demo-wrap .box {
  width: 140px;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

점선 상자 안에 140px짜리 파란 상자가 **한 줄에 3개씩, 두 줄**(`1 2 3` / `4 5 6`)로 놓여요. 줄과 줄 사이도 8px 떨어져 있어요. `gap` 은 줄 사이에도 생기거든요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`flex-wrap: wrap;` 줄을 **지우면** 어떻게 될까요? 상자 6개가 다음 줄로 넘어갈까요, 아니면 다른 일이 생길까요? 적어 본 다음 지우고 저장해 보세요.

<details>
<summary>정답 보기</summary>

6개가 **한 줄에** 모두 들어가고, 각 상자가 `width: 140px` 보다 훨씬 **좁아져요**(약 67px). 기본값 `nowrap` 은 줄바꿈 대신 아이템을 **줄여서** 한 줄에 넣기 때문이에요. 이 "줄어드는 성질"이 바로 Step 4의 `flex-shrink` 예요. 확인했으면 `flex-wrap: wrap;` 을 다시 쳐 두세요.
</details>

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

`flex-wrap: wrap;` 줄을 `.demo-wrap` 에서 **잘라 내서**(`Ctrl + X`) `.demo-wrap .box` 규칙 안(`width: 140px;` 아래)에 붙여 넣고 저장해 보세요. 줄바꿈이 사라지고 상자들이 한 줄로 찌그러져요.
- 오류 메시지는 **나오지 않아요.** `flex-wrap` 은 문법상 맞는 속성이니까요.
- 파란 상자 하나를 **검사(Inspect)** → **Styles** 탭에서 `.demo-wrap .box` 규칙을 보면, `flex-wrap: wrap;` 줄 옆에 작은 **정보(ⓘ) 아이콘**이 붙어 있어요. 마우스를 올리면 "이 요소에서는 효과가 없다"는 설명이 나와요. (모양과 문구는 Chrome 버전에 따라 다를 수 있어요.)
- 왜? `flex-wrap` 은 **부모(컨테이너)** 속성인데 자식에 썼기 때문이에요. 다시 `.demo-wrap` 안으로 옮겨 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`.demo-wrap .box` 의 `width: 140px;` 을 `width: 200px;` 로 바꿔 보세요. 한 줄에 몇 개가 들어갈까요? → 점선 안쪽 너비(약 444px)에 200px 상자가 **2개씩** 들어가서 세 줄이 돼요. 확인했으면 `140px` 로 돌려 두세요.

---

## 2. 늘이기·줄이기 — 아이템에 쓰는 속성

> ⏱ [첫날 2~4교시] 강사 설명 총 26분 · 훈련생 실습 총 86분 (합계 112분)

### 개념 이해

⏱ 강사 설명 4분

지금부터는 **자식(아이템)** 에 쓰는 속성이에요. 플렉스 아이템의 크기는 이렇게 정해져요.

```
1) 시작 크기(flex-basis)대로 일단 놓아 본다
2-a) 공간이 남으면   → flex-grow 가 있는 아이템이 남는 공간을 나눠 가진다 (늘어나기)
2-b) 공간이 모자라면 → flex-shrink 가 있는 아이템이 모자란 만큼 줄어든다 (줄어들기)
```

| 속성 | 기본값 | 기본값의 뜻 |
|---|---|---|
| `flex-grow` | `0` | 남는 공간이 있어도 **안 늘어나요** |
| `flex-shrink` | `1` | 공간이 모자라면 **줄어들어요** (그래서 W10 카드가 줄었죠) |
| `flex-basis` | `auto` | `width` 가 있으면 그 값, 없으면 **내용 크기**에서 시작 |

### ✍️ 따라 치기 — Step 3. flex-grow로 남는 공간 채우기

⏱ 훈련생 실습 11분

`index.html` 의 `</body>` 바로 위에 칩니다. 두 번째 상자에만 `grow` 클래스를 붙였어요.

```html
  <h2>Step 3. flex-grow</h2>
  <div class="demo demo-grow">
    <div class="box">1</div>
    <div class="box grow">2 나만 늘어나요</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-grow {
  display: flex;
  gap: 8px;
}

.grow {
  flex-grow: 1;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`1` 과 `3` 은 글자만큼 좁고, 가운데 `2 나만 늘어나요` 상자가 **남는 가로 공간을 전부 차지**해서 길게 늘어나요. 그래서 `3` 은 점선 상자의 오른쪽 끝에 붙어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 코드 | 뜻 |
|---|---|
| `class="box grow"` | `.box`(파란 모양) + `.grow`(늘어나기) 두 클래스 |
| `flex-grow: 1;` | "남는 공간을 1만큼의 비율로 가져갈게요". 혼자만 1이면 **남는 공간 전부** |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`index.html` Step 3의 세 번째 상자 `<div class="box">3</div>` 를 `<div class="box grow">3</div>` 로 바꿔 보세요. → `2` 와 `3` 이 함께 늘어나요. 그런데 **두 상자의 너비가 똑같지는 않아요.** `2 나만 늘어나요` 가 여전히 더 넓어요. `flex-grow` 는 "전체 너비"가 아니라 **남는 공간**을 1 : 1로 나누기 때문이에요(원래 글자 폭은 각자 그대로). 확인했으면 `class="box"` 로 돌려 두세요. 똑같이 나누는 법은 Step 6에서!

---

### ✍️ 따라 치기 — Step 4. flex-shrink로 줄어들지 않게 하기

⏱ 훈련생 실습 13분

`index.html` 의 `</body>` 바로 위에 칩니다.

```html
  <h2>Step 4. flex-shrink</h2>
  <div class="demo demo-shrink">
    <div class="box">1 줄어요</div>
    <div class="box no-shrink">2 안 줄어요</div>
    <div class="box">3 줄어요</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다. 상자 3개(200px씩)가 다 들어가지 못하도록 컨테이너를 일부러 좁혔어요.

```css
.demo-shrink {
  display: flex;
  gap: 8px;
  max-width: 480px;
}

.demo-shrink .box {
  width: 200px;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.no-shrink {
  flex-shrink: 0;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

세 상자 모두 `width: 200px` 인데, 가운데 `2 안 줄어요` 만 **200px 그대로**이고 `1 줄어요`, `3 줄어요` 는 약 114px로 **좁아졌어요.** 모자란 공간을 줄어들 수 있는 두 상자가 나눠서 줄어든 거예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 코드 | 뜻 |
|---|---|
| `flex-shrink: 0;` | "공간이 모자라도 **절대 줄어들지 마**". Figma에서 Fixed 크기를 지키는 것과 같아요 |
| (안 쓴 상자) | 기본값 `flex-shrink: 1` → 모자란 만큼 함께 줄어듦 |

### 💡 줄어드는 데도 한계가 있어요

⏱ 강사 설명 2분

플렉스 아이템은 보통 **내용(가장 긴 낱말, 그림, 입력창의 기본 너비)보다 좁게는** 줄어들지 않아요. 아이템의 최소 너비(`min-width`) 기본값이 "내용 크기"이기 때문이에요. 그래서 가끔 `flex-shrink` 가 있는데도 안 줄어들고 **화면 밖으로 삐져나가요.** 이때는 그 아이템에 `min-width: 0;` 을 주면 더 줄어들 수 있어요. 4절 MY SHOP 헤더에서 실제로 만나게 됩니다.

---

### ✍️ 따라 치기 — Step 5. flex-basis로 시작 크기 정하기

⏱ 훈련생 실습 10분

`index.html` 의 `</body>` 바로 위에 칩니다.

```html
  <h2>Step 5. flex-basis</h2>
  <div class="demo demo-basis">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-basis {
  display: flex;
  gap: 8px;
}

.demo-basis .box {
  flex-basis: 120px;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

세 상자가 모두 **120px 너비**로 나란히 놓여요. `width: 120px` 를 준 것과 겉보기는 같아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 코드 | 뜻 |
|---|---|
| `flex-basis: 120px;` | **주축 방향**의 시작 크기 120px. 주축이 가로(row)면 너비처럼, 세로(column)면 높이처럼 동작 |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`.demo-basis .box` 규칙 안 `flex-basis: 120px;` **위 줄**에 `width: 300px;` 을 추가해 보세요. 상자가 300px이 될까요? → **120px 그대로예요.** `flex-basis` 가 `auto` 가 아닌 값이면 `width` 보다 `flex-basis` 가 먼저예요. 확인했으면 `width: 300px;` 줄은 지워 주세요.

---

### 개념 이해 — 줄임말 `flex`

⏱ 강사 설명 5분

세 속성을 매번 따로 쓰기 번거로워서, 실무에서는 줄임말 `flex` 를 많이 써요.

```
flex: 1 1 0%;
      │ │ └ flex-basis  (시작 크기)
      │ └── flex-shrink (줄어들기)
      └──── flex-grow   (늘어나기)
```

| 쓰는 법 | 풀어 쓰면 | 뜻 | Figma로 치면 |
|---|---|---|---|
| (아무것도 안 씀) | `0 1 auto` | 안 늘어나고, 모자라면 줄어듦, 시작은 내용 크기 | Hug contents |
| `flex: 1;` | `1 1 0%` | 시작 크기 **0**에서 남는 공간을 나눠 가짐 → 형제끼리 **똑같이** | Fill container |
| `flex: auto;` | `1 1 auto` | 내용 크기에서 시작해 남는 공간을 나눠 가짐 | |
| `flex: none;` | `0 0 auto` | 안 늘어나고 안 줄어듦 | |
| `flex: 0 0 220px;` | (그대로) | 늘지도 줄지도 않고 220px | Fixed width 220 |

### ✍️ 따라 치기 — Step 6. flex: 1로 똑같이 나누기

⏱ 훈련생 실습 10분

`index.html` 의 `</body>` 바로 위에 칩니다. 두 번째 상자만 글자를 길게 했어요.

```html
  <h2>Step 6. flex: 1</h2>
  <div class="demo demo-equal">
    <div class="box">1</div>
    <div class="box">2 글자가 아주 긴 상자</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-equal {
  display: flex;
  gap: 8px;
}

.demo-equal .box {
  flex: 1;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

세 상자가 점선 상자를 **세 칸으로 똑같이** 나눠 가져요. 글자가 긴 `2 글자가 아주 긴 상자` 도 `1`, `3` 과 **너비가 같아요.** 탭 메뉴, 버튼 두 개짜리 줄처럼 "똑같이 나누기"가 필요할 때 쓰는 단골 코드예요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`flex: 1;` 을 `flex-grow: 1;` 로 바꾸면 세 상자의 너비는 여전히 같을까요? 먼저 적고 바꿔서 확인해 보세요.

<details>
<summary>정답 보기</summary>

**같지 않아요.** 가운데 상자가 더 넓어요. `flex-grow: 1` 만 쓰면 `flex-basis` 는 기본값 `auto`(내용 크기)라서, 각자 **글자 폭에서 시작해** 남는 공간만 똑같이 나눠요. `flex: 1` 은 시작 크기를 **0**으로 만들어서 전체를 똑같이 나누는 거예요. (Step 3 바꿔보기와 같은 이야기!) 확인했으면 `flex: 1;` 로 돌려 두세요.
</details>

---

### ✍️ 따라 치기 — Step 7. align-self로 하나만 따로 정렬하기

⏱ 훈련생 실습 11분

`index.html` 의 `</body>` 바로 위에 칩니다.

```html
  <h2>Step 7. align-self</h2>
  <div class="demo demo-self">
    <div class="box">1</div>
    <div class="box self-end">2 나만 아래</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-self {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  height: 120px;
}

.self-end {
  align-self: flex-end;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

높이 120px 점선 상자 안에서 `1` 과 `3` 은 **위에** 붙어 있고, `2 나만 아래` 만 **아래에** 붙어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `align-items: flex-start;` (부모) | 모든 아이템의 교차축 정렬 = 위 |
| `align-self: flex-end;` (자식 하나) | **이 아이템만** 부모 설정을 무시하고 아래로. 기본값 `auto` = 부모의 `align-items` 를 따름 |

> 💡 MY SHOP 카드의 카테고리 글자(`상의`)를 배지 모양으로 만들 때 이걸 써요. 세로 플렉스(`column`) 안에서는 아이템이 가로로 꽉 늘어나는데(`stretch`), 배지만 `align-self: flex-start` 로 **글자만큼(Hug)** 줄일 수 있거든요.

---

### ✍️ 따라 치기 — Step 8. order는 조심해서 쓰기

⏱ 훈련생 실습 11분

`index.html` 의 `</body>` 바로 위에 칩니다. 이번엔 Tab 키로 이동해 보려고 상자를 **링크(`<a>`)** 로 만들었어요.

```html
  <h2>Step 8. order</h2>
  <div class="demo demo-order">
    <a class="box" href="#">1 첫째</a>
    <a class="box" href="#">2 둘째</a>
    <a class="box order-first" href="#">3 셋째</a>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-order {
  display: flex;
  gap: 8px;
}

.order-first {
  order: -1;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면에는 `3 셋째 · 1 첫째 · 2 둘째` 순서로 보여요. 아이템의 `order` 기본값은 `0` 인데, `3` 만 `-1` 이라 맨 앞으로 갔어요.

이제 페이지를 한 번 클릭하고 **Tab 키**를 여러 번 눌러 보세요. 파란 상자에 포커스 테두리가 옮겨 다니는데, **`1 첫째` → `2 둘째` → `3 셋째`** 순서예요. 화면에서는 맨 왼쪽에 있는 `3` 이 **마지막**에 선택되죠.

### 💡 왜 조심해야 할까?

⏱ 강사 설명 2분

`order` 는 **보이는 순서만** 바꾸고, HTML 순서(= Tab 이동 순서, 화면 낭독기가 읽는 순서)는 그대로예요. 그래서 키보드나 화면 낭독기로 쓰는 사람은 화면과 **다른 순서**를 겪게 돼요(MDN 접근성 안내). 순서를 바꾸고 싶으면 먼저 **HTML 순서 자체를 바꾸세요.** `order` 는 "보이는 순서만 바꿔도 아무 문제 없는" 장식적인 경우에만 씁니다. `row-reverse`·`column-reverse` 도 같은 주의가 필요해요.

---

## 3. Figma Hug · Fill · Fixed ↔ CSS 대응표

> ⏱ [첫날 4교시] 강사 설명 총 8분 · 훈련생 실습 총 2분 (합계 10분)

⏱ 바로 아래 본문 — 강사 설명 8분

> 🎨 Figma를 써 본 적이 있다면 Auto Layout과 똑같아요. 아직이라도 괜찮아요 — 43~44일차 F01에서 이 표를 거꾸로(Figma → CSS) 다시 봐요.

Figma에서는 Auto Layout 프레임 **안의 레이어**를 고르면 오른쪽 패널에서 가로·세로 크기를 **Hug contents / Fill container / Fixed width(height)** 중에 골라요. 이게 오늘 배운 아이템 속성과 짝이에요.

**주축 방향**(Horizontal 프레임이면 가로, Vertical이면 세로)

| Figma (레이어의 크기 설정) | CSS (아이템에 씀) | 메모 |
|---|---|---|
| **Hug contents** | 아무것도 안 씀 (기본 `flex: 0 1 auto`) | 내용 크기만큼 |
| **Fill container** | `flex: 1;` | 남는 공간 채우기. 여럿이면 똑같이 나눔 |
| **Fixed** width 220 | `flex: 0 0 220px;` (또는 `width: 220px; flex-shrink: 0;`) | `width` 만 쓰면 공간이 모자랄 때 **줄어들어요**(Step 4) |
| Min width 280 / Max width 400 | `min-width: 280px;` / `max-width: 400px;` | Fill과 함께 자주 씀 |

**교차축 방향**(Horizontal 프레임이면 세로, Vertical이면 가로)

| Figma | CSS | 메모 |
|---|---|---|
| **Fill container** | `align-self: stretch;` | 부모 `align-items` 가 기본(stretch)이면 아무것도 안 써도 됨 |
| **Hug contents** | `align-self: flex-start;` (또는 `center`, `flex-end`) | stretch 만 아니면 내용만큼 |
| **Fixed** height 40 | `height: 40px;` | |

> 💡 Figma의 **Wrap** 설정은 부모의 `flex-wrap: wrap;` 과 짝이에요.
> 아주 세세한 동작(테두리가 있는 Fill 레이어끼리 나누기 등)은 Figma 화면 버전에 따라 다를 수 있어요. 큰 틀은 이 표대로 옮기면 됩니다.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

Figma에서 Horizontal 프레임 안에 레이어 3개가 있어요. CSS로 옮겨 적어 보세요.
> 아이콘: **Fixed** 40×40 / 글자 묶음: **Fill container** / 버튼: **Hug contents**

<details>
<summary>정답 보기</summary>

```css
.icon   { flex: 0 0 40px; height: 40px; }  /* 주축 Fixed 40 + 교차축 Fixed 40 */
.text   { flex: 1; }                         /* 주축 Fill */
/* 버튼은 Hug → 아무것도 안 써도 돼요 */
```
아이콘은 `width: 40px; height: 40px; flex-shrink: 0;` 이라고 써도 같아요. 둘 다 정답!
</details>

---

## 4. MY SHOP 레이아웃 실습

> ⏱ [첫날 4교시~둘째 날 3교시] 강사 설명 총 10분 · 훈련생 실습 총 104분 (합계 114분)

### ✍️ 따라 치기 — Step 9. MY SHOP 헤더 — 검색창 늘리기

⏱ 훈련생 실습 34분

목표: 로고(Fixed) · 검색창(**Fill, 최대 400px**) · 장바구니 링크(Fixed).

`shop.html` 에 뼈대와 헤더를 칩니다. W10 `shop.html` 과 비슷하지만 **`<title>` 이 다르고, 헤더 안에 장바구니 링크가 하나 늘었어요.**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W11 MY SHOP</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap">
  <link rel="stylesheet" href="shop.css">
</head>
```

이어서 `</head>` **바로 아래**에 칩니다.

```html
<body>
</body>
</html>
```

`<body>` 와 `</body>` 사이에 칩니다.

```html
  <header class="header">
    <h1>MY SHOP</h1>
    <input class="search" type="text" placeholder="상품 이름 검색" aria-label="상품 이름 검색">
    <a class="cart-link" href="#">장바구니</a>
  </header>
```

`shop.css` 에 기본 스타일을 칩니다. W10 `shop.css` 맨 위의 기본 스타일과 **똑같아요**(복사해 와도 돼요).

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
body {
  margin: 0;
  font-family: 'Noto Sans KR', sans-serif;
  background-color: #f3f4f6;
  color: #111827;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
button,
input {
  font-family: inherit;
}
```

`shop.css` 맨 아래에 이어서 헤더를 칩니다. 여기까지는 W10과 거의 같고, `gap: 16px` 만 새로 넣었어요.

```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;
  background-color: #fff;
}
```

`shop.css` 맨 아래에 이어서 칩니다. **오늘 배운 아이템 속성**이 들어가요.

```css
.header h1 {
  flex-shrink: 0;
  margin: 0;
  font-size: 1.5rem;
}

.cart-link {
  flex-shrink: 0;
  color: #2563eb;
}
```

`shop.css` 맨 아래에 이어서 검색창을 칩니다.

```css
.search {
  flex: 1;
  min-width: 0;
  max-width: 400px;
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`shop.html` 을 Live Server로 열어요. 흰 헤더 띠의 **왼쪽에 `MY SHOP`, 오른쪽 끝에 파란 `장바구니` 링크**, 그 사이에 검색창이 있어요. 넓은 화면에서는 검색창이 **400px까지** 늘어나고, 남는 공간은 양옆 틈으로 나뉘어요. 창을 줄이면 검색창이 **먼저 줄어들고**, 로고와 링크 글자는 그대로예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 | Figma로 치면 |
|---|---|---|
| `.search { flex: 1; }` | 남는 가로 공간을 검색창이 채움 | Fill container |
| `max-width: 400px;` | 하지만 400px 넘게는 안 늘어남 | Max width 400 |
| `min-width: 0;` | 입력창의 기본 최소 너비보다 더 좁아질 수 있게 허락 | (Min width 없음) |
| `flex-shrink: 0;` (로고·링크) | 공간이 모자라도 글자가 줄거나 두 줄로 꺾이지 않게 | Fixed(Hug 크기 유지) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

`.search` 의 `min-width: 0;` 줄을 지우고 저장한 다음, 브라우저 창을 **최대한 좁게** 줄여 보세요. (창이 충분히 안 줄어들면 F12 → DevTools 위쪽의 **Toggle device toolbar** 버튼을 누르고, 위쪽 너비 칸에 `360` 을 넣어 보세요.)
- 검색창이 어느 너비(약 250px) 아래로는 **더 줄어들지 않고**, 장바구니 링크가 화면 밖으로 밀려나 **가로 스크롤**이 생겨요.
- 오류 메시지는 없어요. 화면 아래쪽에 가로 스크롤 막대가 생기거나, 페이지가 옆으로 밀리는 게 증상이에요.
- 원인: 입력창은 원래 기본 너비가 있어서, 플렉스 아이템의 기본 최소 너비(`min-width: auto` = 내용 크기)가 그 너비가 돼요. Step 4 💡에서 말한 "줄어드는 데도 한계"예요.

확인했으면 `min-width: 0;` 을 다시 쳐 두세요. (Device toolbar는 같은 버튼을 다시 눌러 끕니다.)

---

### ✍️ 따라 치기 — Step 10. MY SHOP 상품 목록 — 줄바꿈 카드

⏱ 훈련생 실습 60분

`shop.html` 의 `</header>` **바로 아래**에 필터 버튼을 칩니다.

```html
  <main>
    <nav class="filters">
      <button class="filter-btn is-active" type="button">전체</button>
      <button class="filter-btn" type="button">상의</button>
      <button class="filter-btn" type="button">하의</button>
      <button class="filter-btn" type="button">신발</button>
      <button class="filter-btn" type="button">가방</button>
    </nav>
  </main>
```

방금 친 `</nav>` **바로 아래**(`</main>` 위)에 상품 개수를 칩니다.

```html
    <p class="result-count">8개 상품</p>
```

`<p class="result-count">8개 상품</p>` **바로 아래**(`</main>` 위)에 목록과 첫 카드를 칩니다.

```html
    <ul class="product-list">
      <li class="product-card">
        <img class="product-image" src="images/shirt.jpg" alt="린넨 셔츠">
        <div class="product-info">
          <span class="product-category">상의</span>
          <h2 class="product-name">린넨 셔츠</h2>
        </div>
      </li>
    </ul>
```

`<h2 class="product-name">린넨 셔츠</h2>` **바로 아래**에 가격 줄을 칩니다. (W10과 같은 구조예요. 이 `.product-meta` 줄은 flex 연습용이라 W12에서 빼요.)

```html
          <div class="product-meta">
            <p class="product-price">39,000원</p>
            <button class="like-btn" type="button" aria-label="좋아요">♡</button>
          </div>
```

나머지 **7개 카드**는 첫 `<li class="product-card">` … `</li>` 를 복사해 붙인 다음, 아래 표대로 **값만** 바꿔요. (구조는 이미 직접 쳐 봤으니, 반복 부분은 복사해도 괜찮아요. 바꿀 곳은 `src`, `alt`, 카테고리, 이름, 가격 다섯 군데예요.)

| `src` | `alt` · 이름 | 카테고리 | 가격 |
|---|---|---|---|
| `images/knit.jpg` | 오버핏 니트 | 상의 | 49,000원 |
| `images/denim.jpg` | 와이드 데님 | 하의 | 59,000원 |
| `images/chino.jpg` | 코튼 치노 팬츠 | 하의 | 45,000원 |
| `images/sneakers.jpg` | 캔버스 스니커즈 | 신발 | 59,000원 |
| `images/loafer.jpg` | 레더 로퍼 | 신발 | 89,000원 |
| `images/crossbag.jpg` | 미니 크로스백 | 가방 | 35,000원 |
| `images/tote.jpg` | 캔버스 토트백 | 가방 | 29,000원 |

이제 `shop.css` 맨 아래에 이어서 필터와 상품 개수를 칩니다. W10과 거의 같고, **`flex-wrap: wrap;` 한 줄**이 늘었어요.

```css
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 16px 24px 0;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.result-count {
  margin: 8px 24px 0;
  font-size: 0.875rem;
  color: #6b7280;
}
```

`shop.css` 맨 아래에 이어서 버튼 모양을 칩니다(W10과 같아요).

```css
.filter-btn {
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background-color: #fff;
  font-size: 0.875rem;
  cursor: pointer;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.filter-btn.is-active {
  border-color: #2563eb;
  background-color: #2563eb;
  color: #fff;
}
```

`shop.css` 맨 아래에 이어서 **목록과 카드** — 오늘의 핵심이에요.

```css
.product-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 0;
  padding: 16px 24px 24px;
  list-style: none;
}
```

`shop.css` 맨 아래에 이어서 칩니다. 카드는 **Fixed 220** 이에요.

```css
.product-card {
  flex: 0 0 220px;
  overflow: hidden;
  border-radius: 16px;
  background-color: #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 8%);
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-image {
  display: block;
  width: 100%;
  height: 160px;
  object-fit: cover;
}
```

`shop.css` 맨 아래에 이어서 카드 안쪽을 칩니다. 카테고리를 **배지 모양**으로 바꾸려고 `align-self` 를 썼어요(Step 7).

```css
.product-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-category {
  align-self: flex-start;
  padding: 4px 8px;
  border-radius: 9999px;
  background-color: #eff6ff;
  font-size: 0.75rem;
  color: #2563eb;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-name {
  margin: 0;
  font-size: 1rem;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-price {
  margin: 0;
  font-weight: 700;
}
```

`shop.css` 맨 아래에 이어서 하트 버튼을 칩니다. 먼저 W10과 똑같은 규칙이에요.

```css
.like-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background-color: #fff;
  font-size: 1.125rem;
  color: #ef4444;
  cursor: pointer;
}
```

방금 친 `.like-btn {` 규칙 안, `width: 36px;` **바로 위**에 한 줄을 추가해요. 동그라미가 찌그러지지 않게(Fixed 36) 줄어들기를 막는 거예요.

```css
.like-btn {
  flex-shrink: 0; /* ← 새로 추가 */
  width: 36px;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 필터 버튼 아래 회색 작은 글씨 `8개 상품`, 그 아래에 **220px 카드 8개**가 16px 간격으로 놓여요.
- 노트북 화면(창 너비 약 1280px)에서는 **첫 줄 5개, 둘째 줄 3개**예요. 창을 줄이면 한 줄의 카드 수가 4개, 3개 … 로 줄고 **카드 너비는 220px 그대로**예요(W10에서는 줄어들었죠!).
- 카드마다 카테고리가 연한 파란 바탕의 **작은 배지**(`상의`)로 보이고, 맨 아래 줄에 가격과 하트가 양 끝에 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `.product-list { flex-wrap: wrap; }` | 자리가 모자라면 카드를 다음 줄로 (Figma Wrap) |
| `.product-card { flex: 0 0 220px; }` | 늘지도(0) 줄지도(0) 않고 220px (Figma Fixed 220) |
| `.product-category { align-self: flex-start; }` | 세로 플렉스 안에서 이 아이템만 꽉 늘어나지 않고 글자만큼 (교차축 Hug) |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`.product-card` 의 `flex: 0 0 220px;` 을 `flex: 1 1 220px;` 로 바꿔 보세요(220px에서 **시작해서 늘어나기 허용** = Fill).
→ 카드들이 늘어나서 줄의 **오른쪽 빈 곳이 사라져요.** 그런데 첫 줄 5개는 약 234px, 둘째 줄 3개는 약 400px로 **줄마다 카드 너비가 달라져요.** 줄마다 남는 공간을 따로 나누기 때문이에요.
"모든 칸을 같은 너비로 맞춘 바둑판"은 Flexbox보다 **Grid** 가 잘해요(W13에서 배워요). 확인했으면 `flex: 0 0 220px;` 로 돌려 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

카드 목록처럼 **같은 모양이 반복되고 개수가 바뀌는** 화면은 `flex-wrap` 으로 화면 너비에 따라 알아서 줄이 바뀌게 만들어 두면 편해요. 상품이 8개에서 20개로 늘어나도 CSS는 그대로예요. 나중에 JavaScript(Day 08)와 React(Day 16)에서 카드를 코드로 여러 개 만들 때도 이 `product-list` · `product-card` 이름을 그대로 써요.

---

## 실습 과제

> ⏱ [둘째 날 3~4교시] 훈련생 실습 79분

### 기본 과제 — MY SHOP 상품 상세 화면

⏱ 훈련생 실습 50분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `index.html` 을 Live Server로 엽니다. HTML과 겉모양 스타일은 되어 있어요. `style.css` 의 **TODO** 를 순서대로 채우세요.
- TODO 1·2·3·5·6·7: 이미 있는 규칙 안의 `/* TODO n 여기에 */` 표시 **바로 아래 줄**에 속성을 추가해요. (`}` 바깥에 치면 안 돼요!)
- TODO 4·8: TODO 주석 **아래 빈 줄**에 규칙을 처음부터(`.option-list {` … `}`) 새로 만들어요.

할 일 요약:
1. `.detail` — 상품 그림과 정보 묶음을 가로로, 사이 24px, **자리가 모자라면 다음 줄로**
2. `.detail-image` — 그림은 **Fixed 320** (늘지도 줄지도 않게)
3. `.detail-info` — 정보 묶음은 **Fill**, 단 시작 크기 280px (그보다 좁아지면 그림 아래로 내려가게) + 세로로 쌓고 사이 16px
4. `.option-list` — 사이즈 버튼들을 가로로, 사이 8px, 넘치면 다음 줄로
5. `.detail-actions` — 수량 상자 · 장바구니 버튼 · 하트를 가로로, 사이 8px
6. `.btn-cart` — 장바구니 버튼만 **Fill** (남는 공간 채우기)
7. `.recommend-list` — 추천 상품 카드들을 가로로, 사이 16px, 넘치면 다음 줄로
8. `.recommend-list .product-card` — 카드는 200px에서 시작해 **늘어나기 허용**

### 도전 과제 — 포트폴리오 블로그 레이아웃

⏱ 훈련생 실습 14분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 을 Live Server로 열고 `challenge.css` 에 직접 설계해 보세요. (HTML은 완성되어 있고, CSS는 힌트만 있어요!)
- 왼쪽 **사이드바는 Fixed 240px**, 오른쪽 **본문은 Fill** 이에요.
- 화면이 좁아지면(본문이 320px보다 좁아지면) 사이드바 아래로 본문이 내려가게 해 보세요. 힌트: 부모에 `flex-wrap`, 본문의 `flex` 세 번째 값(시작 크기).
- 글 목록의 한 줄은 **썸네일 Fixed 120px + 글 묶음 Fill** 이에요.
- 태그 목록은 넘치면 다음 줄로.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 레이아웃 사양서 쓰고 AI 결과 검수하기

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 구현 보조 | **완료 기준이 있는 사양서** 쓰기 |

1. **맥락 주기**: 구석구석(또는 MY SHOP) 목록 줄 하나를 골라 사양을 적어요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
사양: [줄 설명]
완료 기준: ① 375px에서 1열 ② 넓으면 한 줄에 3개 ③ 카드 높이 같음 ④ 간격 16px
위 기준을 모두 만족하는 HTML+CSS를 줘. 기준마다 어느 줄이 담당하는지 주석으로 표시해.
```

3. **검증**: 완료 기준 4개를 **브라우저 폭을 바꿔 가며 하나씩** 확인해 표로 통과/실패를 적어요. 실패는 내가 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| `flex-wrap: wrap` 을 썼는데 줄바꿈이 안 됨 | ① 자식에 씀 ② 아이템에 `flex: 1` 처럼 시작 크기 0 + 줄어들기가 있어서 한 줄에 다 들어감 | 부모에 쓰기. 아이템 시작 크기(`flex-basis` 또는 `width`)가 있어야 "안 들어간다"가 생겨요 |
| `width: 220px` 줬는데 카드가 더 좁아짐 | 기본값 `flex-shrink: 1` (공간이 모자라면 줄어듦) | `flex: 0 0 220px;` 또는 `flex-shrink: 0;` |
| `flex-shrink` 가 있는데 안 줄어들고 화면 밖으로 삐져나감 (**가로 스크롤**) | 아이템의 기본 최소 너비 = 내용 크기 (입력창 기본 너비, 긴 낱말, 그림) | 그 아이템에 `min-width: 0;` |
| `flex-grow: 1` 끼리인데 너비가 서로 다름 | `flex-basis` 가 `auto`(내용 크기)라서 남는 공간만 똑같이 나눔 | 똑같이 나누려면 `flex: 1;` (= `1 1 0%`) |
| `flex: 1 1 220px` 카드가 줄마다 너비가 다름 | 줄마다 남는 공간을 따로 나눔 | 고정 너비 `flex: 0 0 220px`, 바둑판은 Grid(W13) |
| `width` 를 바꿔도 아이템 크기가 그대로 | 같은 아이템에 `flex-basis`(또는 `flex: … 120px`)가 있으면 그게 먼저 | `flex-basis` 값을 바꾸기 |
| Styles에서 속성 옆에 ⓘ 아이콘 | 문법은 맞지만 이 요소에서는 효과가 없는 속성 (예: 자식에 쓴 `flex-wrap`) | 아이콘에 마우스를 올려 설명 읽기 → 부모/자식 위치 확인 |
| Tab 순서가 화면 순서와 다름 | `order` 나 `*-reverse` 로 보이는 순서만 바꿈 | HTML 순서를 바꾸기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `flex-wrap: wrap` 은 부모에, `flex-grow`·`flex-shrink`·`flex-basis` 는 아이템에 쓴다
- [ ] `flex-grow` 와 `flex-shrink` 의 기본값(0, 1)과 그 뜻을 말할 수 있다
- [ ] `flex: 1` 과 `flex-grow: 1` 의 차이를 설명할 수 있다
- [ ] Figma Hug · Fill · Fixed 를 CSS로 옮길 수 있다 (`기본` · `flex: 1` · `flex: 0 0 Npx`)
- [ ] 아이템이 안 줄어들어 가로 스크롤이 생기면 `min-width: 0` 을 떠올린다
- [ ] `order` 가 Tab 순서를 바꾸지 않는다는 것을 안다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

MY SHOP 카드의 하트 버튼이 지금은 가격 옆에 있죠? 쇼핑몰에서는 보통 **상품 사진의 오른쪽 위 모서리**에 떠 있어요. 이렇게 흐름에서 빼서 원하는 자리에 **겹쳐 놓기**는 Flexbox로는 못 해요.
다음 시간(W12)에는 **position**(`relative`·`absolute`·`fixed`·`sticky`)과 `z-index` 로 카드 위 좋아요 버튼과, 스크롤해도 따라오는 **스티키 헤더**를 만들어 봅니다. (Figma의 **Ignore auto layout** 과 짝이에요.)
