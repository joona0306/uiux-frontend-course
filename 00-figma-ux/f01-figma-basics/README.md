# F01. Figma 기초와 Auto Layout

> 📅 과정 22일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> Figma는 디자이너의 **작업대**예요. 오늘은 작업대 위에 종이(프레임)를 깔고, 도형·글자를 올리고, **Auto Layout** 으로 상품 카드를 만들어요.
> Auto Layout은 W10·W11에서 배운 CSS **flex** 를 마우스로 하는 거예요. flex를 아는 여러분은 이미 반쯤 알고 있어요.

> 🎨 **오늘의 약속**: 완성 그림을 보고 비슷하게 그리지 말고, **단계를 하나씩 직접 눌러 보세요.** 숫자를 직접 넣고, 결과를 보고, 왜 그런지 생각하는 과정이 공부입니다.
> 막히면 `examples/completion-criteria.md` 의 완성 기준표와 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] Education 팀 안에 수업 파일 `my-shop-design` 을 만들고, 페이지·프레임·레이어를 이름 붙여 정리할 수 있다.
- [ ] 도형·텍스트·이미지를 넣고 정렬할 수 있다.
- [ ] Auto Layout의 방향·Gap·Padding·Hug/Fill/Fixed를 CSS flex 속성과 짝지어 설명하고, 상품 카드를 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| Figma (피그마) | 웹 브라우저나 데스크톱 앱에서 쓰는 화면 디자인 도구. 여러 사람이 한 파일을 같이 고칠 수 있다 |
| Education 플랜 (에듀케이션) | 교육용 Figma 요금제. 유료 Professional 등급 기능을 무료로 쓴다. 우리 과정은 **기관이 명단을 제출해** 인증한다 |
| 팀 (Team) | 파일을 모아 두는 공간. 요금제(플랜)는 **팀마다 따로** 적용된다 |
| 파일 (File) | Figma 작업 하나. 엑셀 파일 하나와 비슷하다 |
| 페이지 (Page) | 파일 안의 큰 칸막이. 엑셀의 시트(Sheet)와 비슷하다 |
| 캔버스 (Canvas) | 끝없이 넓은 작업판. 가운데 회색 영역 |
| 프레임 (Frame) | 캔버스 위의 **종이 한 장**(화면 하나, 카드 하나). HTML의 `<div>` 와 비슷하다 |
| 레이어 (Layer) | 캔버스에 올린 것 하나하나(도형, 글자, 프레임). 왼쪽 **Layers** 패널에 목록으로 보인다 |
| 그룹 (Group) | 여러 레이어를 그냥 묶은 것. 자기 크기·배경·Auto Layout이 없다 |
| Auto Layout (오토 레이아웃) | 프레임 안의 레이어를 **자동으로 줄 세우는** 기능. CSS flex와 같은 생각 |
| Gap (갭) | 줄 선 레이어 **사이** 간격. CSS `gap` |
| Padding (패딩) | 프레임 **안쪽 여백**. CSS `padding` |
| Hug contents (허그) | 내용만큼만 크기를 갖는다("내용을 껴안는다") |
| Fill container (필) | 부모 프레임의 남는 공간을 꽉 채운다 |
| Fixed (픽스드) | 내가 정한 숫자 크기로 고정한다 |
| 오른쪽 사이드바 | 선택한 레이어의 속성(크기, 색, Auto Layout 등)을 보고 고치는 곳. 공식 도움말은 "right sidebar" 라고 부른다 |
| Fill (필, 채우기) | 레이어 안을 칠하는 색·이미지. CSS `background` |
| Stroke (스트로크, 테두리) | 레이어 둘레의 선. CSS `border` |
| Corner radius (코너 래디어스, 모서리) | 모서리를 둥글게 하는 값. CSS `border-radius` |
| 정렬 상자 (alignment box) | Auto Layout 영역의 9칸짜리 상자. 누른 칸 쪽으로 자식들이 모인다. CSS `justify-content` + `align-items` |
| Assets (에셋) 탭 | 왼쪽 Layers 옆 탭. 컴포넌트(F04) 같은 재사용 부품 목록 |

