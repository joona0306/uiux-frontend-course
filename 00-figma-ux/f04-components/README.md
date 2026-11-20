# F04. 컴포넌트와 Variants

> 📅 과정 49~50일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 73분 · 훈련생 실습 총 327분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 컴포넌트는 **도장**이에요. 도장(원본)을 한 번 새겨 두면 몇 번이고 찍을 수 있고, 도장을 고치면 찍어 둔 것까지 **전부** 바뀌어요.
> 오늘은 MY SHOP의 `Button`(8가지 모양)과 `ProductCard` 를 컴포넌트로 만들어, 앞으로 모든 화면에서 찍어 씁니다.

> 🎨 **오늘의 약속**: 단계를 하나씩 직접 눌러 만드세요. 특히 **이름**(레이어 이름, 속성 이름)은 글자 하나까지 똑같이 쳐요. 이 이름이 나중에 코드(React props)의 이름이 돼요.
> 막히면 `examples/completion-criteria.md` 의 완성 기준표와 한 줄씩 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 메인 컴포넌트와 인스턴스의 관계를 설명하고, 인스턴스를 오버라이드·초기화할 수 있다.
- [ ] Button 8가지 모양을 Variants(`variant`·`size`·`disabled`)로 묶을 수 있다.
- [ ] Text·Boolean·Instance swap 속성을 만들어 인스턴스에서 바꿀 수 있게 할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 컴포넌트 (Component) | 다시 쓰려고 만든 디자인 원본. 도장 |
| 메인 컴포넌트 (Main component) | 원본 도장. 고치면 모든 인스턴스가 바뀐다. 아이콘이 ◆ 모양 |
| 인스턴스 (Instance) | 도장을 찍은 것(복사본). 원본과 연결되어 있다. 아이콘이 ◇ 모양 |
| 오버라이드 (Override) | 인스턴스에서 **일부만** 바꾼 것(글자, 색, 이미지). 원본과의 연결은 유지된다 |
| 초기화 (Reset) | 오버라이드를 지우고 원본과 똑같이 되돌리기 |
| 분리 (Detach instance) | 인스턴스와 원본의 연결을 **끊기**. 이후 원본을 고쳐도 안 바뀐다 |
| Variant (배리언트) | 한 컴포넌트의 여러 모양(예: primary / secondary) |
| 컴포넌트 세트 (Component set) | 여러 Variant를 하나로 묶은 보라색 점선 상자 |
| 컴포넌트 속성 (Component property) | 인스턴스에서 바꿀 수 있게 **열어 둔 손잡이**. 공식 도움말 기준 Variant·Text·Boolean·Instance swap·Slot 다섯 종류. 오늘은 Slot을 빼고 넷 |
| Text 속성 | 글자를 바꾸는 손잡이 |
| Boolean 속성 (불리언) | 레이어를 **보이기/숨기기** 하는 켜고 끄는 스위치 (참/거짓) |
| Instance swap 속성 (인스턴스 스왑) | 안에 든 인스턴스를 **다른 컴포넌트로 바꿔 끼우는** 손잡이 (예: 아이콘 바꾸기) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 14분 · 훈련생 실습 총 5분 (합계 19분)

⏱ 바로 아래 본문 — 강사 설명 2분 · 훈련생 실습 5분

1. `my-shop-design` 파일(Education 팀)을 엽니다.
2. **Pages** 옆 **+** 로 페이지를 추가하고 이름을 `Components` 로 바꿉니다. 여기가 **원본(메인 컴포넌트)을 모아 두는 곳**이에요. 앞으로 다른 페이지에서는 여기 원본의 인스턴스만 가져다 써요.
3. `F01 연습` 페이지의 `ProductCard` 를 선택해 복사(`Ctrl + C`)하고, `Components` 페이지에 붙여 넣습니다(`Ctrl + V`). 4절에서 써요.

### 오늘 쓰는 값 (F01과 같은 값)

⏱ 강사 설명 12분

F05에서 이 숫자들에 `color/primary` 같은 이름(변수)을 붙일 거예요. 오늘은 숫자를 직접 넣어요.

