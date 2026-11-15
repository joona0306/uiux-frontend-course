# F06. 반응형 프레임·앱 UI·디자인 시스템

> 📅 과정 27일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> 옷은 몸에 맞춰 줄이고 늘리죠. 화면도 **기기 너비에 맞춰** 배치가 바뀌어야 해요.
> 오늘은 F04·F05에서 만든 부품으로 MY SHOP 상품 목록을 **휴대폰·태블릿·데스크톱** 3가지 크기로 짓고, 앱 화면의 기본 규칙(누르기 좋은 크기)을 확인한 뒤, 모든 규칙을 한 페이지에 모아 **작은 디자인 시스템**을 만듭니다.

> 🎨 **오늘의 약속**: 숫자를 눈대중으로 맞추지 말고, 표의 값을 **직접 넣고 계산해 보세요.** 왜 그 숫자인지 아는 것이 반응형의 핵심이에요.
> 막히면 `examples/completion-criteria.md` 와 비교해 보세요.

## 오늘의 목표
- [ ] 브레이크포인트 640·768·1024에 맞춰 상품 목록 화면을 3가지 크기 프레임으로 만들 수 있다.
- [ ] iOS·Android의 권장 터치 크기(44pt·48dp)로 내 버튼을 점검하고 고칠 수 있다.
- [ ] 색·글자·간격·컴포넌트·규칙을 `Design System` 페이지 한 곳에 정리할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 반응형 (Responsive) | 화면 너비에 따라 배치가 바뀌는 디자인 |
| 브레이크포인트 (Breakpoint) | 배치가 바뀌는 너비 경계. W14 미디어쿼리 `@media (min-width: 640px)` 의 640 |
| 모바일 우선 (Mobile first) | 작은 화면을 먼저 설계하고, 넓어질 때 바뀌는 점을 더하는 방법 (W14) |
| Grid 흐름 | Auto Layout의 방향 중 하나. 칸(열·행)을 정하고 그 안에 채운다. CSS Grid와 같은 생각 |
| Min / Max width | 늘어나거나 줄어들어도 이 크기보다 작거나 크지 않게 하는 한계. CSS `min-width` / `max-width` |
| pt (포인트) | iOS 화면 크기 단위. 기기 화면 밀도와 상관없는 "논리 크기" |
| dp (디피, density-independent pixel) | Android 화면 크기 단위. pt와 같은 생각의 논리 크기 |
| 터치 영역 (Touch target) | 손가락으로 누를 수 있는 범위. 눈에 보이는 버튼보다 클 수 있다 |
| 디자인 시스템 (Design system) | 토큰·컴포넌트·사용 규칙을 모은 팀의 **공통 사전** |

---

## 준비하기
1. `my-shop-design` 파일(Education 팀)을 엽니다.
2. **Pages** 옆 **+** → 새 페이지 이름 `Screens`.
3. `F03 와이어프레임` 페이지의 `wf-mobile` · `wf-tablet` · `wf-desktop` 을 옆 화면에 띄워 두세요(오늘은 이 와이어프레임을 **시안**으로 바꾸는 날이에요).

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 브레이크포인트와 프레임 3개

### 개념 이해
W14에서 쓴 브레이크포인트는 **640 / 768 / 1024** 예요. Day 26에서 쓸 Tailwind의 `sm:`·`md:`·`lg:` 와도 같은 숫자예요. 각 경계에서 바뀌는 것을 정해요.

| 너비 | 무엇이 바뀌나 | CSS (W14 모바일 우선) |
|---|---|---|
| 640 미만 | 기본: 카드 **1열**, 헤더 **세로**(로고 줄 아래 검색창) | (미디어쿼리 없음) |
| 640 이상 | 카드 **2열** | `@media (min-width: 640px)` |
| 768 이상 | 헤더 **한 줄**(로고·검색·장바구니) | `@media (min-width: 768px)` |
| 1024 이상 | 카드 **3열** | `@media (min-width: 1024px)` |

