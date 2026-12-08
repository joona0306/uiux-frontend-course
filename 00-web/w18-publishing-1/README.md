# W18. 퍼블리싱 실습 ① 시안 읽기·토큰·마크업

> 📅 과정 35~36일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 103분 · 훈련생 실습 총 297분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 오늘부터 3일 동안 **반응형 페이지 하나를 처음부터 끝까지** 만들어요. 웹 퍼블리셔가 실제로 일하는 순서 그대로예요.
> 첫날은 집을 짓기 전 **도면 읽기(시안 분석) → 자재 목록(토큰) → 뼈대 세우기(마크업)** 까지 합니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 3일 지도

> ⏱ [첫날 1교시] 강사 설명 4분

| 날 | 하는 일 | 끝나면 이런 모습 |
|---|---|---|
| **W18 (오늘)** | 시안 읽기, 폴더·토큰, HTML 전체, 기본 스타일 | 글과 그림이 위에서 아래로 쭉 나오는 "뼈대" 페이지 |
| W19 | 구역별 배치, 모바일 → 태블릿 → 데스크톱 반응형 | 시안처럼 보이는 페이지 (모바일·태블릿·데스크톱) |
| W20 | 움직임, 접근성, 품질 점검, 완성 폴더 정리 | 검사를 통과한 완성 폴더 |
| (87~88일차) JS 마무리 실습 | 이 페이지에 메뉴·슬라이드·모달 동작 붙이기 | 실제로 눌리는 페이지 |

## 오늘 할 일 → 완료 기준 → 막히면 볼 곳

> ⏱ [첫날 1교시] 강사 설명 5분

| 오늘 할 일 | 완료 기준 | 막히면 볼 곳 |
|---|---|---|
| ① MY SHOP 시안 분석표 읽기 | 구역 7개와 토큰 표를 보고 "어디에 무엇이 오는지" 말할 수 있다 | 이 README "1. 시안 읽기" |
| ② MY SHOP 따라 치기 (Step 1~10) | `my-shop-season/index.html` 이 Live Server로 열리고, "추천 상품 보기"는 파란 알약, "쿠폰 받기"는 흰 알약에 파란 테두리 | `examples/` 완성본, W04(시맨틱)·W17(CSS 변수) |
| ③ 내 페이지 분석표·토큰·마크업 (기본 과제) | `spec.md` TODO 1 완료, `index.html` 에 구역 7개 마크업 | `solutions/` 예시 답안(READING ROOM 북카페) |

> 🧑‍🏫 **강사 체크포인트** — 첫날 끝: 모두 Step 5(슬라이드)까지 왔는지 / 둘째 날 중간: 내 페이지 주제와 `spec.md` 구역 표 확인 / 둘째 날 끝: 내 페이지 마크업에 꼭 넣을 클래스 이름(아래 "클래스 이름표")이 들어갔는지

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 시안을 보고 구역·토큰·화면 크기별 배치를 표로 정리할 수 있다.
- [ ] 디자인 토큰을 CSS 변수로 만들고 `var()` 로 꺼내 쓸 수 있다.
- [ ] 시맨틱 태그와 정해진 클래스 이름으로 페이지 전체 마크업을 할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 퍼블리싱 / 퍼블리셔 | 디자이너의 시안을 HTML·CSS로 **화면에 옮기는 일** / 그 일을 하는 사람 |
| 시안 | 디자이너가 만든 완성 그림(Figma 화면). 오늘은 표와 글자 그림으로 대신해요 |
| 스펙 (spec) | 시안의 **숫자 정보**. 색 코드, 간격, 글자 크기, 모서리 둥글기 등 |
| 와이어프레임 (wireframe) | 상자와 글자로만 그린 **배치도**. 색·그림 없이 "어디에 무엇이" 만 보여 줌 |
| 구역 (section) | 페이지를 위아래로 나눈 덩어리. 헤더, 첫 화면, 상품 목록… |
| 디자인 토큰 | 시안에서 반복해 쓰는 값(색·간격·글자)에 붙인 **이름**. Figma 변수(Variables)와 같아요 |
| CSS 변수 | `--color-primary: #2563eb;` 처럼 `--` 로 시작하는 이름에 값을 담아 두는 것. `var(--color-primary)` 로 꺼내 씀 (W17) |
| `:root` (루트) | 문서 전체. 여기에 만든 변수는 어디서나 쓸 수 있어요 |
| 마크업 | HTML 태그로 내용의 **구조**를 짜는 일 |
| 히어로 (hero) | 페이지 맨 위 첫 화면의 큰 제목·그림 구역 |
| 상태 클래스 | `is-open` 처럼 "지금 열림" 같은 **상태**를 나타내는 클래스. JS가 붙였다 뗐다 해요 |
| `aria-` 속성 (아리아) | 화면 읽기 프로그램(스크린 리더)에게 추가 정보를 알려 주는 속성 |
| `<dialog>` (다이얼로그) | 모달 창을 만드는 HTML 요소. 처음엔 화면에 안 보여요 |
| `<details>` / `<summary>` | 누르면 펼쳐지고 접히는 HTML 요소. `<summary>` 가 늘 보이는 제목 줄 |
| 장식 그림 | 내용 없이 분위기만 주는 그림. `alt=""` (빈 값)로 둬서 스크린 리더가 건너뛰게 해요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

0. 강의 자료 폴더에서 `00-web/w18-publishing-1/` 을 열어 두세요. `examples/`(완성본), `exercises/`(내 페이지 과제), `solutions/`(예시 답안)이 있어요.
1. 바탕화면(또는 수업 폴더)에 `my-shop-season` 폴더를 만들고, 그 안에 `css` 폴더와 `images` 폴더를 만듭니다.
2. 강의 자료 `docs/shared/images/` 에서 아래 8장을 `my-shop-season/images/` 에 복사합니다.
   `market.jpg` `river.jpg` `gallery.jpg` `nightview.jpg` `shirt.jpg` `knit.jpg` `denim.jpg` `loafer.jpg`