---

## 준비하기

### A. Education 팀 확인하기
이 수업은 **Figma Education 플랜**으로 진행해요. 교육 인증은 기관이 훈련생 명단을 Figma에 제출해서 처리하니, 여러분이 따로 신청할 것은 없어요. 다만 플랜은 **팀마다 따로** 적용돼서, 파일을 **Education 팀 안에** 만들어야 Dev Mode·변수 모드 같은 기능을 쓸 수 있어요.

1. 브라우저에서 figma.com 에 로그인합니다(데스크톱 앱을 써도 돼요).
2. 홈 화면 왼쪽에서 **강사가 알려 준 Education 팀** 을 누릅니다. 팀이 안 보이면 강사에게 알리세요(초대 메일을 아직 안 받은 경우가 많아요).

### B. 수업 파일 만들기 — 앞으로 계속 쓸 파일이에요
1. Education 팀 화면에서 새 **Design** 파일을 만듭니다. (버튼 이름과 위치는 Figma 화면 버전에 따라 다를 수 있어요.)
2. 왼쪽 위 파일 이름을 더블클릭해 `my-shop-design` 으로 바꾸고 Enter.
3. 왼쪽 **Pages** 목록에서 지금 페이지(`Page 1`)를 더블클릭해 `F01 연습` 으로 바꿉니다.

> 💡 이 파일 **하나**를 F01부터 F08, 그리고 나중에 Day 25·26(Figma → 코드)까지 계속 씁니다. 회차마다 페이지만 늘어나요.

| 페이지 이름 | 만드는 회차 | 들어가는 것 |
|---|---|---|
| `F01 연습` | F01 (오늘) | 도형·정렬 연습, 첫 상품 카드 |
| `F03 와이어프레임` | F03 | 사이트맵, 유저 플로우, 와이어프레임 3크기 |
| `Components` | F04 | Button, ProductCard, 아이콘 **원본(메인 컴포넌트)** |
| `Design System` | F05·F06 | 색·글자·간격 견본, 컴포넌트 정리 |
| `Screens` | F06 | 반응형 상품 목록 화면 (Mobile·Tablet·Desktop) |
| `Prototype` | F07 | 목록 → 상세 → 장바구니 프로토타입 |
| `F08 AI 실험` | F08 | AI 도구로 만든 것과 검증 기록 |

### C. 화면 둘러보기 (1분)
| 위치 | 이름 | 하는 일 |
|---|---|---|
| 왼쪽 | **Pages**, **Layers** | 페이지 목록, 레이어 목록 |
| 가운데 | 캔버스 | 실제로 그리는 곳 |
| 아래쪽(또는 위쪽) | 도구 막대(toolbar) | 프레임·도형·글자 도구 |
| 오른쪽 | 오른쪽 사이드바 | 선택한 것의 속성. **Design** / **Prototype** 탭이 있다 |

캔버스 이동: `Space` 를 누른 채 끌기. 확대·축소: `Ctrl`(Mac은 `⌘`) + 마우스 휠. 전체 보기: `Shift + 1`.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 프레임 — 종이 한 장 깔기

### 개념 이해
캔버스는 끝없는 책상이고, **프레임은 그 위에 놓는 종이**예요. 화면 하나, 카드 하나가 모두 프레임이에요. HTML로 치면 `<div>` 처럼 다른 것을 **안에 담는 상자**예요.

| Figma | HTML/CSS |
|---|---|
| 프레임 | `<div>` 같은 상자 |
| 프레임 안의 레이어 | 상자 안의 자식 요소 |
| 프레임 W·H | `width`·`height` |
| 프레임 Fill(채우기) | `background` |