> 💡 W14에서 코드로 만든 것과 **똑같은 규칙**이에요: 640에서 2열, 768에서 머리글 한 줄, 1024에서 3열. (W14 바꿔보기에서 1280에 4열을 더해 본 건 연습이었고, MY SHOP 시안은 3열까지 써요.)

Figma 프레임은 **너비 하나**만 보여 줘요. 그래서 각 구간의 **대표 너비**로 프레임을 그립니다.

| 프레임 | 너비 | 들어가는 구간 | 카드 열 | 헤더 |
|---|---|---|---|---|
| `list-mobile` | 375 | 640 미만 | 1 | 세로 |
| `list-tablet` | 768 | 768 ~ 1023 | 2 | 한 줄 |
| `list-desktop` | 1280 | 1024 이상 | 3 | 한 줄 |

> ⚠️ 프레임 이름 `list-mobile` · `list-tablet` · `list-desktop` 은 바꾸지 마세요. F07(`Prototype`)과 Day 26(Figma → 코드)에서 이 이름으로 찾아 다시 써요.

### 🤔 예상해 보기
너비 **700** 인 화면(대형 휴대폰 가로 등)은 카드가 몇 열이고 헤더는 어떤 모양일까요? 위 표만 보고 답해 보세요.
<details>
<summary>정답 보기</summary>

640 이상이라 카드 **2열**, 768 미만이라 헤더는 **세로**예요. 프레임 3개에 없는 너비도 **표(규칙)** 로 답할 수 있죠? 그래서 디자인 시스템 페이지에 이 표를 꼭 적어 둬요(4절). 개발자는 프레임이 아니라 이 규칙을 보고 코드를 써요.
</details>

---

## 2. 반응형 목록 화면 만들기

### 🎨 Figma 1. 모바일 프레임
1. `Screens` 페이지에서 Frame 도구(`F`)를 고르면 오른쪽 사이드바에 **Phone**, **Tablet**, **Desktop** 같은 기기 목록이 나와요. 오늘은 숫자를 직접 넣을 거라 아무 데나 끌어서 그리고, W `375`, H `812` 로 맞춥니다. 이름 `list-mobile`.
2. `Shift + A` → Vertical, Padding `space/md`, Gap `space/md`, Fill `color/background`. `Shift + A` 뒤에는 W·H 드롭다운이 **Fixed** 인지 확인하세요(Hug로 바뀌면 크기가 내용 따라 변해요 → 둘 다 Fixed 375 · 812). **Clip content** 를 켭니다(오른쪽 사이드바 **Design** 탭의 **Layout** 영역. 내용이 프레임 밖으로 보이지 않게 해요).
3. 안에 순서대로 만들어요. (F03 `wf-mobile` 과 **같은 순서**예요.)
   - `header`: Vertical, W **Fill container**, Gap `space/sm`, Padding `space/md`, Fill `color/surface`, 모서리 `radius/lg`
     - `header-top`: Horizontal, W Fill, Gap **Auto** — 글자 `MY SHOP`(Title) / `장바구니 0`(Body, `color/text-muted`)
     - `search`: Horizontal, W **Fill container**, Padding `space/sm`·`space/md`, Stroke `color/text-muted`, 모서리 `radius/md` — 글자 `상품 이름 검색`(Body, `color/text-muted`)
   - `filters`: Horizontal, **Wrap**, Gap `space/sm` — F04 도전 과제의 `FilterButton` 인스턴스 5개 (없으면 `Button` 인스턴스 secondary·sm 5개)
   - `result-count`: `8개 상품` (Body, `color/text`)
   - `product-list`: 아래 Figma 2에서

   > 💡 W17 Step 9에서 잰 대비 규칙 그대로예요. `text-muted` 는 **흰 바탕(`surface`) 위에서만** 써요(4.83). 회색 화면 바탕(`background`) 위의 `8개 상품` 은 4.39라 모자라서 `text` 로 해요. 검색창 테두리는 입력칸 기준 3:1을 넘도록 `border`(1.24) 대신 `text-muted`(4.83)로 해요. F01에서는 모양 연습이라 연한 테두리(`E5E7EB`)를 썼지만, 실제 화면 시안부터는 이 규칙을 지켜요.