| 쓰는 곳 | 값 | F05에서 붙일 이름 |
|---|---|---|
| 파란색 | `2563EB` | `color/primary` |
| 흰색 (버튼 글자) | `FFFFFF` | `color/on-primary` |
| 흰색 (카드·보조 버튼 배경) | `FFFFFF` | `color/surface` |
| 간격 4 · 8 · 16 · 24 | | `space/xs` · `sm` · `md` · `lg` |
| 모서리 8 | | `radius/md` |
| 글자 14/20 Bold | | 텍스트 스타일 `Label` |
| 글자 12/16 Bold | | 텍스트 스타일 `Caption` |

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 컴포넌트와 인스턴스

> ⏱ [첫날 1~2교시] 강사 설명 총 7분 · 훈련생 실습 총 29분 (합계 36분)

### 개념 이해

⏱ 강사 설명 7분

| Figma | 비유 | 코드 (나중에 배울 것) |
|---|---|---|
| 메인 컴포넌트 | 도장 | React 컴포넌트 함수 (`function Button`) |
| 인스턴스 | 찍은 자국 | `<Button />` 한 번 쓴 것 |
| 오버라이드 | 찍은 뒤 일부 색칠 | props로 값 넘기기 |

### 🎨 Figma 1. 아이콘 컴포넌트 두 개

⏱ 훈련생 실습 9분

버튼 안에 넣을 작은 아이콘부터 만들어요. (아이콘도 컴포넌트여야 3절에서 바꿔 끼울 수 있어요.)
1. `Components` 페이지 왼쪽 위에 Frame 도구(`F`)로 프레임을 그리고 W `16`, H `16`, Fill 은 지웁니다(Fill 줄 오른쪽 `−`).
2. 안에 텍스트 `+` 를 쓰고 크기 `14`, Bold, 색 `FFFFFF`. 프레임 안 가운데에 오도록 정렬 버튼으로 가운데 맞춤. 글자 레이어 이름을 `glyph` 로 바꿉니다(두 아이콘의 안쪽 이름을 같게 두면, 아이콘을 바꿔 끼울 때 글자 색 같은 오버라이드가 유지되기 쉬워요).
3. 프레임을 선택하고 컴포넌트로 만듭니다: 오른쪽 사이드바 **Create component**, 또는 `Ctrl + Alt + K` (Mac은 `Option + ⌘ + K`).
4. 레이어 이름을 `icon/plus` 로 바꿉니다.
5. `icon/plus` 를 `Ctrl + D` 로 복제 → 이름 `icon/heart`, 안의 글자를 `♥` 로.

### 🔍 결과 확인

⏱ 훈련생 실습 4분

Layers 패널에서 두 레이어 앞에 **◆(컴포넌트) 아이콘**이 보이고, 캔버스 이름표가 보라색이면 성공!

### 🎨 Figma 2. 첫 번째 버튼

⏱ 훈련생 실습 10분

1. 빈 곳에 텍스트 `버튼` 을 쓰고, 왼쪽 **Assets** 탭(Layers 옆)에서 `icon/plus` 를 끌어다 `버튼` 글자 **왼쪽**에 놓습니다. 이게 첫 **인스턴스**예요.
2. `icon/plus` 인스턴스와 `버튼` 글자를 함께 선택 → `Shift + A`. 방향 **Horizontal**, Gap `4`, 정렬 상자에서 **세로 가운데**.
3. 이 프레임을 primary · md 모양으로: W·H **Hug contents**, Padding 위아래 `8`·좌우 `16`, Fill `2563EB`, 모서리 `8`. 글자 14 / 줄 높이 20 / Bold / `FFFFFF`.
4. **Stroke** `+` → 색 `2563EB`, 두께 `1`, 그리고 Stroke 색 칸 옆 **불투명도를 `0%`** 로 (투명 테두리).
   > 💡 왜 안 보이는 테두리를 넣을까요? Figma Auto Layout은 기본 설정에서 **안쪽(Inside) Stroke 두께도 크기에 넣어 계산해요**(공식 도움말 "Strokes in layout"). 곧 만들 secondary 버튼에만 테두리 1을 주면 secondary가 2px씩 커져요. 그래서 primary에도 투명한 테두리를 줘서 **크기를 맞춰요.** CSS `border: 1px solid transparent` 와 같은 생각이에요.
5. **Create component**(`Ctrl + Alt + K`) → 레이어 이름을 `Button/primary/md/false` 로. (슬래시 `/` 로 나눈 칸이 나중에 속성 값이 돼요.)

### 🔧 바꿔보기 — 도장의 힘

⏱ 훈련생 실습 6분