### 🎨 Figma 1. 프레임 만들기
1. 도구 막대에서 **Frame** 도구를 고르거나 `F` 를 누릅니다. (공식 도움말: 단축키 `F` 또는 `A`)
2. 오른쪽 사이드바에 기기 크기 목록(**Phone**, **Tablet**, **Desktop** …)이 보여요. 오늘은 고르지 말고, 캔버스에 **마우스로 끌어서** 아무 크기의 사각형을 그립니다.
3. 오른쪽 사이드바 위쪽 **W** 칸에 `400`, **H** 칸에 `300` 을 넣고 Enter.
4. 왼쪽 Layers 패널에서 `Frame 1` 을 더블클릭해 `practice` 로 바꿉니다.

### 🔍 결과 확인
캔버스에 흰 사각형이 생기고, 왼쪽 위에 작은 글씨로 `practice` 가 보이면 성공! Layers 패널에도 `practice` 가 보여요.

### 🔧 바꿔보기
`practice` 를 선택한 채로 W 칸의 `400` 을 `600` 으로 바꿔 보세요. 오른쪽으로만 넓어져요. 확인했으면 `400` 으로 되돌려 두세요.

---

## 2. 도형·텍스트·이미지 넣기

### 🎨 Figma 2. 도형과 글자
1. **Rectangle**(사각형) 도구 `R` → `practice` 프레임 **안에** 끌어서 사각형을 그립니다.
2. 오른쪽 사이드바 **Fill** 의 색 칸(`D9D9D9` 같은 글자)을 클릭하고 `2563EB` 를 넣고 Enter. 파란 사각형이 돼요.
3. **Ellipse**(원) 도구 `O` → `practice` 프레임 **안에서** `Shift` 를 누른 채 끌면 **정원**이 그려져요.
4. **Text**(글자) 도구 `T` → `practice` 프레임 **안을** 한 번 클릭하고 `MY SHOP` 을 칩니다. 다 쓰면 `Esc`.

### 🎨 Figma 3. 이미지 넣기
1. 강의 자료 폴더 `docs/shared/images/shirt.jpg` 를 파일 탐색기에서 찾습니다.
2. 그 파일을 Figma 캔버스의 `practice` 프레임 위로 **끌어다 놓습니다.** 이미지가 채워진 사각형이 생겨요.
3. Layers 패널에서 새로 생긴 레이어 이름을 `shirt` 로 바꿉니다.

> 💡 이미지는 **반드시 `docs/shared/images/` 의 그림**만 써요. 인터넷에서 아무 사진이나 가져오면 저작권 문제가 생길 수 있어요(F08에서 자세히).

### 🤔 예상해 보기
`practice` 프레임을 마우스로 끌어 옮기면, 안에 넣은 사각형·원·글자·이미지는 어떻게 될까요? 먼저 적어 보고 옮겨 보세요.
<details>
<summary>정답 보기</summary>

**같이 움직여요.** 프레임 안에 넣은 레이어는 프레임의 자식이라서, 부모(프레임)를 옮기면 따라와요. HTML에서 `<div>` 를 옮기면 안의 요소도 같이 움직이는 것과 같아요. 프레임 **밖**에 그린 도형은 따라오지 않아요.
</details>

---

## 3. 레이어 — 이름 붙이고 묶기

### 개념 이해
레이어 이름은 **디자인의 변수 이름**이에요. `Rectangle 12` 같은 이름이 가득한 파일은 남이 열었을 때(특히 개발자가) 무엇이 무엇인지 알 수 없어요. 그래서 **만들자마자 이름을 붙이는 습관**을 들입니다.

| 묶는 방법 | 단축키 (Mac은 `Ctrl` 대신 `⌘`) | 특징 |
|---|---|---|
| Group (그룹) | `Ctrl + G` | 그냥 묶기만. 배경·Auto Layout 없음 |
| Frame selection (프레임으로 감싸기) | `Ctrl + Alt + G` | 프레임이 생겨 배경·모서리·Auto Layout을 줄 수 있음 |
| Add auto layout | `Shift + A` | 프레임으로 감싸면서 **Auto Layout까지** 켬 |