### 🎨 Figma 2. Grid로 카드 목록
1. Assets에서 `ProductCard` 인스턴스를 **8개** 끌어다 놓고, F04 기본 과제처럼 8개 상품으로 바꿔요. (F04 `card-sheet` 의 카드 8개를 복사해 와도 돼요.)
2. 8개를 모두 선택 → `Shift + A` → 이름 `product-list` → 방향을 **Grid** 로 고릅니다.
3. 격자 설정에서 **열(column) 1개**, 간격(Gap) `space/md`. (Grid 설정 칸의 이름과 위치는 화면 버전에 따라 다를 수 있어요.)
4. 8개 카드 인스턴스의 W를 모두 **Fill container** 로. F01에서 카드가 W **Fixed** 320이었죠? 반응형 화면에서는 고정 너비가 맞지 않아요. 칸 너비를 **채우게** 바꿔요.
5. `product-list` 를 `list-mobile` 안 맨 아래로 넣고 W **Fill container**.
6. 카드끼리 **겹쳐 보이거나 납작하게 눌려 있으면** 격자 설정에서 행(row) 높이를 **Hug**(내용만큼)로 바꾸세요. (Grid 설정 칸의 이름은 버전에 따라 다를 수 있어요.)

> 💡 Grid 흐름이 잘 안 되면(메뉴에 없거나 동작이 다르면), 모바일은 **Vertical**, 태블릿·데스크톱은 **Horizontal + Wrap** 으로 만들고 카드 W를 계산해서 넣어도 돼요(F03 와이어프레임 방식). 코드에서는 어느 쪽이든 CSS Grid로 옮겨요.

### 🔍 결과 확인
카드가 한 줄에 한 장씩, 화면 너비(375 − 16 − 16 = 343)를 꽉 채우면 성공! 프레임 아래로 카드가 넘쳐 잘려 보이는 건 정상이에요(H 812 + Clip content). 넘친 부분은 F07에서 **스크롤**로 보게 해요.

### 🎨 Figma 3. 태블릿 — 640 이상(2열) + 768 이상(헤더 한 줄)
1. `list-mobile` 을 `Ctrl + D` → 이름 `list-tablet`, W `768`, H `1024`.
2. `product-list` 의 열을 **2개** 로.
3. `header` 의 방향을 **Horizontal** 로, 세로 가운데 정렬, Gap `space/md`. `header-top` 안의 `장바구니 0` 을 꺼내 `header` 의 맨 끝으로 옮기고, `search` 를 `MY SHOP` 과 `장바구니 0` 사이로. `search` W **Fill container**. 빈 `header-top` 안에는 `MY SHOP` 만 남아요.
4. `header-top` 의 W를 **Hug contents** 로 바꿉니다. 모바일에서 Fill container였던 그대로 두면, 같은 줄의 `search`(Fill)와 남는 공간을 **반씩 나눠 가져서** 로고 칸이 쓸데없이 넓어져요. (아예 `header-top` 을 없애고 `MY SHOP` 글자만 `header` 에 둬도 돼요.)

### 🎨 Figma 4. 데스크톱 — 1024 이상(3열)
1. `list-tablet` 을 `Ctrl + D` → 이름 `list-desktop`, W `1280`, H `900`. Padding `space/lg`, Gap `space/lg`.
2. `product-list` 의 열을 **3개**, 간격 `space/lg`.

### 🔧 바꿔보기
`list-desktop` 의 W를 `1280` → `1440` 으로 바꿔 보세요. 카드 3장이 **함께 넓어져요**(Fill container). 이번엔 카드 하나를 선택해 W 드롭다운에서 **Add max width** → `400` 을 넣어 보세요. 그 카드만 400 이상 커지지 않아요(CSS `max-width`). 확인 후 max width 를 지우고(**Remove min and max**) W를 1280으로 되돌리세요.

