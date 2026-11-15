# W16. transition·transform·animation

> 📅 과정 16일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> 버튼에 마우스를 올리면 색이 **스르륵** 바뀌고, 카드가 **살짝 떠오르고**, NEW 배지가 **두근두근** 뛰게 만들어요.
> Figma를 써 봤다면, 프로토타입의 **While hovering + Smart animate** 로 만드는 움직임을 CSS로 옮기는 날이에요. (Figma 프로토타입은 F 단원에서 다시 만나요)

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] `:hover`·`:focus-visible` 상태에 `transition` 을 붙여 부드럽게 바뀌는 버튼을 만들 수 있다.
- [ ] `transform` 의 `translateY`·`scale`·`rotate` 로 요소를 옮기고 키우고 돌릴 수 있다.
- [ ] `@keyframes` 로 반복 애니메이션을 만들고, `prefers-reduced-motion` 으로 움직임을 줄일 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 상태 (State) | 요소가 지금 어떤 상황인지. 마우스가 올라감, 눌림, 키보드로 선택됨 등 |
| 가상 클래스 (Pseudo-class) | `:hover` 처럼 **콜론(`:`)** 으로 시작해 "이 상태일 때" 를 뜻하는 선택자 조각 |
| `:hover` (호버) | 마우스를 **올려 둔** 상태 |
| `:active` (액티브) | 마우스로 **누르고 있는** 동안 |
| `:focus-visible` (포커스 비저블) | 키보드(Tab)로 선택되어 **포커스 표시가 필요한** 상태 |
| 포커스 (Focus) | 지금 키보드 입력을 받을 요소. Tab 키로 옮겨 다닌다 |
| `outline` (아웃라인) | 테두리 **바깥**에 그리는 선. 크기 계산에 안 들어가서 포커스 표시에 쓴다 |
| `transition` (트랜지션) | 값이 바뀔 때 **순간 이동 대신 서서히** 바뀌게 하는 속성 |
| `transform` (트랜스폼) | 요소를 **옮기기·키우기·돌리기**. 주변 배치는 그대로 두고 보이는 모습만 바꾼다 |
| `translateY()` · `scale()` · `rotate()` | 세로로 옮기기 · 크기 배율 · 돌리기 함수 |
| `@keyframes` (키프레임) | 애니메이션의 **장면들**(처음, 끝)을 정해 두는 규칙. Figma의 프레임 두 장 같은 것 |
| `animation` (애니메이션) | `@keyframes` 장면을 **언제, 얼마나, 몇 번** 재생할지 정하는 속성 |
| 이징 (Easing) | 움직임의 속도 느낌. `ease`(자연스럽게), `linear`(일정하게) 등 |
| `prefers-reduced-motion` | 사용자가 기기에서 **"움직임 줄이기"** 를 켰는지 알려 주는 미디어쿼리 조건 |
| `s` (초) | 시간 단위. `0.2s` = 0.2초 = 200ms |

---

## 준비하기

0. 강의 자료 폴더에서 `00-web/w16-motion/` 를 찾아 두세요. `start/`(시작 파일), `examples/`(완성본), `exercises/`(실습)를 씁니다.
1. 바탕화면(또는 수업 폴더)에 `web-w16` 폴더를 새로 만듭니다.
2. 강의 자료 `w16-motion/start/` 폴더 **안의 것 전부**(`index.html`, `base.css`, `style.css`, `images` 폴더)를 복사해 `web-w16` 폴더에 붙여 넣습니다.
3. VS Code 메뉴 **File → Open Folder…** 로 `web-w16` 폴더를 엽니다.
4. `index.html` 위에서 마우스 오른쪽 버튼 → **Open with Live Server**.

```
web-w16/
├─ index.html   ← 고치지 않아요 (첫 카드에 NEW 배지가 새로 생겼어요)
├─ base.css     ← W15까지의 MY SHOP (고치지 않아요)
├─ style.css    ← 오늘 여기에 칩니다
└─ images/
```

### 🔍 결과 확인
W15에서 만든 MY SHOP이에요. 첫 카드(린넨 셔츠) 왼쪽 위에 파란 **NEW** 배지가 새로 붙었어요. 분류 버튼이나 카드에 마우스를 올려 보세요. **아무 반응이 없어요.** 오늘 반응을 붙여요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 상태와 transition — 순간 이동 대신 스르륵