### 🎨 Figma 4. 이름 붙이고 묶기
1. 파란 사각형 이름을 `blue-box`, 원은 `circle`, 글자는 Figma가 글자 내용을 이름으로 쓰니 그대로 둡니다.
2. `blue-box` 와 `circle` 을 함께 선택(`Shift` + 클릭) → `Ctrl + G`. Layers 패널에 `Group 1` 이 생기고 두 레이어가 안에 들어가요. 이름을 `shapes` 로 바꿉니다.
3. Layers 패널에서 `shapes` 를 끌어 `MY SHOP` 글자 **위**로 옮겨 보세요. 목록에서 **위에 있는 레이어가 화면에서도 앞(위)** 에 그려져요.

### 🔍 결과 확인
Layers 패널이 아래처럼 보이면 성공! (순서는 달라도 괜찮아요.)
```
practice
├─ shapes
│  ├─ circle
│  └─ blue-box
├─ MY SHOP
└─ shirt
```

---

## 4. 정렬 — 줄 맞추기

### 🎨 Figma 5. 정렬 버튼 쓰기
1. `MY SHOP` 글자와 `shirt` 이미지를 함께 선택합니다.
2. 오른쪽 사이드바 맨 위에 있는 **정렬 버튼들**(왼쪽 맞춤, 가운데 맞춤, 오른쪽 맞춤, 위 맞춤 …) 중 **왼쪽 맞춤**을 누릅니다. (버튼 모양과 위치는 화면 버전에 따라 다를 수 있어요. 마우스를 올리면 이름이 나와요.)
3. 둘의 왼쪽 끝이 똑같이 맞춰져요.
4. 레이어 하나만 선택하고 가운데 맞춤을 누르면, **부모 프레임 기준**으로 가운데에 와요.

### 💡 왜 Auto Layout이 필요할까?
정렬 버튼은 **한 번만** 맞춰 줘요. 글자가 길어지거나 레이어를 하나 더 넣으면 다시 손으로 맞춰야 하죠. CSS에서 `position` 으로 하나하나 자리를 정하는 것보다 flex로 줄 세우는 게 편했던 것처럼, Figma에서는 **Auto Layout** 이 그 일을 해요.

---

## 5. Auto Layout = 마우스로 하는 flex

### 개념 이해 — 오늘의 핵심 표
W10·W11에서 배운 flex를 떠올리며 읽어 보세요. 왼쪽이 Figma 화면에 보이는 이름(공식 도움말 표기), 오른쪽이 CSS예요.

| Figma Auto Layout | CSS (flex) |
|---|---|
| **Add auto layout** (`Shift + A`) | `display: flex;` |
| 방향 **Horizontal** (→) | `flex-direction: row;` |
| 방향 **Vertical** (↓) | `flex-direction: column;` |
| **Wrap** (Horizontal·Vertical에서만) | `flex-wrap: wrap;` |
| **Gap** 16 | `gap: 16px;` |
| Gap **Auto** (Between) | `justify-content: space-between;` |
| **Padding** 24 | `padding: 24px;` |
| 정렬 상자 (alignment box, 9칸) | 주축 `justify-content` + 교차축 `align-items` |
| 자식 **Fixed width** 320 | `width: 320px;` |
| 자식 **Hug contents** | 크기를 쓰지 않음 (내용만큼) |
| 자식 **Fill container** | 부모와 같은 방향이면 `flex: 1;`, 수직 방향이면 `align-self: stretch;` |

> 💡 Figma의 Padding은 **크기 안에 들어가요**(CSS `box-sizing: border-box;` 와 같아요). W 320인 카드에 Padding 24를 주면, 안쪽 내용 자리는 320 − 24 − 24 = 272가 돼요.

### 오늘 만들 카드
```
┌──────────────────────────────┐  ← ProductCard (Vertical, W 320 Fixed, H Hug, Padding 24, Gap 16)
│ ┌──────────────────────────┐ │
│ │        (상품 사진)        │ │  ← image  (W Fill, H 160 Fixed, 모서리 8)
│ └──────────────────────────┘ │
│ ( 상의 )                      │  ← tag    (Horizontal, Hug, Padding 위아래 4·좌우 8, 모서리 9999)
│ 린넨 셔츠                      │  ← 20 Bold
│ 39,000원              [ 담기 ] │  ← footer (Horizontal, W Fill, Gap 8, 세로 가운데)
└──────────────────────────────┘
```
색과 숫자는 아래 값을 **그대로** 씁니다. F05에서 이 값들에 `color/primary` 같은 이름(변수)을 붙이고, 나중에 Day 25에서 같은 이름으로 코드에 옮겨요.