### 💥 일부러 틀려 보기 — Fixed 카드의 최후
1. `list-mobile` 의 카드 하나를 선택해 W를 **Fixed width** `400` 으로 바꿔 보세요.
2. 343 너비 칸에 400 카드 → 오른쪽이 프레임 밖으로 **잘려요**(Clip content).
3. 실제 휴대폰이라면 가로 스크롤이 생기는 고장 난 화면이에요. 반응형에서 고정 너비를 피하는 이유예요. 다시 **Fill container** 로 돌리세요.

---

## 3. 앱 UI 기본 규격 — 손가락 크기

### 개념 이해
마우스 화살표는 끝이 뾰족하지만 손가락은 뭉툭해요. 그래서 iOS·Android는 **누르는 것의 권장 크기**를 정해 두었어요(2026-11 공식 문서 확인).

| 플랫폼 | 공식 문서 | 권장 크기 |
|---|---|---|
| iOS · iPadOS | Apple Human Interface Guidelines — Accessibility | 기본 컨트롤 크기 **44 × 44 pt** (최소 28 × 28 pt) |
| Android | Android Developers — 앱 접근성 | 터치 영역 **48 × 48 dp 이상** ("클수록 좋다") |

Figma에서 1배율로 그린 375 너비 화면이면 **Figma 1 = 1pt = 1dp** 로 생각하면 돼요. 이번 과정은 웹이지만 손님 대부분이 휴대폰으로 보니까, 모바일 화면에서는 **44 이상**(Android까지 생각하면 48)을 목표로 해요.

### 🎨 Figma 5. 내 버튼 키 재기
1. `list-mobile` 의 카드 안 `담기` 버튼(Button, sm)을 선택하고 오른쪽 사이드바의 **H** 를 읽어 적어요.
2. `Components` 페이지에서 Button md 변형 하나의 H도 읽어 적어요.

### 🤔 예상해 보기
버튼 높이를 직접 계산해 보세요. sm은 Padding 위아래 4 + 글자 줄 높이 16 + Stroke 위아래 1 + 1, md는 8 + 20 + 8 + 1 + 1. 44를 넘나요?
<details>
<summary>정답 보기</summary>

sm = 4 + 16 + 4 + 2 = **26**, md = 8 + 20 + 8 + 2 = **38**. 둘 다 **44보다 작아요.** (Inside Stroke도 크기에 들어가서 +2예요 — F04에서 투명 Stroke를 넣은 이유와 같아요.) 데스크톱에서 마우스로 누를 때는 괜찮지만, 휴대폰 손가락에는 작아요.
</details>

### 🎨 Figma 6. 모바일에서 누르기 좋게 고치기
고치는 방법은 두 가지예요.

| 방법 | Figma에서 | 코드에서 (나중에) |
|---|---|---|
| ① 버튼을 키운다 | 모바일 화면의 버튼 인스턴스에 **Add min height** → `44` | `min-height: 44px;` |
| ② 보이는 크기는 두고 누르는 영역만 넓힌다 | 버튼 둘레에 투명 영역을 설명으로 표시 | `padding` 이나 가상 요소로 영역 확장 |

오늘은 ① 로 해요.
1. `list-mobile` 의 카드 8개 안 `담기` 버튼은 **인스턴스 안의 인스턴스**라 하나씩 고치기 어려워요. 그래서 **메인 `ProductCard`** 안의 버튼 인스턴스를 선택해(`size` 는 sm 그대로), H 드롭다운 **Add min height** → `44`. 글자가 버튼 세로 가운데에 오는지 확인합니다(Button은 F04에서 세로 가운데 정렬로 만들었어요). (인스턴스에서 min height가 안 걸리면 화면 버전 차이일 수 있어요. 그럴 땐 강사와 함께 메인 `Button` 의 sm 변형에 걸어 보세요.)
2. `Screens` 의 카드 8장이 모두 바뀌었는지 확인해요(도장의 힘).