1. Assets 탭에서 `Button/primary/md/false` 를 캔버스로 2번 끌어다 놓으세요(인스턴스 2개).
2. **메인 컴포넌트**의 모서리를 `8` → `16` 으로 바꿔 보세요. 인스턴스 2개도 **동시에** 둥글어져요.
3. 확인했으면 메인 컴포넌트 모서리를 `8` 로 되돌리고, 인스턴스 2개는 지우세요.

---

## 2. Variants — 8가지 모양을 한 묶음으로

> ⏱ [첫날 2~3교시] 강사 설명 총 13분 · 훈련생 실습 총 34분 (합계 47분)

### 개념 이해

⏱ 강사 설명 13분

버튼에는 속성 3개, 각각 2가지 값이 있어서 **2 × 2 × 2 = 8가지** 모양이 나와요.

| 속성 | 값 |
|---|---|
| `variant` | `primary` / `secondary` |
| `size` | `md` / `sm` |
| `disabled` | `false` / `true` |

| 모양 | 값 |
|---|---|
| primary | Fill `2563EB`, Stroke 1 `2563EB` 불투명도 **0%**, 글자·아이콘 `FFFFFF` |
| secondary | Fill `FFFFFF`, Stroke 1 `2563EB` 불투명도 **100%**, 글자·아이콘 `2563EB` |
| md | Padding 위아래 `8`·좌우 `16`, 글자 14/20 Bold |
| sm | Padding 위아래 `4`·좌우 `8`, 글자 12/16 Bold |
| disabled = true | 버튼 프레임의 레이어 Opacity(불투명도) **40%** |

### 🎨 Figma 3. 나머지 7개 만들기

⏱ 훈련생 실습 9분

1. `Button/primary/md/false` 를 선택하고 `Ctrl + D` → 새 이름 `Button/secondary/md/false` → 위 표대로 secondary 모양으로 (Fill, Stroke 불투명도 100%, 글자 색, **아이콘 인스턴스 안의 글자 색**도 `2563EB`).
2. 두 개를 함께 선택해 `Ctrl + D` → 복제된 두 개 이름 끝을 `…/sm/false` 로, Padding과 글자를 sm 값으로.
3. 지금까지 4개를 모두 선택해 `Ctrl + D` → 복제된 4개 이름 끝을 `…/true` 로, 오른쪽 사이드바 **Appearance** 의 Opacity를 `40%` 로.
4. Layers 패널에서 8개 이름이 모두 `Button/○/○/○` 처럼 **슬래시 3개**인지 확인합니다.

### 🎨 Figma 4. Variants로 묶고 속성 이름 정하기

⏱ 훈련생 실습 9분

1. 8개 컴포넌트를 모두 선택 → 오른쪽 사이드바 **Combine as variants**. 보라색 점선 상자(컴포넌트 세트)로 묶여요. 세트 이름은 `Button` 이 돼요.
2. 컴포넌트 세트를 선택하면 오른쪽 사이드바 **Properties** 에 속성 3개가 보여요. Figma가 붙인 이름(`Property 1` 등)에 마우스를 올리고 **더블클릭**해서 `variant`, `size`, `disabled` 로 바꾸고 Enter.
3. 값 이름(`primary`, `md`, `false` …)이 레이어 이름대로 들어갔는지 확인합니다.
4. 세트 안에서 `primary / md / false` 를 **왼쪽 위**에 두세요. Figma는 왼쪽 위 변형을 **기본값**으로 써요(공식 도움말).

### 🔍 결과 확인

⏱ 훈련생 실습 4분

Assets 탭에서 `Button` 을 끌어다 놓고(인스턴스), 오른쪽 사이드바에 `variant`·`size`·`disabled` 드롭다운이 나와 모양을 바꿀 수 있으면 성공!

### 🤔 예상해 보기

⏱ 훈련생 실습 5분

인스턴스에서 `variant` 를 secondary로, `size` 를 sm으로 바꾸면 몇 번째 변형이 보일까요? `disabled` 까지 true로 바꾸면요?
<details>
<summary>정답 보기</summary>

`Button/secondary/sm/false` 모양 → 흰 바탕에 파란 테두리, 작은 버튼. 이어서 `disabled` 를 true로 바꾸면 `Button/secondary/sm/true` → 같은 모양이 40% 흐려져요. 속성 3개의 **조합 하나 = 변형 하나**예요. 그래서 8개를 빠짐없이 만들어야 해요(하나라도 없으면 그 조합을 고를 때 경고가 떠요).
</details>