3. VS Code 메뉴 **File → Open Folder…** 로 `my-shop-season` 폴더를 엽니다.
4. 새 파일 세 개를 만듭니다: `index.html`, `css/tokens.css`, `css/style.css`

```
my-shop-season/
├─ index.html
├─ css/
│  ├─ tokens.css   ← 디자인 토큰 (변수만)
│  └─ style.css    ← 화면 스타일
└─ images/         ← 그림 8장
```

> 💡 퍼블리셔는 파일을 **역할별 폴더**로 나눠요. 페이지가 커져도 "색은 tokens.css, 모양은 style.css" 처럼 찾을 곳이 정해져 있어서 편해요. 폴더·파일 이름은 **영문 소문자와 하이픈**만 씁니다.
>
> 💡 W17에서는 CSS를 4개 파일로 나눴죠? 이 페이지는 작아서 `tokens.css` + `style.css` 2개로 묶었어요. W17의 순서(tokens → base → components → utilities)는 `style.css` 안의 `[base]` `[components]` `[utilities]` 구역 주석으로 그대로 지켜요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 시안 읽기 — 코드 치기 전에 먼저

> ⏱ [첫날 1~2교시] 강사 설명 총 33분 · 훈련생 실습 총 11분 (합계 44분)

### 개념 이해

⏱ 강사 설명 4분

Figma 시안을 받으면 퍼블리셔는 바로 코드를 치지 않아요. 먼저 **세 가지 표**를 만듭니다.

| 무엇을 | 왜 |
|---|---|
| ① 구역 목록 | 위에서 아래로 몇 덩어리인지 알아야 HTML 뼈대를 짤 수 있어요 |
| ② 토큰 표 | 같은 파란색이 10군데 나오면, 이름 하나로 묶어 두고 한 번에 바꾸려고요 |
| ③ 화면 크기별 배치 | 모바일에서 세로였던 것이 데스크톱에서 가로가 되는 곳을 미리 찾아요 |

오늘 따라 만들 시안은 강의용으로 만든 **MY SHOP 2026 가을 기획전** 페이지예요. (나중에 JavaScript 단원에서도 같은 쇼핑몰 MY SHOP을 만들어요.)

### 시안 ① 구역 목록

⏱ 강사 설명 6분

| 순서 | 구역 | 내용 | 나중에 JS로 움직일 곳 |
|---|---|---|---|
| 1 | 헤더 | 로고 "MY SHOP", 메뉴 4개(이번 주 테마·추천 상품·혜택·자주 묻는 질문), 모바일에서는 "메뉴" 버튼 | ✅ 메뉴 버튼 → 메뉴 열고 닫기 |
| 2 | 첫 화면(히어로) | 작은 제목 "2026 가을 기획전", 큰 제목 "가볍게 겹쳐 입는 가을", 설명 1줄, 버튼 2개, 그림 | ✅ "쿠폰 받기" → 모달 열기 |
| 3 | 이번 주 테마 | 슬라이드 3장(그림 + 제목 + 설명), 이전·다음 버튼, "1 / 3" | ✅ 이전·다음으로 넘기기 |
| 4 | 추천 상품 | 상품 카드 4개 (린넨 셔츠·오버핏 니트·와이드 데님·레더 로퍼) | (도전) JSON에서 불러오기 |
| 5 | 기획전 혜택 | 무료 배송 / 10% 쿠폰 / 30일 교환 | |
| 6 | 자주 묻는 질문 | 질문 3개, 누르면 답이 펼쳐짐 | ✅ 하나만 열리게 |
| 7 | 푸터 | 안내 문장, 저작권 표시 | |
| (숨김) | 쿠폰 모달 | 제목, 설명, 쿠폰 번호 `FALL-LAYER-10`, 닫기 버튼 | ✅ 열고 닫기 |

### 시안 ② 토큰 표

⏱ 강사 설명 11분

이름은 Figma 변수 이름(`color/primary`)을 CSS 변수 이름(`--color-primary`)으로 옮긴 거예요. W17과 같은 이름 규칙이에요. 나중에 Figma→코드 단원(137~138일차)에서도 같은 이름을 써요.

| 종류 | 토큰 | 값 | 쓰는 곳 |
|---|---|---|---|
| 색 | `--color-primary` | `#2563eb` | 주요 버튼, 혜택 제목, 쿠폰 번호 |
| | `--color-primary-hover` | `#1d4ed8` | 주요 버튼에 마우스를 올렸을 때 (W20) |
| | `--color-primary-subtle` | `#eff6ff` | 쿠폰 번호 배경 |
| | `--color-on-primary` | `#fff` | 주요 버튼 글자 |
| | `--color-accent` | `#c2410c` | 히어로 작은 제목 (가을 주황) |
| | `--color-text` / `--color-text-muted` | `#111827` / `#6b7280` | 본문 / 설명 글자 |
| | `--color-surface` / `--color-background` / `--color-border` | `#fff` / `#f3f4f6` / `#e5e7eb` | 카드·헤더 / 페이지 / 테두리 |
| 간격 | `--spacing-xs` ~ `--spacing-2xl` | 4 / 8 / 16 / 24 / 48 / 64px | 안쪽·바깥 여백, 간격 |
| 모서리 | `--radius-md` / `-lg` / `-full` | 8 / 16 / 9999px | 질문 상자 / 카드 / 알약 버튼 |
| 글자 | `--text-display` | 1.75rem ~ 2.75rem (28~44px, 화면 폭 따라) | 히어로 큰 제목 |
| | `--text-heading` / `--text-title` | 1.5rem / 1.25rem (24px / 20px) | 구역 제목 / 카드·슬라이드 제목 |
| | `--text-lead` / `--text-body` / `--text-caption` | 1rem / 0.875rem / 0.75rem (16 / 14 / 12px) | 히어로 설명 / 본문 / 작은 글자 |
| 기타 | `--layout-max` | 1120px | 내용이 이보다 넓어지지 않게 |
| | `--header-height` | 64px | 헤더 높이 |
| | `--duration-fast` / `--duration-slow` | 150ms / 400ms | 움직임 시간 (W20) |