### 개념 이해
Figma를 써 봤다면 프로토타입을 떠올려 보세요(F 단원에서 다시 만나요). 버튼의 기본 모양(Default)과 마우스를 올린 모양(Hover) 두 장을 그리고, **While hovering** 으로 연결하고, 애니메이션을 **Smart animate** 로 두면 두 모양 사이가 부드럽게 바뀌어요. CSS도 똑같이 세 가지를 정해요.

| Figma 프로토타입 | CSS |
|---|---|
| Default 모양 | 기본 규칙 `.filter-btn { … }` |
| Hover 모양 | 상태 규칙 `.filter-btn:hover { … }` |
| 트리거 **While hovering** | `:hover` (마우스를 올려 둔 동안) |
| 트리거 **While pressing** | `:active` (누르고 있는 동안) |
| 애니메이션 **Smart animate** | `transition` (바뀐 값 사이를 채워 줌) |
| **Duration** 200ms | `0.2s` |
| **Easing** Ease In And Out 등 | `ease`, `ease-in-out` 등 |

### ✍️ 따라 치기 — Step 1. hover로 테두리 색 바꾸기
`style.css` 의 안내 주석 **아래에** 칩니다.

```css
.filter-btn:hover {
  border-color: #2563eb;
}
```

### 🔍 결과 확인
분류 버튼에 마우스를 올리면 회색 테두리가 **파란색**으로 바뀌고, 떼면 돌아와요. 그런데 **딱! 하고 순간적으로** 바뀌어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `.filter-btn:hover` | "분류 버튼 **중에서** 마우스가 올라가 있는 것". `:hover` 앞에 띄어쓰기가 없어요 |
| `border-color: #2563eb;` | 테두리 색만 바꿔요 (W08) |

> 💡 `:hover` 는 마우스가 있는 기기에서만 의미가 있어요. 휴대폰은 손가락을 "올려 두는" 동작이 없어서 hover 효과를 기대하면 안 돼요. 그래서 **hover로만 보이는 중요한 정보**는 만들지 않아요.

### ✍️ 따라 치기 — Step 2. transition으로 부드럽게
이번엔 위치가 달라요. Step 1의 `.filter-btn:hover { … }` 규칙 **위에** 칩니다. (기본 모양 → 상태 순서로 두면 읽기 쉬워요.)

```css
.filter-btn {
  transition: border-color 0.2s ease;
}

.filter-btn:hover {        /* ← 원래 있던 Step 1 */
  border-color: #2563eb;
}
```

### 🔍 결과 확인
이제 마우스를 올리면 테두리 색이 **0.2초 동안 스르륵** 파랗게 바뀌고, 뗄 때도 스르륵 돌아와요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `transition:` | "값이 바뀌면 서서히 바꿔 줘" |
| `border-color` | **무엇을**: 테두리 색이 바뀔 때만 |
| `0.2s` | **얼마 동안**: 0.2초 |
| `ease` | **어떤 느낌으로**: 천천히 시작 → 빨라짐 → 천천히 끝 (자연스러운 기본값) |

### 💡 왜 이렇게 쓸까? — transition은 기본 규칙에
`transition` 을 `:hover` 규칙에 넣으면 **올릴 때만** 부드럽고, 뗄 때는 순간적으로 돌아와요(마우스를 떼면 hover 규칙 자체가 사라지니까요). **기본 규칙**에 두면 올릴 때·뗄 때 모두 부드러워요.

### 🔧 바꿔보기
Step 2의 `0.2s` 를 `1s` 로 바꿔 보세요. 너무 느려서 답답하죠? 버튼 반응은 보통 **0.1~0.3초**가 알맞아요. 확인했으면 `0.2s` 로 돌려 두세요.

---

## 2. transform — 옮기고, 키우고, 돌리기

### 개념 이해
`transform` 은 요소의 **보이는 모습만** 옮기거나 키워요. 주변 요소는 원래 자리 그대로라서, 카드가 떠올라도 옆 카드가 밀리지 않아요. Figma에서 레이어를 살짝 옮겨도 Auto Layout 밖이라 다른 레이어가 안 움직이는 것과 비슷해요.