### 💥 일부러 틀려 보기 — 슬래시 개수가 다르면?

⏱ 훈련생 실습 7분

1. 세트 밖 빈 곳에서 Assets의 `Button` 을 하나 끌어다 놓고, 오른쪽 사이드바 인스턴스 메뉴에서 **Detach instance**(`Ctrl + Alt + B`) 해서 일반 프레임으로 만드세요. 그걸 다시 **Create component** 하고 이름을 `Button/ghost/md` (슬래시 2개)로.
2. 이 컴포넌트를 끌어 `Button` 세트 안에 넣어 보세요.
3. 세트의 Properties를 보면 `ghost` 의 `disabled` 값이 비어 있거나 이상하게 들어가요. **값의 개수(슬래시 칸 수)가 속성 수와 같아야** 해요.
4. 확인했으면 이 컴포넌트를 지우세요(`Delete`).

---

## 3. Component properties — Text·Boolean·Instance swap

> ⏱ [첫날 3~4교시] 강사 설명 총 9분 · 훈련생 실습 총 42분 (합계 51분)

### 🎨 Figma 5. Text 속성 `label`

⏱ 훈련생 실습 9분

1. `Button` 세트를 선택한 채로 **Properties** 옆 **+** → **Text** 를 고릅니다.
2. **Create component property** 창에서 이름 `label`, 기본값 `버튼` → **Create property**.
3. 세트 안의 **글자 레이어 8개**를 모두 선택합니다. 캔버스에서는 안쪽 레이어가 잘 안 잡히니, Layers 패널에서 첫 글자 레이어를 클릭하고 나머지는 `Ctrl`(Mac은 `⌘`) + 클릭으로 하나씩 더해요.
4. 오른쪽 사이드바 **Text** 영역에서 글자 칸에 마우스를 올리면 나오는 **Apply variable/property** 아이콘을 눌러 `label` 을 고릅니다. 연결되면 보라색 이름표(pill)가 보여요.

### 🎨 Figma 6. Boolean 속성 `showIcon`

⏱ 훈련생 실습 9분

1. 세트를 선택 → **Properties** 옆 **+** → **Boolean**. 이름 `showIcon`, 기본값 **false** → **Create property**.
2. 세트 안의 **아이콘 인스턴스 8개**를 Layers 패널에서 모두 선택합니다.
3. 오른쪽 사이드바 **Appearance** 영역의 **Apply variable/property** 아이콘을 눌러 `showIcon` 을 고릅니다.
4. 기본값이 false라 세트 안 아이콘이 모두 **숨겨져요.** 숨긴 레이어는 Auto Layout에서 **자리를 차지하지 않아서** 버튼이 글자만큼 줄어들어요.

### 🎨 Figma 7. Instance swap 속성 `icon`

⏱ 훈련생 실습 9분

1. 세트를 선택 → **Properties** 옆 **+** → **Instance swap**. 이름 `icon`, 기본 인스턴스 `icon/plus`, **Preferred instances** 에서 `icon/plus` 와 `icon/heart` 를 체크 → **Create property**.
2. 아이콘 인스턴스 8개를 다시 모두 선택하고, 오른쪽 사이드바 **맨 위**의 **Apply instance swap property** 를 눌러 `icon` 을 고릅니다. (8개를 한 번에 연결하기 어려우면 하나씩 해도 돼요. 위치는 화면 버전에 따라 다를 수 있어요.)

### 🔍 결과 확인

⏱ 훈련생 실습 4분

Button 인스턴스를 놓고 오른쪽 사이드바를 보세요. `variant`·`size`·`disabled`·`label`·`showIcon`·`icon` **6개 손잡이**가 보이면 성공!
- `label` 칸에 `담기` → 글자가 바뀌어요.
- `showIcon` 켜기 → `+` 아이콘이 나타나요.
- `icon` 에서 `icon/heart` 고르기 → `♥` 로 바뀌어요.

### 💡 왜 이렇게 할까?

⏱ 강사 설명 9분

이 손잡이들이 Day 26에서 **React props** 로 옮겨져요.

| Figma 속성 | React (Day 26) |
|---|---|
| `variant` · `size` · `disabled` | 같은 이름의 prop `variant` · `size` · `disabled` |
| `label` (Text) | 태그 사이 글자 `children` — `<Button>담기</Button>` |
| `showIcon` + `icon` | prop **하나** `icon` (Day 26 도전 과제). 넘기면 아이콘을 그리고, 안 넘기면 안 그려요. 그래서 `showIcon` prop은 따로 없어요 |