> 💡 글자 토큰은 W07·W17처럼 **rem** 으로 써요. `1rem` = 브라우저 기본 글자 크기(보통 16px)라서, 사용자가 브라우저 글자 크기를 키우면 페이지 글자도 함께 커져요. 시안의 px 값은 16으로 나눠서 옮겨요(20px → 1.25rem).

### 시안 ③ 화면 크기별 배치 (와이어프레임)

⏱ 강사 설명 5분 · 훈련생 실습 9분

```
모바일 (375px)              태블릿 (768px)                     데스크톱 (1280px)
┌──────────────┐           ┌──────────────────────────┐       ┌────────────────────────────────────────┐
│MY SHOP  [메뉴]│           │MY SHOP              [메뉴]│       │MY SHOP     테마 상품 혜택 질문          │
├──────────────┤           ├──────────────────────────┤       ├────────────────────────────────────────┤
│작은 제목      │           │작은 제목      ┌─────────┐ │       │작은 제목             ┌──────────────┐  │
│큰 제목       │           │큰 제목        │  그림   │ │       │큰 제목               │    그림      │  │
│설명          │           │설명           └─────────┘ │       │설명 [버튼][버튼]     └──────────────┘  │
│[버튼][버튼]  │           │[버튼][버튼]               │       ├────────────────────────────────────────┤
│┌────────────┐│           ├──────────────────────────┤       │┌──────────────────────┬───────────────┐│
││   그림     ││           │┌──────────────┬─────────┐│       ││      슬라이드 그림    │ 제목 · 설명   ││
│└────────────┘│           ││ 슬라이드 그림 │제목·설명││       │└──────────────────────┴───────────────┘│
├──────────────┤           │└──────────────┴─────────┘│       │       [← 이전]  1 / 3  [다음 →]        │
│┌────────────┐│           │  [← 이전] 1/3 [다음 →]   │       ├────────────────────────────────────────┤
││슬라이드 그림││           ├──────────────────────────┤       │[카드] [카드] [카드] [카드]              │
│├────────────┤│           │[카드]      [카드]         │       ├────────────────────────────────────────┤
││제목 · 설명  ││           │[카드]      [카드]         │       │[혜택]      [혜택]      [혜택]           │
│└────────────┘│           ├──────────────────────────┤       ├────────────────────────────────────────┤
│[←] 1/3 [→]  │           │[혜택] [혜택] [혜택]       │       │[질문 ▸]  (폭 720px까지)                 │
├──────────────┤           ├──────────────────────────┤       ├────────────────────────────────────────┤
│[카드] (1열)   │           │[질문 ▸] ...              │       │푸터                                     │
│[혜택] (1열)   │           ├──────────────────────────┤       └────────────────────────────────────────┘
│[질문 ▸] ...   │           │푸터                       │
│푸터          │           └──────────────────────────┘
└──────────────┘
```

| 바뀌는 지점 | 무엇이 바뀌나요 |
|---|---|
| 640px 이상 | 상품 카드 1열 → 2열 |
| 768px 이상 | 히어로·슬라이드가 좌우 2칸, 혜택 3열 |
| 1024px 이상 | "메뉴" 버튼이 사라지고 메뉴가 가로로 펼쳐짐, 상품 카드 4열 |

> 💡 W14에서 배운 **모바일 우선**(`@media (width >= 640px)`) 방식이에요. 기본 CSS는 모바일 모양, 화면이 넓어질 때만 덮어써요. 숫자 640/768/1024는 W14와 같아요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

코드를 치기 전에 답을 적어 보세요.
1. 이 페이지에서 `<h1>` 은 몇 개이고, 어느 글자일까요?
2. 768px 화면에서 "메뉴" 버튼은 보일까요?

<details>
<summary>정답 보기</summary>

1. 1개, 히어로의 "가볍게 겹쳐 입는 가을". 로고 "MY SHOP"은 링크(`<a>`)로 둬요. 한 페이지의 가장 큰 제목은 "이 페이지가 무엇인가"여야 해서요.
2. 보여요. 메뉴가 펼쳐지는 건 1024px부터예요(표 참고).
</details>

### 클래스 이름표 (꼭 이 이름으로)

⏱ 강사 설명 7분

나중에 JavaScript 단원(87~88일차 JS 마무리 실습)에서 이 페이지에 동작을 붙일 거예요. JS는 **클래스 이름으로 요소를 찾기** 때문에, 아래 **"JS가 찾는 이름"은 내 페이지에서도 그대로** 써 두세요. 그 밖의 모양용 클래스(`.hero-inner`, `.benefit-item` 등)는 내 이름으로 바꿔도 돼요. 다만 바꾸면 내일(W19) MY SHOP CSS를 가져다 쓸 때 이름도 같이 고쳐야 해요.

| JS가 찾는 이름 | 무엇 | 87~88일차에 JS가 할 일 |
|---|---|---|
| `.menu-btn` + `aria-expanded` `aria-controls` | 메뉴 버튼 | 누르면 열고 닫기 |
| `.site-nav` (`id="site-nav"`), `.nav-link` | 메뉴, 메뉴 링크 | `is-open` 붙였다 떼기 |
| `.coupon-btn` | 모달 여는 버튼 | 모달 열기 |
| `.slider` `.slider-track` `.slide` `.slider-prev` `.slider-next` `.slider-status` | 슬라이드 | 넘기기, "2 / 3" 바꾸기 |
| `.product-list` `.product-card` `.product-image` `.product-info` `.product-category` `.product-name` `.product-price` | 상품 카드 | (도전) JSON으로 다시 그리기. 나중에 JS 단원의 상품 앱도 같은 이름을 써요 |
| `.faq-item` (`<details>`) | 질문 하나 | 하나만 열리게 |
| `.modal` (`<dialog>`) `.modal-box` `.modal-close` | 모달 | 열고 닫기 |

---

## 2. 내 페이지 고르기 — 둘째 날 과제 준비

> ⏱ [첫날 2교시] 강사 설명 총 3분 · 훈련생 실습 총 3분 (합계 6분)

⏱ 바로 아래 본문 — 훈련생 실습 3분