> 💡 이렇게 하면 데스크톱 카드의 버튼도 44가 돼요. 데스크톱에서도 큰 버튼은 문제가 없어서 오늘은 하나로 통일해요. "모바일만 크게"는 코드의 미디어쿼리로 할 수 있어요.

---

## 4. 작은 디자인 시스템 페이지

### 개념 이해
디자인 시스템 페이지는 **팀의 사전**이에요. 새로 온 팀원(또는 개발자)이 이 페이지 하나만 보고 "파란색은 `color/primary`, 버튼은 이 컴포넌트, 모바일 버튼은 44 이상"을 알 수 있어야 해요.

### 🎨 Figma 7. 섹션 5개로 정리
`Design System` 페이지(F05에서 만듦)를 아래 순서로 정리해요. 각 섹션은 Vertical 프레임, 맨 위에 섹션 제목(Title).

| 섹션 프레임 | 들어가는 것 | 출처 |
|---|---|---|
| `ds-colors` | 색 견본 8개 (Light / Dark) | F05 기본 과제 |
| `ds-typography` | Title · Body · Label · Caption 견본 + 크기/줄 높이 글자 | F05 |
| `ds-spacing` | 4 · 8 · 16 · 24 크기의 파란 사각형 + 이름(`space/xs` …) + CSS 이름 | 오늘 새로 |
| `ds-components` | Button 변형 8개 인스턴스 표, Tag, ProductCard | F04 |
| `ds-rules` | 브레이크포인트 표(1절), 터치 크기 규칙(3절), 카드는 Fill container | 오늘 |

1. `ds-spacing`: 사각형 4개를 그리고 W·H에 변수 `space/xs`~`space/lg` 를 연결해요(크기 칸에서 `=`). 옆에 글자 `space/md — 16 — --spacing-md`.
2. `ds-rules`: 텍스트로 규칙 3줄을 써요.
   - `640 미만 1열 · 640 이상 2열 · 768 이상 헤더 한 줄 · 1024 이상 3열`
   - `모바일에서 누르는 것은 44 × 44 이상 (iOS 44pt, Android 48dp 권장)`
   - `카드 너비는 Fill container (고정 너비 금지)`
3. 다섯 섹션을 Horizontal(Wrap)로 묶어 `design-system` 프레임에 담아요.

### 🔍 결과 확인
`Design System` 페이지만 보고 **Day 25의 `tokens.css` 를 쓸 수 있을 만큼** 이름·값이 다 있으면 성공! 친구에게 "버튼 높이 규칙이 뭐야?"라고 물어 페이지에서 답을 찾게 해 보세요.

---

## 실습 과제

### 기본 과제
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/basic.md` 할 일 **4개**: 세 화면 Dark 모드 점검, 너비 700 프레임 추가, 상세 화면 모바일 시안, 디자인 시스템 표 채우기.

### 도전 과제
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` — 같은 MY SHOP 목록을 **앱 화면**(iOS 기본 화면 크기)으로 만들고, 아래 탭 바의 탭을 48 이상으로 설계하기.

---

## 완성 모습 — 강사 완성본

**실습 과제를 먼저 해 본 뒤** 펼쳐 비교하세요. 강사가 따라 하기·기본 과제를 마친 모습이에요. 숫자는 `examples/completion-criteria.md` 로 확인해요.

![list-mobile (375 × 812, 위쪽만 보임 — 나머지는 프레임 밖으로 잘림)](examples/images/f06-list-mobile.png)
*list-mobile (375 × 812, 위쪽만 보임 — 나머지는 프레임 밖으로 잘림)*

![list-desktop (1280 × 900, 3열)](examples/images/f06-list-desktop.png)
*list-desktop (1280 × 900, 3열)*

![Screens 페이지 전체 — 위: mobile·tablet·desktop·list-700·detail-mobile·app-list(도전), 아래: Dark 3장](examples/images/f06-screens-all.png)
*Screens 페이지 전체 — 위: mobile·tablet·desktop·list-700·detail-mobile·app-list(도전), 아래: Dark 3장*

![Design System 페이지의 design-system — 섹션 5개](examples/images/f06-design-system.png)
*Design System 페이지의 design-system — 섹션 5개*