```tsx
// 읽기만 하세요
<Button variant="secondary" size="sm" icon={<HeartIcon />}>담기</Button>
```
Figma에서 이름을 잘 지어 두면 개발자가 그대로 옮겨요.

### 🔧 바꿔보기 (선택) — 현업처럼 진짜 아이콘으로

⏱ 훈련생 실습 11분

오늘은 쉽게 따라 하려고 아이콘을 **글자**(`+`, `♥`)로 만들었어요. 현업에서는 **벡터 아이콘**을 쓰고, 보통 아이콘 라이브러리에서 가져와요. 글자 아이콘은 글꼴에 따라 모양이 바뀌고, 코드로 옮길 때도 SVG 아이콘이 표준이에요.
1. [lucide.dev](https://lucide.dev) 에서 `plus` 와 `heart` 를 검색해 **SVG** 로 내려받아요. (Lucide는 **ISC 라이선스**예요. 공식 라이선스 페이지 기준으로 무료로 쓸 수 있지만, **저작권·허락 문구를 함께 남겨야** 해요. 프로젝트에서는 README 맨 아래 "사용한 자료"에 `Lucide (ISC License)` 를 적어요.)
2. SVG 파일을 `Components` 캔버스에 끌어다 놓으면 **벡터**로 들어와요. 크기는 **Scale 도구(`K`)** 로 16 × 16 까지 줄여요. 그냥 W·H만 바꾸면 선 두께(2)는 그대로라 아이콘이 굵어 보여요. 줄인 뒤 **Create component** → 이름 `icon/lucide-plus`, `icon/lucide-heart`.
3. `plus` 는 선(벡터)이 2개예요. 아이콘 안의 벡터를 모두 선택하고 `Ctrl + E`(Flatten, 하나로 합치기) → 이름 `glyph`. 이렇게 하나로 합쳐야 다음 단계에서 색을 한 번에 바꿀 수 있어요. (메뉴 위치·단축키는 화면 버전에 따라 다를 수 있어요.)
4. Button 인스턴스를 놓고 `showIcon` 켜기 → `icon` 에서 `icon/lucide-heart` 를 골라요. (`Preferred instances` 에 없으면 목록 아래 검색으로 찾아요.)
5. 색이 안 바뀌죠? 벡터 아이콘은 **Fill이 아니라 Stroke**(선)로 그려져 있어요. 아이콘 안 `glyph` 를 선택해 **Stroke** 색을 `2563EB` 로 바꿔요.

![벡터 아이콘 예시 — Lucide plus·heart와 하트 아이콘을 넣은 secondary 버튼](examples/images/f04-icons-vector.png)

> 💡 코드에서는 Day 26 도전 과제의 `icon` prop에 같은 SVG를 넘겨요. Lucide는 React용 패키지(`lucide-react`)도 있어서 현업 React 프로젝트에서 자주 써요.

---

## 4. ProductCard 컴포넌트와 오버라이드

> ⏱ [첫날 4교시] 훈련생 실습 37분

### 🎨 Figma 8. 카드 안의 버튼을 인스턴스로 바꾸기

⏱ 훈련생 실습 9분

1. 준비하기에서 붙여 넣은 `ProductCard` 의 `footer` 안 `button` 프레임을 지웁니다.
2. Assets 탭에서 `Button` 을 끌어 `footer` 안 가격 **오른쪽**에 놓고, 인스턴스 속성을 `variant` primary · `size` **sm** · `label` `담기` 로.
3. 이름(`린넨 셔츠`) 아래에 텍스트 `가볍고 시원한 여름용 셔츠예요.` 를 넣어요: 글자 14 / 줄 높이 20 / Regular, 색 `6B7280`, W **Fill container**, 레이어 이름 `description`. (Day 25 카드와 같은 모양이에요. F05에서 `Body` 스타일과 `color/text-muted` 를 연결해요.)
4. `ProductCard` 를 선택 → **Create component**(`Ctrl + Alt + K`). 이름은 `ProductCard` 그대로.

### 🎨 Figma 9. 카드 Text 속성 4개

⏱ 훈련생 실습 8분

1. `ProductCard` 메인 컴포넌트를 선택 → **Properties** **+** → **Text** 로 `category`(기본값 `상의`), `name`(기본값 `린넨 셔츠`), `description`(기본값 `가볍고 시원한 여름용 셔츠예요.`), `price`(기본값 `39,000원`) 를 만듭니다.
2. 각 글자 레이어를 선택해 **Apply variable/property** 로 맞는 속성에 연결합니다.

### 🤔 예상해 보기

⏱ 훈련생 실습 5분

인스턴스 두 개 중 하나만 `name` 을 `오버핏 니트` 로 바꿨어요. 이제 **메인**의 `name` 기본값을 `린넨 셔츠 (신상)` 으로 바꾸면 두 카드는 어떻게 될까요?
<details>
<summary>정답 보기</summary>

이름을 바꾸지 않은 카드는 `린넨 셔츠 (신상)` 으로 **따라 바뀌고**, `오버핏 니트` 로 바꾼 카드는 **그대로**예요. 공식 도움말에 따르면 기본값 변경은 그 속성을 오버라이드하지 않은 인스턴스에만 반영돼요. 확인했으면 기본값을 `린넨 셔츠` 로 되돌리세요.
</details>

### 🎨 Figma 10. 인스턴스 오버라이드와 초기화

⏱ 훈련생 실습 9분

1. `Components` 페이지 오른쪽 빈 곳에 Assets의 `ProductCard` 를 2번 끌어다 놓아요.
2. 두 번째 인스턴스의 속성을 `category` `가방`, `name` `캔버스 토트백`, `price` `29,000원` 으로.
3. 사진도 바꿔요: 인스턴스 안 `image` 를 선택 → **Fill** 의 이미지를 `docs/shared/images/tote.jpg` 로. (이미지 바꾸기도 오버라이드예요.)
4. 오른쪽 사이드바 인스턴스 메뉴에서 **Reset all changes** 를 눌러 보세요. 린넨 셔츠로 **되돌아가요.** `Ctrl + Z` 로 다시 토트백으로.

### 💥 일부러 틀려 보기 — 분리(Detach)하면 연결이 끊겨요

⏱ 훈련생 실습 6분

1. 첫 번째 `ProductCard` 인스턴스를 선택 → `Ctrl + Alt + B`(**Detach instance**). Layers 아이콘이 ◇ → 일반 프레임(#)으로 바뀌어요.
2. **메인** `ProductCard` 의 Padding을 `24` → `32` 로 바꿔 보세요.
3. 두 번째 인스턴스(토트백)는 넓어지는데, 분리한 카드는 **그대로**예요. 원본과 연결이 끊겼으니까요.
4. 확인했으면 메인 Padding을 `24` 로 되돌리고 분리한 카드는 지우세요. **분리는 정말 필요할 때만** 써요.

---

## 실습 과제

> ⏱ [첫날 4교시~둘째 날 4교시] 훈련생 실습 175분

### 기본 과제

⏱ 훈련생 실습 111분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/basic.md` 할 일 **4개**: F03 와이어프레임의 버튼을 Button 인스턴스로 바꾸기, ProductCard 8개 인스턴스 만들기, `Tag` 컴포넌트 세트 만들기, 속성 표 쓰기.

### 도전 과제

⏱ 훈련생 실습 34분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` — `filter-btn`(카테고리 버튼)을 `selected` Variant가 있는 컴포넌트로 만들고 버튼 줄을 완성하기.

### 🤖 AI 실무 — Variant 속성 설계 리뷰

⏱ 훈련생 실습 30분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 리뷰어 | 디자인 시스템 설계를 **코드 관점**으로 점검 |

1. **맥락 주기**: 버튼 컴포넌트의 속성 표(Type, State, Size…)를 적어요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 버튼 Variant 속성이 나중에 React props로 옮기기 쉬운지 리뷰해 줘. 이름 규칙·빠진 상태·중복을 표로.
[속성 표]
```

3. **검증**: Day 26 대응표(Variant 속성 = prop 이름)와 맞는지 확인하고 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 완성 모습 — 강사 완성본

> ⏱ [둘째 날 4교시] 강사 설명 11분

**실습 과제를 먼저 해 본 뒤** 펼쳐 비교하세요. 강사가 따라 하기·기본 과제를 마친 모습이에요. 숫자는 `examples/completion-criteria.md` 로 확인해요.

![Button 세트 8변형 (왼쪽 위가 기본값 primary·md·false)](examples/images/f04-button-set.png)
*Button 세트 8변형 (왼쪽 위가 기본값 primary·md·false)*

![Components 페이지 — 아이콘·Button·Tag·FilterButton(도전)·ProductCard·card-sheet(기본 과제)·벡터 아이콘(선택)](examples/images/f04-components-page.png)
*Components 페이지 — 아이콘·Button·Tag·FilterButton(도전)·ProductCard·card-sheet(기본 과제)·벡터 아이콘(선택)*

![기본 과제 1 — wf-detail 의 버튼을 Button 인스턴스로](examples/images/f04-wf-detail-button.png)
*기본 과제 1 — wf-detail 의 버튼을 Button 인스턴스로*

> 🎨 강사 팀의 Figma 파일 **"MY SHOP 완성본 — F01~F07 (강사 예시)"** 에서 직접 열어 볼 수도 있어요(링크는 강사가 알려 줘요). F07까지 끝난 모습이라 오늘 단원보다 **뒤에서 바뀐 부분**(변수 연결 등)이 보일 수 있어요.

> 🧭 **오늘 단원을 다 못 끝냈나요?** 다음 시간(F05)에 뒤처지지 않도록 강사에게 Figma 파일 **"F05 수업 시작용 — F01~F04 완성"** 링크를 받아 이렇게 복제해요. ① 링크로 파일을 연다 ② 왼쪽 위 파일 이름 옆 **⌄** 메뉴 → **Duplicate**(복제. 보기 권한으로 열면 이름이 조금 다를 수 있어요) ③ 복제본이 `261023_uiux디자인과정` 팀의 내 **Drafts**(개인 초안)에 있는지 확인해요. 다른 팀(개인 Starter 팀)에 생겼으면 같은 메뉴 → **Move file…** → `261023_uiux디자인과정` 팀의 Drafts로 옮겨요 ④ 같은 메뉴 **Rename** 으로 이름을 `my-shop-design` 으로. (안 되면 강사가 복제해서 공유해 줘요.) 오늘 단원은 **나중에 꼭 다시** 해 보세요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| **Combine as variants** 가 안 보임 | 컴포넌트가 아니라 일반 프레임을 선택함 | 각각 **Create component** 를 먼저 |
| 속성 값이 이상하게 묶이거나 빈칸 | 레이어 이름의 슬래시 개수가 서로 다름 | 모두 `Button/○/○/○` 로 맞추기 |
| secondary 버튼만 2px 더 큼 | primary에 Stroke가 없음 (Inside Stroke가 크기에 들어감) | primary에도 Stroke 1, 불투명도 0% |
| 인스턴스에서 `label` 칸이 안 보임 | 일부 변형의 글자 레이어에 속성을 연결 안 함 | 세트 안 8개 글자 레이어 모두 연결 |
| `showIcon` 을 꺼도 아이콘 자리만큼 빈 공간 | 아이콘 대신 아이콘의 **글자**를 숨김(프레임은 남음) | 아이콘 **인스턴스**(16×16 프레임)에 연결 |
| 원본을 고쳤는데 어떤 카드는 안 바뀜 | 그 카드는 분리(Detach)됐거나, 그 속성을 오버라이드함 | 분리됐으면 새 인스턴스로 교체, 오버라이드면 **Reset** |
| 인스턴스 안 레이어를 지우려 해도 안 됨 | 인스턴스는 원본 구조를 따름 | 원본에서 고치거나, 숨기기는 Boolean 속성으로 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `Components` 페이지에 `icon/plus`, `icon/heart`, `Button`(8변형), `ProductCard` 메인 컴포넌트가 있다
- [ ] Button 속성 6개(`variant`·`size`·`disabled`·`label`·`showIcon`·`icon`)를 인스턴스에서 바꿀 수 있다
- [ ] 오버라이드와 Reset, Detach의 차이를 말할 수 있다
- [ ] 메인을 고치면 인스턴스가 따라 바뀌는 것을 확인했다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 버튼과 카드에는 `2563EB` 같은 **숫자**를 직접 넣었어요. 파란색을 바꾸려면? 지금은 8개 변형을 하나씩 고쳐야 해요. F05에서는 숫자에 `color/primary` 같은 **이름(변수)** 을 붙여, 값 하나만 고치면 모든 컴포넌트가 바뀌게 하고, 라이트·다크 모드까지 만들어요. W17에서 배운 CSS 변수와 똑같은 생각이에요.