둘째 날 실습 과제에서는 MY SHOP을 따라 친 방법 그대로 **내 페이지**를 만들어요. 주제는 둘 중 하나를 고르세요.

| 방법 | 예시 | 주의 |
|---|---|---|
| A. 가상의 브랜드 페이지를 직접 기획 | 동네 북카페, 요가 스튜디오, 전시 안내 | `spec.md` 의 ✅ 구역(헤더·히어로·슬라이드·카드·자유 구역·질문·푸터+모달)은 꼭 |
| B. 실제 사이트의 **한 구역**을 골라 따라 만들기 | 좋아하는 쇼핑몰 메인의 "기획전 배너 ~ 상품 목록" 부분 | 아래 저작권 규칙을 꼭 지켜요 |

### ⚠️ 실제 사이트를 따라 만들 때 규칙

⏱ 강사 설명 3분

- 클래스 이름은 그 사이트 구조에 맞게 **내 이름을 지어도 돼요.** 단, 위 "클래스 이름표"의 **JS가 찾는 이름**(`.menu-btn`, `.slider-track`, `.modal` …)은 그대로 써요.
- **배치와 구조만** 따라 해요. 로고·사진·일러스트·아이콘 파일은 내려받아 쓰지 않아요.
- 그림은 `docs/shared/images/` 의 그림이나 **내가 직접 만든 그림**만 써요.
- 브랜드 이름은 가상의 이름으로 바꾸고, 문장은 내 말로 새로 써요.
- 연습용이에요. 인터넷에 올리거나 포트폴리오에 "내 디자인"이라고 넣지 않아요.

---

## Step 1. 디자인 토큰 만들기

> ⏱ [첫날 2~3교시] 강사 설명 총 9분 · 훈련생 실습 총 32분 (합계 41분)

### 개념 이해

⏱ 강사 설명 2분

Figma에서 `color/primary` 변수를 만들어 두면, 그 변수를 쓴 레이어가 전부 함께 바뀌죠? CSS 변수도 똑같아요. **토큰 파일은 "자재 목록"** 이고, 화면 스타일(`style.css`)은 자재를 가져다 쓰기만 해요.

### ✍️ 따라 치기

⏱ 훈련생 실습 32분

`css/tokens.css` 에 아래를 칩니다. 먼저 **색** 부분이에요. (닫는 `}` 는 아직 치지 마세요.)

```css
/* ===== Step 1. 디자인 토큰 만들기 ===== */
:root {
  /* 색 — Figma: color/... */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-primary-subtle: #eff6ff;
  --color-on-primary: #fff;
  --color-accent: #c2410c;
```

이어서 **같은 `:root {` 안에** 나머지 색을 칩니다.

```css
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-surface: #fff;
  --color-background: #f3f4f6;
  --color-border: #e5e7eb;
```

이어서 간격과 모서리를 칩니다.

```css

  /* 간격 — Figma: space/... */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 48px;
  --spacing-2xl: 64px;
```

이어서 바로 아래에 칩니다.

```css

  /* 모서리 — Figma: radius/... */
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;
```

이어서 글자를 칩니다. 줄 높이는 이름 끝에 `--line-height` 를 붙여 **짝**을 지어요.

```css

  /* 글자 — Figma: Text styles (크기 / 줄 높이) */
  --font-sans: 'Noto Sans KR', 'Malgun Gothic', sans-serif;
  --text-display: clamp(1.75rem, 6vw, 2.75rem); /* 28px ~ 44px */
  --text-display--line-height: 1.25;
  --text-heading: 1.5rem; /* 24px */
  --text-heading--line-height: 2rem; /* 32px */
  --text-title: 1.25rem; /* 20px */
  --text-title--line-height: 1.75rem; /* 28px */
```

이어서 바로 아래에 칩니다.

```css
  --text-lead: 1rem; /* 16px */
  --text-lead--line-height: 1.625rem; /* 26px */
  --text-body: 0.875rem; /* 14px */
  --text-body--line-height: 1.25rem; /* 20px */
  --text-label: 0.875rem; /* 14px */
  --text-label--line-height: 1.25rem; /* 20px */
  --text-caption: 0.75rem; /* 12px */
  --text-caption--line-height: 1rem; /* 16px */
```

마지막으로 그림자·움직임·화면 폭과 닫는 `}` 를 칩니다.

```css

  /* 그림자·움직임·화면 폭 */
  --shadow-card: 0 1px 4px rgb(0 0 0 / 8%);
  --shadow-card-hover: 0 8px 24px rgb(0 0 0 / 12%);
  --duration-fast: 150ms;
  --duration-slow: 400ms;
  --layout-max: 1120px;
  --header-height: 64px;
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `#fff` | `#ffffff` 를 줄여 쓴 것. 두 글자씩 같으면 한 글자로 줄일 수 있어요 |
| `clamp(1.75rem, 6vw, 2.75rem)` | "화면 폭의 6%로 하되, 1.75rem(28px)보다 작게·2.75rem(44px)보다 크게는 말 것" (W15) |
| `1.25rem` | 기본 글자 크기(16px)의 1.25배 = 20px (W07) |
| `--text-title--line-height` | `--text-title` 의 짝인 줄 높이. 하이픈 **두 개**는 나중에 Tailwind(137~138일차)로 옮길 때의 이름 규칙이에요 |
| `rgb(0 0 0 / 8%)` | 검정에 불투명도 8% — 아주 옅은 그림자 |
| `150ms` | 0.15초 (ms = 1000분의 1초) |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

값을 `style.css` 에 바로 `#2563eb` 로 쓰면, 브랜드 색이 바뀔 때 파일 곳곳을 찾아 고쳐야 해요. 토큰으로 두면 **`tokens.css` 한 줄만** 고치면 끝이에요. W20 예시 답안(북카페)은 `style.css` 는 거의 그대로 두고 토큰 값만 바꿔서 전혀 다른 느낌을 냈어요.

---

## Step 2. 문서 뼈대와 CSS 연결

> ⏱ [첫날 3교시] 강사 설명 총 4분 · 훈련생 실습 총 12분 (합계 16분)

⏱ 바로 아래 본문 — 훈련생 실습 12분