| 쓰는 곳 | 값 |
|---|---|
| 파란색 (버튼 배경, 태그 글자) | `2563EB` |
| 연한 파란색 (태그 배경) | `EFF6FF` |
| 흰색 (버튼 글자, 카드 배경) | `FFFFFF` |
| 진한 글자 (이름, 가격) | `111827` |
| 회색 배경 (사진 자리) | `F3F4F6` |
| 카드 테두리 | `E5E7EB` |
| 간격 | 4 · 8 · 16 · 24 |
| 모서리 | 8 · 16 · 9999 |

### 🎨 Figma 6. 카드 틀 만들기
1. `practice` 프레임 오른쪽 빈 캔버스에 Frame 도구(`F`)로 아무 크기나 그리고, 이름을 `ProductCard` 로 바꿉니다.
2. 선택한 채로 `Shift + A`. 오른쪽 사이드바에 **Auto layout** 영역이 생겨요. (사이드바의 **Add auto layout** 버튼과 같아요.)
3. 방향을 **Vertical**(↓) 로 고릅니다.
4. **W** 칸 옆 크기 드롭다운을 **Fixed width** 로 두고 W `320`, **H** 쪽 드롭다운은 **Hug contents** 로 합니다.
5. **Gap** 칸에 `16`, **Padding** 칸에 `24` 를 넣습니다. (Padding 칸이 가로·세로로 나뉘어 있으면 둘 다 `24`.)
6. Fill `FFFFFF`, **Stroke** 의 `+` 를 눌러 테두리를 추가하고 색 `E5E7EB`, 두께 `1`. 모서리(Corner radius) `16`.

### 🔍 결과 확인
안에 아무것도 없어서 카드가 납작해 보여요(높이가 Hug라서 Padding만큼만). 정상이에요!

### 🎨 Figma 7. 사진 자리와 태그 넣기
1. Layers 패널에서 아까 넣은 `shirt` 이미지를 끌어 `ProductCard` **안**으로 넣습니다. 이름을 `image` 로 바꿔요.
2. `image` 를 선택하고 W 드롭다운을 **Fill container**, H는 **Fixed height** `160`, 모서리 `8`.
3. Text 도구로 카드 아무 데나 `상의` 를 쓰고, `Esc` 로 나온 뒤 `Shift + A`. 글자를 감싼 작은 프레임이 생겨요. 이름을 `tag` 로.
4. `tag` 설정: 방향 Horizontal, W·H 모두 **Hug contents**, Padding 위아래 `4`·좌우 `8`, Fill `EFF6FF`, 모서리 `9999`. 안의 글자는 크기 `12`, 굵기 Bold, 색 `2563EB`.
5. `tag` 를 끌어 `ProductCard` 안 `image` 아래로 넣습니다.

### 🤔 예상해 보기
지금 카드(Vertical) 안의 `tag` 는 Hug인데, 가로로 꽉 찰까요, 글자만큼일까요? 먼저 적어 보세요.
<details>
<summary>정답 보기</summary>

**글자만큼**이에요. Figma에서는 자식이 Hug면 Vertical 부모 안에서도 내용만큼만 차지해요.
⚠️ 그런데 CSS에서는 달라요! `flex-direction: column` 부모의 자식은 기본으로 **가로를 꽉 채워요**(`align-items: stretch` 가 기본값). 그래서 나중에 코드로 옮길 때 태그에는 `align-self: flex-start;` 를 따로 써야 Hug처럼 보여요. Day 25에서 다시 나와요.
</details>