![기본 과제 3 — detail-mobile](examples/images/f06-detail-mobile.png)
*기본 과제 3 — detail-mobile*

<details>
<summary>도전 과제 완성 모습 (도전 과제를 해 본 뒤 열기)</summary>

![도전 과제 — app-list (iPhone 16, 탭 바 48 이상, 카드 2열)](examples/images/f06-app-list.png)

*도전 과제 — app-list (iPhone 16, 탭 바 48 이상, 카드 2열)*

</details>

> 🎨 강사 팀의 Figma 파일 **"MY SHOP 완성본 — F01~F07 (강사 예시)"** 에서 직접 열어 볼 수도 있어요(링크는 강사가 알려 줘요). F07까지 끝난 모습이라 오늘 단원보다 **뒤에서 바뀐 부분**(변수 연결 등)이 보일 수 있어요.

> 🧭 **오늘 단원을 다 못 끝냈나요?** 다음 시간(F07)에 뒤처지지 않도록 강사에게 Figma 파일 **"F07 수업 시작용 — F01~F06 완성"** 링크를 받아 이렇게 복제해요. ① 링크로 파일을 연다 ② 왼쪽 위 파일 이름 옆 **⌄** 메뉴 → **Duplicate**(복제. 보기 권한으로 열면 이름이 조금 다를 수 있어요) ③ 복제본이 `261023_uiux디자인과정` 팀의 내 **Drafts**(개인 초안)에 있는지 확인해요. 다른 팀(개인 Starter 팀)에 생겼으면 같은 메뉴 → **Move file…** → `261023_uiux디자인과정` 팀의 Drafts로 옮겨요 ④ 같은 메뉴 **Rename** 으로 이름을 `my-shop-design` 으로. (안 되면 강사가 복제해서 공유해 줘요.) 오늘 단원은 **나중에 꼭 다시** 해 보세요.

---

## 자주 나는 오류
| 증상 | 원인 | 해결 |
|---|---|---|
| 방향 목록에 **Grid** 가 없음 | 화면 버전 차이 | 모바일 Vertical, 넓은 화면 Horizontal + Wrap으로 대신 |
| 카드가 칸을 안 채우고 320으로 남음 | 카드 W가 Fixed | 카드 인스턴스 W를 **Fill container** |
| 태블릿에서 카드가 한 열로 떨어짐 (Wrap 방식) | 카드 W + Gap 합이 안쪽 너비보다 큼 | 안쪽 너비 = 프레임 W − 좌우 Padding 으로 다시 계산 |
| 카드 하나만 버튼 크기가 안 바뀜 | 그 카드에서 버튼을 오버라이드함 | 그 카드 인스턴스 **Reset** |
| `list-tablet` 을 고쳤더니 `list-mobile` 도 바뀜 | 프레임을 컴포넌트로 만들어 인스턴스로 복제함 | 화면 프레임은 컴포넌트로 만들지 말고 `Ctrl + D` 로 복제 |
| Dark로 바꿨는데 화면 일부가 흰색 | 숫자로 직접 넣은 Fill | 변수 연결 (F05) |

## 오늘의 체크리스트
- [ ] `Screens` 에 `list-mobile`(375·1열) · `list-tablet`(768·2열·헤더 한 줄) · `list-desktop`(1280·3열)이 있다
- [ ] 카드 인스턴스가 모두 Fill container 다
- [ ] 버튼 높이를 계산해 44 기준으로 점검하고 고쳤다
- [ ] `Design System` 페이지에 색·글자·간격·컴포넌트·규칙 5개 섹션이 있다

## 다음 시간 예고
지금 화면은 그림이에요. 카드를 눌러도 아무 일이 없죠. F07에서는 **프로토타입**으로 목록 → 상세 → 장바구니가 실제 앱처럼 넘어가게 연결하고, 친구에게 링크를 보내 **사용성 테스트**를 해 봐요. 사람이 실제로 어디서 머뭇거리는지 보는 날이에요.