`index.html` 에 칩니다. (VS Code에서 `!` + Tab으로 뼈대를 만든 뒤 고쳐도 돼요. `lang="en"` 은 `"ko"` 로.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <!-- ===== Step 2. 문서 뼈대와 CSS 연결 ===== -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MY SHOP 가을 기획전 — 가볍게 겹쳐 입는 가을</title>
```

이어서 `<head>` 안, `<title>` 아래에 칩니다.

```html
  <meta name="description" content="MY SHOP 2026 가을 기획전. 셔츠·니트·데님 추천 상품과 쿠폰 혜택을 확인하세요.">
  <!-- 토큰(변수)을 먼저, 그 변수를 쓰는 스타일을 나중에 연결해요 -->
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
</body>
</html>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `name="viewport"` | 휴대폰이 화면을 멋대로 축소하지 않고 **기기 폭 그대로** 보여 주게 해요. 반응형의 출발점 (W14) |
| `name="description"` | 검색 결과에 보이는 한 줄 설명 |
| `href="css/tokens.css"` | `index.html` 기준으로 `css` 폴더 안의 파일 (상대 경로) |

> 💡 "토큰 먼저"는 **읽는 사람을 위한 순서**예요. CSS 변수는 파일 순서와 상관없이 찾아지지만, 자재 목록이 위에 있어야 코드를 읽기 쉬워요.

---

## Step 3. 헤더와 메뉴

> ⏱ [첫날 3교시] 강사 설명 총 6분 · 훈련생 실습 총 12분 (합계 18분)

⏱ 바로 아래 본문 — 훈련생 실습 12분

`<body>` 바로 안에 칩니다.

```html
  <!-- ===== Step 3. 헤더와 메뉴 ===== -->
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="index.html">MY SHOP</a>
      <!-- 모바일에서만 보이는 메뉴 버튼. 누르는 동작은 JS 마무리 실습(87~88일차)에서 붙여요 -->
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">메뉴</button>
```

이어서 `<button>` 줄 아래에 칩니다.

```html
      <nav class="site-nav" id="site-nav" aria-label="주요 메뉴">
        <ul class="nav-list">
          <li><a class="nav-link" href="#theme">이번 주 테마</a></li>
          <li><a class="nav-link" href="#products">추천 상품</a></li>
          <li><a class="nav-link" href="#benefits">혜택</a></li>
          <li><a class="nav-link" href="#faq">자주 묻는 질문</a></li>
        </ul>
      </nav>
    </div>
  </header>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `class="container header-inner"` | 클래스 **두 개**. `container` 는 모든 구역이 같이 쓰는 가운데 정렬 틀, `header-inner` 는 헤더 전용 배치 |
| `type="button"` | "폼 제출 버튼이 아니에요". 버튼에는 늘 붙이는 습관을 들여요 |
| `aria-expanded="false"` | 스크린 리더에게 "이 버튼이 여는 메뉴는 지금 **접혀** 있어요". 87~88일차에 JS가 `"true"` 로 바꿔요 |
| `aria-controls="site-nav"` | "이 버튼은 `id="site-nav"` 인 요소를 열고 닫아요" — 둘을 이어 줘요 |
| `aria-label="주요 메뉴"` | 눈에 보이지 않는 이름표. `<nav>` 가 여러 개일 때 구분돼요 |
| `href="#theme"` | 같은 페이지에서 `id="theme"` 인 곳으로 이동 (Step 5에서 만들어요) |

---

## Step 4. 첫 화면(히어로)

> ⏱ [첫날 4교시] 강사 설명 총 5분 · 훈련생 실습 총 15분 (합계 20분)

⏱ 바로 아래 본문 — 훈련생 실습 13분

`</header>` 아래에 `<main>` 을 열고 칩니다.

```html
  <main id="main">
    <!-- ===== Step 4. 첫 화면(히어로) ===== -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-inner">
        <div class="hero-text">
          <p class="eyebrow">2026 가을 기획전</p>
          <h1 class="hero-title" id="hero-title">가볍게 겹쳐 입는 가을</h1>
          <p class="hero-desc">셔츠 위에 니트 한 겹. 이번 주에만 추천 상품을 최대 20% 할인해요.</p>
```

이어서 `hero-desc` 줄 아래에 칩니다.

```html
          <div class="hero-actions">
            <a class="btn btn-primary" href="#products">추천 상품 보기</a>
            <button class="btn btn-outline coupon-btn" type="button">쿠폰 받기</button>
          </div>
        </div>
        <!-- 분위기만 보여 주는 장식 그림이라 alt를 비워 둬요 -->
        <img class="hero-image" src="images/market.jpg" alt="" width="800" height="450">
      </div>
    </section>
```

`<main>` 을 닫는 `</main>` 은 Step 8 끝에서 칩니다.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `aria-labelledby="hero-title"` | "이 구역의 이름은 `id="hero-title"` 인 제목이에요" |
| 링크 `<a>` vs 버튼 `<button>` | **다른 곳으로 이동**하면 링크, **이 페이지에서 무언가 일어나면**(모달 열기) 버튼 |
| `alt=""` | 장식 그림. 스크린 리더가 "그림"이라고 읽지 않고 건너뛰어요. `alt` 를 **아예 빼면 안 돼요** — 빈 값이라도 꼭 써요 |
| `width="800" height="450"` | 그림의 원래 크기. 그림이 늦게 떠도 브라우저가 자리를 미리 잡아 둬서 글자가 덜컹 밀리지 않아요 |

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`index.html` 을 **Open with Live Server** 로 열어 보세요. 아직 `style.css` 가 비어 있어서 글자와 그림이 위에서 아래로 쭉 나와요. 그게 정상이에요!

---

## Step 5. 테마 슬라이드

> ⏱ [첫날 4교시] 강사 설명 총 4분 · 훈련생 실습 총 17분 (합계 21분)

⏱ 바로 아래 본문 — 훈련생 실습 17분

`</section>`(히어로 끝) 아래에 칩니다. 먼저 구역과 제목이에요.

```html
    <!-- ===== Step 5. 테마 슬라이드 ===== -->
    <section class="section theme" id="theme" aria-labelledby="theme-title">
      <div class="container">
        <h2 class="section-title" id="theme-title">이번 주 테마</h2>
        <div class="slider">
          <div class="slider-viewport">
            <ul class="slider-track">
```

이어서 슬라이드 한 장을 칩니다.

```html
              <li class="slide">
                <img class="slide-image" src="images/river.jpg" alt="강변 나무 산책길" width="800" height="450">
                <div class="slide-caption">
                  <h3 class="slide-title">주말 강변 산책</h3>
                  <p class="slide-desc">린넨 셔츠에 니트를 어깨에 걸쳐 보세요.</p>
                </div>
              </li>
```

같은 모양으로 두 장을 더 칩니다. 바뀌는 곳만 표로 정리했어요.

| 장 | `src` | `alt` | 제목 | 설명 |
|---|---|---|---|---|
| 2 | `images/gallery.jpg` | 전시장 벽에 걸린 그림들 | 전시회 데이트 | 와이드 데님과 로퍼로 단정하게. |
| 3 | `images/nightview.jpg` | 불이 켜진 도시의 밤 풍경 | 늦은 저녁 약속 | 쌀쌀한 밤엔 오버핏 니트 한 장이면 충분해요. |

세 번째 `</li>` 아래에 닫는 태그와 버튼 줄을 칩니다.

```html
            </ul>
          </div>
          <div class="slider-controls">
            <button class="slider-btn slider-prev" type="button">← 이전</button>
            <p class="slider-status" aria-live="polite">1 / 3</p>
            <button class="slider-btn slider-next" type="button">다음 →</button>
          </div>
        </div>
      </div>
    </section>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `slider-viewport` / `slider-track` | **창문**과 **기차**. 창문 크기만큼만 보이고, 기차(슬라이드 3장이 가로로 이어진 줄)가 옆으로 움직여요 (W19에서 모양, 87~88일차에 움직임) |
| `<h3>` | 구역 제목이 `<h2>` 라서 그 아래 제목은 `<h3>`. 제목 단계를 건너뛰지 않아요 |
| `aria-live="polite"` | "이 글자가 바뀌면, 하던 말을 끝낸 뒤 알려 줘" — 87~88일차에 "2 / 3" 으로 바뀔 때 스크린 리더가 읽어 줘요 |

---

## Step 6. 추천 상품

> ⏱ [첫날 4교시~둘째 날 1교시] 훈련생 실습 14분

슬라이드 `</section>` 아래에 칩니다.

```html
    <!-- ===== Step 6. 추천 상품 ===== -->
    <!-- 카드 클래스 이름은 나중에 JS 단원의 상품 앱에서도 같은 이름을 써요 -->
    <section class="section products" id="products" aria-labelledby="products-title">
      <div class="container">
        <h2 class="section-title" id="products-title">추천 상품</h2>
        <ul class="product-list">
```

이어서 카드 하나를 칩니다.

```html
          <li class="product-card">
            <img class="product-image" src="images/shirt.jpg" alt="린넨 셔츠" width="400" height="300">
            <div class="product-info">
              <span class="product-category">상의</span>
              <h3 class="product-name">린넨 셔츠</h3>
              <p class="product-price">39,000원</p>
            </div>
          </li>
```

같은 모양으로 3개 더 칩니다(`alt` 는 상품 이름과 같게).

| 카드 | 그림 | 분류 | 이름 | 가격 |
|---|---|---|---|---|
| 2 | `images/knit.jpg` | 상의 | 오버핏 니트 | 49,000원 |
| 3 | `images/denim.jpg` | 하의 | 와이드 데님 | 59,000원 |
| 4 | `images/loafer.jpg` | 신발 | 레더 로퍼 | 89,000원 |

마지막 `</li>` 아래에 닫습니다.

```html
        </ul>
      </div>
    </section>
```

> 💡 상품 정보는 강의 자료 `docs/shared/products-js.json` 의 데이터와 같아요. 나중에 JS 단원의 상품 앱도 같은 클래스 이름을 써요. 이 페이지는 구역 제목이 `<h2>` 라서 상품 이름은 한 단계 아래인 `<h3>` 로 써요.

---

## Step 7. 혜택

> ⏱ [둘째 날 1교시] 훈련생 실습 10분

상품 `</section>` 아래에 칩니다.

```html
    <!-- ===== Step 7. 혜택 ===== -->
    <section class="section benefits" id="benefits" aria-labelledby="benefits-title">
      <div class="container">
        <h2 class="section-title" id="benefits-title">기획전 혜택</h2>
        <ul class="benefit-list">
          <li class="benefit-item">
            <h3 class="benefit-title">무료 배송</h3>
            <p class="benefit-desc">5만 원 이상 사면 배송비가 없어요.</p>
          </li>
```

같은 모양으로 2개 더(제목 / 설명): `10% 쿠폰` / `첫 구매 고객에게 10% 할인 쿠폰을 드려요.`, `30일 교환` / `받은 날부터 30일 안에 교환할 수 있어요.` 그리고 닫습니다.

```html
        </ul>
      </div>
    </section>
```

---

## Step 8. 자주 묻는 질문

> ⏱ [둘째 날 1교시] 훈련생 실습 13분

⏱ 바로 아래 본문 — 훈련생 실습 11분

혜택 `</section>` 아래에 칩니다.

```html
    <!-- ===== Step 8. 자주 묻는 질문 ===== -->
    <section class="section faq" id="faq" aria-labelledby="faq-title">
      <div class="container">
        <h2 class="section-title" id="faq-title">자주 묻는 질문</h2>
        <div class="faq-list">
          <details class="faq-item">
            <summary class="faq-question">기획전은 언제까지 하나요?</summary>
            <p class="faq-answer">11월 30일 밤 12시까지예요.</p>
          </details>
```

같은 모양으로 2개 더 치고 닫습니다. 마지막 줄 `</main>` 을 잊지 마세요.

| 질문 | 답 |
|---|---|
| 쿠폰은 어떻게 받나요? | 맨 위 "쿠폰 받기" 버튼을 누르면 쿠폰 번호가 보여요. |
| 사이즈 교환 배송비는 누가 내나요? | 기획전 상품은 사이즈 교환을 한 번 무료로 해 드려요. |

```html
        </div>
      </div>
    </section>
  </main>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

저장하고 화면에서 질문을 **눌러 보세요.** JS 없이도 답이 펼쳐지고 접혀요! `Tab` 키로 질문에 간 뒤 `Enter` 를 눌러도 열려요. `<details>` 는 브라우저가 기본으로 주는 펼침 상자예요.

---

## Step 9. 푸터와 쿠폰 모달

> ⏱ [둘째 날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 14분 (합계 16분)

⏱ 바로 아래 본문 — 훈련생 실습 12분

`</main>` 아래에 칩니다.

```html
  <!-- ===== Step 9. 푸터와 쿠폰 모달 ===== -->
  <footer class="site-footer">
    <div class="container">
      <p>MY SHOP은 수업용으로 만든 가상의 쇼핑몰이에요.</p>
      <p><small>© 2026 MY SHOP</small></p>
    </div>
  </footer>
```

이어서 `</footer>` 아래, `</body>` 바로 위에 칩니다.

```html
  <!-- dialog는 처음엔 화면에 안 보여요. 여는 동작은 JS 마무리 실습(87~88일차)에서 붙여요. -->
  <dialog class="modal" aria-labelledby="coupon-title">
    <div class="modal-box">
      <h2 class="modal-title" id="coupon-title">가을 기획전 쿠폰</h2>
      <p>결제할 때 아래 쿠폰 번호를 넣으면 10% 할인돼요.</p>
      <p class="coupon-code">FALL-LAYER-10</p>
      <button class="btn btn-primary modal-close" type="button">닫기</button>
    </div>
  </dialog>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

모달은 **안 보이는 게 정상**이에요. `<dialog>` 는 `open` 속성이 없으면 숨어 있어요. 잠깐 `<dialog class="modal" open ...>` 처럼 `open` 을 붙이고 저장하면 맨 아래에 나타나요. 확인했으면 `open` 을 **지워 두세요.**

### 💡 왜 `.modal-box` 로 한 번 더 감쌀까?

⏱ 강사 설명 2분

나중에 JS 단원에서 "흰 상자 **바깥**(어두운 배경)을 누르면 닫기"를 만들 때, 상자 안과 밖을 구분하려고요.

---

## Step 10. 기본 스타일

> ⏱ [둘째 날 1~2교시] 강사 설명 총 6분 · 훈련생 실습 총 49분 (합계 55분)

⏱ 바로 아래 본문 — 훈련생 실습 42분

이제 `css/style.css` 를 엽니다. 맨 위에 파일 설명 주석을 먼저 쳐 두세요.

```css
/* MY SHOP 가을 기획전 — 화면 스타일 (모바일 먼저)
   색·간격·글자 값은 tokens.css 의 변수만 꺼내 써요.
   작은 페이지라 파일은 2개로 묶었지만, W17의 순서(tokens → base → components → utilities)는
   [base] [components] [utilities] 구역 주석으로 그대로 지켜요. (tokens 는 tokens.css) */
```

이어서 바로 아래에 `[base]` 구역을 칩니다. 모든 요소의 크기 계산 방식과 `body` 예요.

```css
/* ===== Step 10. 기본 스타일 ===== */

/* [base] 모든 요소의 바탕 */
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

이어서 바로 아래에 칩니다.

```css
body {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--text-body--line-height);
  color: var(--color-text);
  background: var(--color-background);
  word-break: keep-all; /* 한글을 낱말 단위로 줄바꿈 */
}
```

이어서 제목·문단 기본 여백과 그림이에요.

```css
h1,
h2,
h3,
p {
  margin: 0;
}
```

이어서 바로 아래에 칩니다.

```css
img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