### 🎨 Figma 8. 이름과 가격 줄 만들기
1. 텍스트 `린넨 셔츠` 를 쓰고 글꼴 **Noto Sans KR**, 굵기 **Bold**, 크기 `20`, 줄 높이 `28`, 색 `111827`. `ProductCard` 안 `tag` 아래로 넣어요.
2. 텍스트 `39,000원`(같은 글자 설정)과 텍스트 `담기` 를 만듭니다.
3. `담기` 를 선택 → `Shift + A` → 이름 `button`: Horizontal, Hug, Padding 위아래 `8`·좌우 `16`, Fill `2563EB`, 모서리 `8`. 글자는 크기 `14`, Bold, 줄 높이 `20`, 색 `FFFFFF`.
4. `39,000원` 과 `button` 을 함께 선택 → `Shift + A` → 이름 `footer`: 방향 **Horizontal**, Gap `8`, 정렬 상자에서 **세로 가운데**(가운데 줄 칸).
5. `footer` 를 `ProductCard` 안 맨 아래로 넣고, W를 **Fill container** 로.
6. `39,000원` 을 선택해 W를 **Fill container** 로. 버튼이 오른쪽 끝으로 밀려나요.

> 💡 글꼴 목록에 **Noto Sans KR** 이 없으면 비슷한 고딕(예: 시스템 기본 고딕)으로 해도 실습엔 문제없어요. F05에서 글자 스타일을 만들 때 다시 맞춰요.

### 🔍 결과 확인
위 "오늘 만들 카드" 그림과 같으면 성공! Layers 패널 순서가 `image → tag → 린넨 셔츠 → footer` 인지 확인하세요. **Auto Layout은 Layers 순서대로** 쌓여요(순서가 다르면 끌어서 바꾸세요).

### 🤔 예상해 보기 (두 번째)
`footer` 안의 `39,000원` 을 **Hug contents** 로 바꾸면 버튼은 어디로 갈까요?
<details>
<summary>정답 보기</summary>

가격 **바로 오른쪽**(Gap 8만큼 떨어져)에 붙어요. Fill일 때는 가격이 남는 공간을 다 차지해서 버튼을 끝으로 밀어냈던 거예요. CSS로 치면 가격에 `flex: 1;` 을 줬다가 뺀 것과 같아요. 확인했으면 **Fill container** 로 돌려 두세요.
</details>

### 💥 일부러 틀려 보기 — "Fill container가 없어요!"
1. `practice` 프레임 안의 `MY SHOP` 글자를 선택하고, W 드롭다운을 열어 보세요.
2. **Fill container** 가 목록에 없을 거예요.
3. 왜일까요? `practice` 프레임에는 **Auto Layout이 없기** 때문이에요. Fill container는 "부모의 남는 공간을 채워라"라는 뜻이라 **부모가 Auto Layout일 때만** 나와요. CSS에서도 `flex: 1` 은 부모가 `display: flex` 일 때만 의미가 있죠.
4. 반대로 `ProductCard` 안의 `린넨 셔츠` 를 선택해 같은 드롭다운을 열어 보면 Fill container가 있어요.

### 🔧 바꿔보기
1. `ProductCard` 를 선택하고 Gap `16` 을 `24` 로 바꿔 보세요. 사진·태그·이름·가격 줄 사이가 **한꺼번에** 넓어져요. CSS `gap` 하나를 고친 것과 같아요. 확인 후 `16` 으로.
2. `린넨 셔츠` 글자를 `린넨 셔츠 (여름 한정 특가 상품)` 처럼 길게 고쳐 보세요. 카드 높이가 **저절로** 늘어나면 Hug가 잘 된 거예요. 확인 후 되돌리기.

---

## 실습 과제

### 기본 과제 — 상품 카드 하나 더
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/basic.md` 를 열고 할 일 4개를 차례로 하세요. 오늘 만든 `ProductCard` 를 복제(`Ctrl + D`)해 **와이드 데님**(하의, 59,000원, `denim.jpg`) 카드를 만들고, 두 카드를 Auto Layout으로 나란히 놓는 과제예요.

### 도전 과제 — MY SHOP 헤더
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` — `product-app-markup.html` 의 헤더(로고 + 검색창)와 카테고리 버튼 줄을 Auto Layout으로 만들어 보세요. 힌트만 있어요.