| 함수 | 뜻 | 예 |
|---|---|---|
| `translateY(-4px)` | 세로로 옮기기. **음수(-)는 위로**, 양수는 아래로 | 카드 떠오르기 |
| `translateX(8px)` | 가로로 옮기기. 양수는 오른쪽 | 화살표 살짝 밀기 |
| `scale(1.15)` | 크기 배율. 1 = 그대로, 1.15 = 115% | 버튼 키우기 |
| `rotate(15deg)` | 돌리기. `deg` = 도(각도), 양수는 시계 방향 | 아이콘 돌리기 |

### ✍️ 따라 치기 — Step 3. transform으로 카드 띄우기
`style.css` 맨 아래에 이어서 칩니다.

```css
.product-card {
  transition: transform 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
}
```

### 🔍 결과 확인
카드에 마우스를 올리면 카드가 **위로 4px 살짝 떠올라요.** 옆 카드와 아래 카드는 움직이지 않아요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `transition: transform 0.2s ease;` | transform 값이 바뀔 때 0.2초 동안 부드럽게 |
| `transform: translateY(-4px);` | 위로 4px 옮겨 보이게 |

### ✍️ 따라 치기 — Step 4. scale로 하트 키우기
`style.css` 맨 아래에 이어서 칩니다. 하트 버튼은 올리면 커지고, **누르는 동안** 작아지게 해요.

```css
.like-btn {
  transition: transform 0.15s ease;
}

.like-btn:hover {
  transform: scale(1.15);
}
```

이어서 한 규칙을 더 칩니다.

```css
.like-btn:active {
  transform: scale(0.9);
}
```

### 🤔 예상해 보기
하트에 마우스를 올린 채로 **꾹 누르고 있으면**, 하트는 커질까요(1.15) 작아질까요(0.9)? 먼저 적어 보세요.

### 🔍 결과 확인
- 올리면 하트 버튼이 **115%** 로 커져요.
- 누르고 있는 동안은 **90%** 로 작아져요. 올린 상태(`:hover`)와 누른 상태(`:active`)가 **동시에** 맞는데, 둘 다 우선순위가 같으니 **나중에 쓴** `:active` 가 이겨요(W06). 눌리는 느낌이 나죠?

### 🔧 바꿔보기
Step 4의 `.like-btn:hover` 에서 `scale(1.15)` 를 `rotate(15deg)` 로 바꿔 보세요. 하트가 시계 방향으로 15도 기울어요. `scale(1.15) rotate(15deg)` 처럼 **띄어쓰기로 이어 쓰면** 두 가지를 한꺼번에 할 수도 있어요. 확인했으면 `scale(1.15)` 로 돌려 두세요.

### 💥 일부러 틀려 보기
Step 3의 `translateY(-4px)` 를 `translateY(-4 px)` 로 **숫자와 px 사이를 띄우고** 저장해 보세요.

- 카드가 더 이상 떠오르지 않아요. 오류 메시지는 없어요.
- `F12` → **Elements** 에서 카드 `<li class="product-card">` 를 고른 뒤 마우스를 카드에 올린 상태로 보기는 어렵죠? 이럴 땐 **Styles** 창 위쪽의 **`:hov`** 버튼을 누르고 **`:hover`** 에 체크하면, 마우스를 안 올려도 hover 상태로 고정돼요. 그러면 `transform` 줄에 **취소선과 노란 경고 표시**가 보여요("값이 틀렸어요").
- CSS에서 숫자와 단위는 **붙여 써야** 해요. `-4px` 로 고쳐 두세요. (확인이 끝나면 `:hover` 체크도 풀어 두세요.)

> 📖 **알아 두기** — 요즘 CSS에는 `transform` 대신 `translate`, `scale`, `rotate` 를 **따로 쓰는 속성**도 있어요(예: `scale: 1.15;`). 2022년부터 주요 브라우저가 모두 지원해요(MDN Baseline). 오늘은 예제가 가장 많은 `transform` 모양으로 연습해요.

---

## 3. :focus-visible — 키보드로 쓰는 사람을 위한 표시

### 개념 이해
마우스 대신 **키보드(Tab)** 로 웹을 쓰는 사람이 있어요. 손이 불편하거나, 화면 낭독기를 쓰거나, 빠르게 입력하는 사람들이에요. 이 사람들은 "지금 어디가 선택됐는지" 를 **포커스 표시**로 알아요. 포커스 표시를 지우면 길을 잃어요.

| 선택자 | 언제 맞나 |
|---|---|
| `:focus` | 포커스가 오면 **언제나** (마우스로 클릭해도) |
| `:focus-visible` | 브라우저가 "표시가 **필요하다**" 고 판단할 때. 보통 **키보드**로 왔을 때. 글 입력칸은 마우스로 눌러도 맞아요 |