이어서 모든 구역이 같이 쓰는 틀이에요.

```css
/* 모든 구역이 같이 쓰는 틀 — 가운데 정렬 + 양옆 여백 */
.container {
  max-width: var(--layout-max);
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.section {
  padding: var(--spacing-xl) 0;
}
```

이어서 바로 아래에 칩니다.

```css
.section-title {
  margin-bottom: var(--spacing-lg);
  font-size: var(--text-heading);
  line-height: var(--text-heading--line-height);
}
```

마지막으로 `[components]` 구역의 첫 부품, 버튼이에요. 기본 모양 하나 + 종류 두 개로 나눠요(Figma 컴포넌트의 Variant처럼).

```css
/* [components] 버튼 — 기본 모양 + 종류(primary, outline) */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: var(--spacing-sm) var(--spacing-lg);
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-full);
```

이어서 **같은 `.btn {` 안에** 칩니다.

```css
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}
```

이어서 바로 아래에 칩니다.

```css
.btn-primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.btn-outline {
  background: var(--color-surface);
  color: var(--color-primary);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 배경이 연회색, 글자가 진한 남색이 됐어요.
- "추천 상품 보기"는 **파란 알약**, "쿠폰 받기"는 **흰 알약에 파란 테두리**예요.
- 그림이 화면 밖으로 넘치지 않아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `var(--font-sans)` | Step 1에서 만든 변수를 꺼내 쓰기 |
| `word-break: keep-all` | 한글이 "할인돼 / 요." 처럼 낱말 중간에서 끊기지 않게 |
| `max-width: 100%; height: auto;` | 그림이 부모보다 넓어지지 않고, 비율은 그대로 |
| `margin: 0 auto` | 위아래 0, 좌우 자동 → 가운데 정렬 (W08) |
| `min-height: 44px` | 손가락으로 누르기 쉬운 크기. WCAG(웹 접근성 지침) 2.5.5가 권하는 터치 크기가 44×44px이에요 |
| `font: inherit` | 버튼은 원래 글꼴을 물려받지 않아서, 부모 글꼴을 쓰라고 알려 줘요 |
| `<a>` 에 `.btn` | 링크도 `display: inline-flex` 를 주면 버튼과 똑같은 모양이 돼요 |

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`tokens.css` 의 `--radius-full: 9999px;` 를 `--radius-full: 4px;` 로 바꾸면 버튼 두 개는 어떻게 될까요? 적어 본 다음 바꿔서 확인하세요. (정답: 둘 다 모서리가 살짝만 둥근 네모가 돼요. **`style.css` 는 한 글자도 안 고쳤는데** 말이에요.) 확인했으면 `9999px` 로 돌려 두세요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

`style.css` 의 `.btn-primary` 안 `var(--color-primary)` 를 `var(--color-primay)`(r 빠짐)로 바꾸고 저장해 보세요.
- 버튼 배경이 **사라지고** 흰 글자가 거의 안 보여요. 그런데 Console에 빨간 오류는 **안 나와요.**
- F12 → **Elements** 에서 버튼을 고르고 오른쪽 **Styles** 에서 `.btn-primary` 의 그 줄을 찾아, `tokens.css` 의 이름과 한 글자씩 비교해 보세요.
- CSS는 틀려도 조용히 넘어가요. 그래서 **눈으로 결과를 확인하는 습관**이 중요해요. 다시 고쳐 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 85분

### 기본 과제 — 내 페이지 시안 분석과 마크업

⏱ 훈련생 실습 54분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 통째로 복사해 내 폴더(예: `my-page`)로 이름을 바꾸고, VS Code로 엽니다. 그림은 `docs/shared/images/` 에서 골라 `images/` 폴더를 만들어 넣으세요.
`TODO` 주석은 지우지 말고, **그 아래에** 채우세요.

할 일 요약:
1. `spec.md` — 내 페이지 시안 분석표 채우기 (구역·토큰·와이어프레임·저작권 점검)
2. `css/tokens.css` — 디자인 토큰 만들기 (이름은 MY SHOP과 같게, 값은 내 시안대로)
3. `index.html` — 문서 뼈대와 CSS 연결
4. `index.html` — 헤더와 메뉴
5. `index.html` — 첫 화면(히어로)
6. `index.html` — 슬라이드 3장
7. `index.html` — 카드 목록 4개
8. `index.html` — 혜택(자유 구역)과 자주 묻는 질문
9. `index.html` — 푸터와 모달
10. `css/style.css` — 기본 스타일

예시 답안은 `solutions/` 의 **READING ROOM 북카페** 페이지예요. 구조와 클래스 이름은 MY SHOP과 같고 내용과 토큰 값만 달라요.

### 도전 과제 — 시안을 더 꼼꼼히

⏱ 훈련생 실습 16분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

힌트만 있어요.
- 내 페이지에 **구역을 하나 더**(예: 고객 후기, 매장 안내) 넣어 보세요. `spec.md` 구역 표와 와이어프레임부터 고친 뒤 마크업하세요.
- 시안에 없는 값(예: 18px 간격)이 필요해지면, `style.css` 에 바로 쓰지 말고 **토큰을 하나 만들고** 이름을 지어 보세요. 이름은 `--종류-크기` 규칙을 따라요.
- 실제 사이트 한 구역을 따라 했다면, 그 사이트와 내 페이지에서 **다르게 한 것 3가지**를 `spec.md` 맨 아래에 적어 보세요(그림·이름·문장).

### 🤖 AI 실무 — 시안 분석표를 AI와 교차 검토

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) — 이미지 첨부 | 분석가 | 내 분석 먼저, AI는 **빠진 곳 찾기** |

1. **맥락 주기**: 내가 쓴 `spec.md` 구역 표와 시안 캡처를 함께 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
내 시안 분석표에서 빠졌거나 틀린 구역·상태(hover, 열림 등)를 찾아 줘. 새로 만들지 말고 "빠진 것" 목록만.
[spec.md 내용]
```