---

## 완성 모습 — 강사 완성본

**실습 과제를 먼저 해 본 뒤** 펼쳐 비교하세요. 강사가 따라 하기·기본 과제를 마친 모습이에요. 숫자는 `examples/completion-criteria.md` 로 확인해요.

![practice 프레임 — 도형·글자·그룹](examples/images/f01-practice.png)
*practice 프레임 — 도형·글자·그룹*

![기본 과제 product-row — 카드 두 장 (F3F4F6 바탕, Gap 24)](examples/images/f01-product-row.png)
*기본 과제 product-row — 카드 두 장 (F3F4F6 바탕, Gap 24)*

<details>
<summary>도전 과제 완성 모습 (도전 과제를 해 본 뒤 열기)</summary>

![도전 과제 page-top — 헤더·카테고리 버튼·상품 수](examples/images/f01-page-top.png)

*도전 과제 page-top — 헤더·카테고리 버튼·상품 수*

</details>

> 🎨 강사 팀의 Figma 파일 **"MY SHOP 완성본 — F01~F07 (강사 예시)"** 에서 직접 열어 볼 수도 있어요(링크는 강사가 알려 줘요). F07까지 끝난 모습이라 오늘 단원보다 **뒤에서 바뀐 부분**(변수 연결 등)이 보일 수 있어요.

---

## 자주 나는 오류
| 증상 | 원인 | 해결 |
|---|---|---|
| 새 파일에서 Dev Mode(`Shift + D`)를 누르니 업그레이드 안내가 나옴 | 파일이 Education 팀(`261023_uiux디자인과정`)이 아니라 **다른 팀**(가입할 때 생긴 개인 Starter 팀)의 Drafts에 있음 | 파일 이름 옆 **⌄** 메뉴 → **Move file…** → Education 팀의 Drafts(또는 폴더)로 옮기거나, Education 팀 안에서 새로 만들기. 그래도 안 되면 강사에게 |
| W 드롭다운에 **Fill container** 가 없음 | 부모 프레임에 Auto Layout이 없음 | 부모를 선택해 `Shift + A` |
| 레이어를 카드 안으로 넣었는데 맨 아래가 아닌 엉뚱한 자리로 감 | Auto Layout은 Layers 순서대로 쌓음 | Layers 패널에서 끌어서 순서 바꾸기 |
| `Shift + A` 를 눌렀더니 카드가 아니라 글자 하나만 감싸짐 | 글자를 선택한 상태였음 | 감쌀 레이어들을 **모두** 선택한 뒤 누르기. 잘못 감쌌으면 `Ctrl + Z` |
| 카드 높이가 늘어나지 않고 글자가 잘림 | 카드 H가 **Fixed** | H 드롭다운을 **Hug contents** 로 |
| 이미지가 찌그러져 보임 | 이미지 채우기 방식이 늘이기로 바뀜 | Fill 의 이미지 칸을 눌러 채우기 방식을 **Fill** 로 (이름은 화면 버전에 따라 다를 수 있어요) |

## 오늘의 체크리스트
- [ ] Education 팀 안에 `my-shop-design` 파일이 있고, 첫 페이지 이름이 `F01 연습` 이다
- [ ] 레이어 이름을 바꾸고, Group과 프레임(Auto Layout)의 차이를 말할 수 있다
- [ ] 정렬 버튼으로 레이어를 맞출 수 있다
- [ ] Auto Layout 표를 보지 않고 Gap·Padding·Hug·Fill·Fixed를 CSS로 말할 수 있다
- [ ] `ProductCard` 가 완성 기준표와 같다

## 다음 시간 예고
F02에서는 Figma를 잠깐 내려놓고 **"무엇을 만들어야 하는지"** 부터 찾아요. 실제 쇼핑 서비스를 분석하고, 사람들에게 질문하고(인터뷰·설문), 문제를 한 문장으로 정리합니다. 좋은 화면은 좋은 질문에서 시작돼요.