마우스로 버튼을 누를 때마다 굵은 선이 생기면 디자이너는 거슬리죠? `:focus-visible` 을 쓰면 **키보드 사용자에게만** 선이 보여서 둘 다 만족해요.

### ✍️ 따라 치기 — Step 5. 키보드 포커스 보이기
`style.css` 맨 아래에 이어서 칩니다. 선택자 세 개를 **쉼표**로 묶었어요(W06).

```css
.search:focus-visible,
.filter-btn:focus-visible,
.like-btn:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
```

### 🔍 결과 확인
1. 화면 빈 곳을 한 번 클릭한 뒤 **Tab** 키를 눌러 보세요. 검색창 → `전체` → `상의` … 순서로 **파란 바깥선**이 옮겨 다녀요. `Shift + Tab` 은 거꾸로 가요.
2. 이번엔 분류 버튼을 **마우스로 클릭**해 보세요. 파란 선이 **안 생겨요.**
3. 검색창은 마우스로 클릭해도 파란 선이 생겨요. 글을 입력하는 칸이라 "여기에 입력 중" 표시가 필요하다고 브라우저가 판단하기 때문이에요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `:focus-visible` | 키보드 포커스 표시가 필요한 상태 |
| `outline: 3px solid #2563eb;` | 두께 3px, 실선, 파란색 **바깥선**. `border` 와 달리 크기 계산에 안 들어가서 버튼이 커지거나 밀리지 않아요 |
| `outline-offset: 2px;` | 바깥선을 요소에서 2px **띄워** 그려요. 둥근 버튼에서도 또렷해요 |

> ⚠️ 인터넷 예제에서 `outline: none;` 으로 포커스 표시를 **지우는** 코드를 볼 수 있어요. 키보드 사용자가 길을 잃으니 **지우지 마세요.** 모양이 마음에 안 들면 지우는 대신 오늘처럼 **다시 디자인**하세요. 포커스 표시 색은 주변 색과 **3:1 이상** 대비가 나야 잘 보여요(WCAG 기준, W17에서 대비를 자세히 봐요).

---

## 4. @keyframes와 animation — 스스로 움직이는 애니메이션

### 개념 이해
`transition` 은 "상태가 **바뀔 때**" 만 움직여요. 마우스를 올려야 움직이죠. **스스로, 반복해서** 움직이게 하려면 `@keyframes` 로 장면을 정하고 `animation` 으로 재생해요. Figma로 치면 프레임 두 장(처음·끝)을 그리고 **After delay** 로 서로 이어서 계속 왔다 갔다 하게 만드는 것과 비슷해요.

```
 @keyframes pulse          animation: pulse 0.8s ease-in-out infinite alternate;
 ┌──────────┐  ┌──────────┐            │      │       │         │        │
 │ from     │→ │ to       │         이름    시간   느낌    무한 반복   왔다 갔다
 │ scale(1) │  │scale(1.15)│
 └──────────┘  └──────────┘
```

### ✍️ 따라 치기 — Step 6. @keyframes로 반복 애니메이션
`style.css` 맨 아래에 이어서 칩니다. 먼저 장면을 정해요.

```css
@keyframes pulse {
  from {
    transform: scale(1);
  }

  to {
    transform: scale(1.15);
  }
}
```

이어서, 장면을 NEW 배지에 붙여요.

```css
.badge {
  animation: pulse 0.8s ease-in-out infinite alternate;
}
```

### 🔍 결과 확인
첫 카드의 **NEW 배지가 커졌다 작아졌다** 두근두근 계속 뛰어요. 마우스를 올리지 않아도 혼자 움직여요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `@keyframes pulse { … }` | `pulse`(맥박)라는 이름의 장면 묶음을 만들어요. 이름은 마음대로 지어요 |
| `from { … }` / `to { … }` | 처음 장면 / 끝 장면. `0%` / `100%` 라고 써도 같아요 |
| `animation: pulse` | `pulse` 장면을 재생해요 |
| `0.8s` | 한 번(처음 → 끝) 가는 데 0.8초 |
| `ease-in-out` | 천천히 시작해서 천천히 끝나요 |
| `infinite` | 무한 반복 (숫자를 쓰면 그 횟수만) |
| `alternate` | 처음 → 끝 → **처음** → 끝 … 왔다 갔다. 없으면 끝에서 처음으로 **툭** 돌아가요 |