3. **검증**: AI가 찾은 항목을 시안에서 **직접 확인**한 뒤 맞는 것만 표에 넣어요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| 스타일이 하나도 안 먹음 | `href="css/style.css"` 경로 오타, 또는 파일이 `css` 폴더 밖에 있음 | 폴더 구조를 "준비하기" 그림과 비교. F12 → Console에 `404 (Not Found)` 가 있는지 확인 |
| 그림이 깨진 아이콘으로 나옴 | 그림을 `images/` 에 복사 안 함, 또는 파일 이름 오타(대소문자 포함) | `src="images/market.jpg"` 와 실제 파일 이름을 한 글자씩 비교 |
| 버튼 색·여백 하나만 안 나옴 (오류 없음) | `var(--...)` 이름 오타 | `tokens.css` 의 이름과 한 글자씩 비교. F12 → Elements → Styles 에서 그 줄 확인 |
| 모달 내용이 화면 맨 아래 보임 | `<dialog>` 에 `open` 을 붙인 채로 둠 | `open` 지우기 |
| 메뉴 링크를 눌러도 이동 안 함 | `href="#theme"` 과 `id="theme"` 의 글자가 다름 | 둘을 똑같이 (`#` 은 href 에만) |
| 질문을 눌러도 안 펼쳐짐 | `<summary>` 를 `<details>` 밖에 씀, 또는 `<details>` 를 안 닫음 | `<details>` 안 **첫 줄**에 `<summary>` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 시안을 보고 구역·토큰·화면 크기별 배치 표를 만들 수 있다
- [ ] 토큰을 `:root` 에 CSS 변수로 만들고 `var()` 로 쓸 수 있다
- [ ] 링크와 버튼을 언제 쓰는지 구분할 수 있다
- [ ] 장식 그림에 `alt=""` 를 쓰는 이유를 말할 수 있다
- [ ] 나중에 JS가 찾을 클래스 이름(`.menu-btn`, `.slider-track`, `.modal` …)을 내 페이지에도 넣었다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

지금은 모든 것이 위에서 아래로 한 줄로 쌓여 있죠? 다음 시간에는 와이어프레임대로 **배치**해요. 헤더를 위에 붙이고, 카드를 격자로 놓고, 640·768·1024px에서 모양이 바뀌는 **반응형**을 완성합니다. 접혀 있는 모바일 메뉴의 "열린 모습"도 미리 만들어 둬요.