### 🔧 바꿔보기
Step 6의 `.badge` 규칙에서 `alternate` 를 지우고 저장해 보세요. 배지가 커진 뒤 **툭 끊기듯** 작아져요. 확인했으면 `alternate` 를 다시 넣어 두세요.

### 🤔 예상해 보기
Step 6의 `@keyframes pulse` 를 `@keyframes puls` 로 이름을 틀리게 바꾸면 어떻게 될까요? `.badge` 의 `pulse` 는 그대로 두고요. 먼저 적은 뒤 직접 해 보세요.
→ 배지가 **멈춰요.** 오류 메시지는 없어요. `animation` 이 찾는 `pulse` 라는 장면이 없으니 재생할 게 없는 거예요. 이름을 다시 `pulse` 로 고쳐 두세요.

---

## 5. prefers-reduced-motion — 움직임을 불편해하는 사람을 위해

### 개념 이해
화면이 움직이면 **어지러움이나 메스꺼움**을 느끼는 사람이 있어요. 그래서 Windows·macOS·휴대폰에는 **"움직임 줄이기"** 설정이 있고, CSS는 그 설정을 `prefers-reduced-motion` 으로 알 수 있어요.

| 운영체제 | 설정 위치 (MDN 기준) |
|---|---|
| Windows 11 | 설정 → 접근성 → 시각 효과 → **애니메이션 효과** 끄기 |
| macOS | 시스템 설정 → 손쉬운 사용 → 디스플레이 → **동작 줄이기** (최신 macOS는 디스플레이 대신 Motion 항목 안에 있어요) |

(메뉴 이름은 운영체제 버전·언어에 따라 조금 다를 수 있어요.)

### ✍️ 따라 치기 — Step 7. 움직임 줄이기 설정 존중하기
`style.css` **맨 아래에** 칩니다. (아래에 있어야 위의 움직임 규칙을 이겨요.)

```css
@media (prefers-reduced-motion: reduce) {
  .badge {
    animation: none;
  }

  .product-card:hover {
    transform: none;
  }
}
```

### 🔍 결과 확인 — DevTools로 설정 흉내 내기
운영체제 설정을 바꾸지 않고 DevTools로 확인할 수 있어요.
1. `F12` 로 DevTools를 열고 `Ctrl + Shift + P` (Mac은 `Cmd + Shift + P`)를 눌러 **명령 메뉴**를 엽니다.
2. `rendering` 을 입력하고 **Show Rendering** 을 고른 뒤 Enter. 아래쪽에 **Rendering** 탭이 열려요.
3. **Emulate CSS media feature prefers-reduced-motion** 항목에서 `prefers-reduced-motion: reduce` 를 고릅니다.
4. NEW 배지가 **멈추고**, 카드에 마우스를 올려도 **떠오르지 않아요.** 하트·버튼 색 변화처럼 작은 움직임은 남겨 뒀어요.
5. 확인했으면 같은 항목을 **No emulation** 으로 돌려 두세요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `@media (prefers-reduced-motion: reduce)` | "사용자가 움직임 줄이기를 켰다면" (W14 미디어쿼리와 같은 모양) |
| `animation: none;` | 애니메이션 끄기 |
| `transform: none;` | 옮기기·키우기 없애기 |

### 💡 왜 이렇게 쓸까?
**반복되는 움직임**, **화면 큰 부분이 움직이는 것**이 가장 불편해요. 그래서 무한 반복 배지와 카드 떠오르기를 껐어요. 색이 바뀌는 것처럼 작은 변화는 남겨도 돼요. 무엇을 끌지는 디자이너가 정하는 부분이에요. Figma 프로토타입에서 움직임을 설계할 때부터 "줄이기 설정이면 어떻게 보일까"를 함께 정해 두세요.

---

## 실습 과제

### 기본 과제 — 움직이는 작업 모음 페이지
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고, `index.html` 을 Live Server로 엽니다. `exercise.css` 의 **TODO 6개**를 순서대로 채우세요. (`base.css` 는 고치지 않아요.)

1. `작업 보러 가기` 버튼(`.cta-btn`)에 배경색 transition 0.2초
2. 버튼 hover 배경색 `#1d4ed8`
3. 버튼 키보드 포커스 바깥선 (`:focus-visible`, 3px, `#111827`, 2px 띄우기)
4. 작업 카드 hover 때 위로 6px 떠오르기 (transition + transform)
5. `@keyframes blink`(불투명도 1 → 0.2)를 만들어 로딩 점에 붙이기 (0.6초, 무한, 왔다 갔다)
6. 움직임 줄이기 설정이면 점 깜빡임과 카드 떠오르기 끄기

### 도전 과제 — 카드가 차례로 나타나기
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 을 Live Server로 열고, `challenge.css` 에 직접 설계해 보세요. (힌트만 있어요! 기본 과제를 먼저 끝내 두세요. 도전 페이지가 `exercise.css` 도 함께 불러와요.)
- 페이지를 열면 카드 세 장이 **아래에서 올라오며 하나씩 차례로** 나타나요.
- 다 나타난 뒤에도 기본 과제의 hover(떠오르기)가 그대로 동작해야 해요. `challenge.css` 의 ⚠️ 힌트를 꼭 읽어 보세요.
- 움직임 줄이기 설정이면 바로 보이게.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 | 원인 | 해결 |
|---|---|---|
| hover가 안 먹음 | `.filter-btn :hover` 처럼 콜론 앞에 **띄어쓰기** (= "자식 중 hover된 것"이 됨) | `.filter-btn:hover` 붙여 쓰기 |
| 올릴 때는 부드러운데 뗄 때 툭 돌아옴 | `transition` 을 `:hover` 규칙에 넣음 | `transition` 은 **기본** 규칙에 |
| transition이 전혀 안 생김 | `transition: color 0.2s` 처럼 **실제로 바뀌는 속성**(여기선 `border-color`)과 다른 이름을 씀, 또는 시간에 단위(`s`)를 빠뜨림 (`0.2`) | hover에서 바꾸는 속성 이름 그대로, `0.2s` |
| transform이 안 먹음 (Styles에 취소선·경고) | `-4 px` 처럼 숫자와 단위를 띄움, 또는 `translatey` 처럼 대소문자 틀림 | `translateY(-4px)` |
| `scale` 과 `rotate` 를 두 줄로 썼더니 하나만 됨 | `transform` 을 두 번 쓰면 나중 것이 앞 것을 덮어씀 | 한 줄에 `transform: scale(1.15) rotate(15deg);` |
| 애니메이션이 안 움직임 | `@keyframes` 이름과 `animation` 이름이 다름, 또는 시간을 안 씀 | 이름 철자 확인, `0.8s` 같은 시간 꼭 쓰기 |
| 애니메이션이 한 번만 하고 멈춤 | `infinite` 를 안 씀 | 반복이 필요하면 `infinite` |
| 키보드로 Tab 해도 위치가 안 보임 | `outline: none;` 으로 지움 | 지우지 말고 `:focus-visible` 로 다시 디자인 |
| 움직임 줄이기를 켰는데 그대로 움직임 | `@media (prefers-reduced-motion: reduce)` 블록을 파일 **위쪽**에 둠 | 파일 **맨 아래**에 |

## 오늘의 체크리스트
- [ ] `:hover`, `:active`, `:focus-visible` 이 각각 언제 맞는지 말할 수 있다
- [ ] `transition` 을 **기본 규칙**에 두는 이유를 설명할 수 있다
- [ ] `translateY`, `scale`, `rotate` 로 요소를 옮기고 키우고 돌릴 수 있다
- [ ] `@keyframes` 의 `from`/`to` 와 `animation` 의 시간·반복·`alternate` 를 쓸 수 있다
- [ ] 포커스 표시를 지우면 안 되는 이유를 말할 수 있다
- [ ] DevTools Rendering 탭으로 `prefers-reduced-motion: reduce` 를 흉내 내 확인할 수 있다

## 다음 시간 예고
오늘 `#2563eb` 라는 파란색을 테두리, 바깥선, 배지에 **몇 번이나** 쳤나요? 브랜드 색이 바뀌면 그걸 전부 찾아 고쳐야 해요.
다음 시간에는 **CSS 변수**로 색·간격·모서리 값에 **이름**을 붙여서(`--color-primary`), 한 곳만 고치면 전부 바뀌게 만들어요. Figma **Variables** 와 1:1로 짝을 맞추는 **디자인 토큰**, 그리고 CSS 파일을 깔끔하게 나누는 법으로 CSS 단원을 마무리해요.
