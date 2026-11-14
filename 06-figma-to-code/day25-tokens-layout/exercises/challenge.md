# Day 25 도전 과제 — 다크 모드 토큰

기본 과제를 끝낸 `exercises/` 프로젝트에 이어서 합니다. 이번엔 TODO가 없어요. 힌트를 보고 직접 설계해 보세요.

## 목표
버튼을 누르면 화면 전체가 어두운 색으로 바뀌고, 다시 누르면 밝게 돌아온다. **토큰 이름은 그대로, 값만 바뀐다.**

## 1. Figma (Education 플랜 — 우리 수업 플랜)
- 변수 창에서 값 칸 제목 오른쪽의 **New variable mode** 를 눌러 모드를 하나 더 만들고, 제목을 더블클릭해 `Dark` 로 바꿉니다. (원래 모드는 `Light` 로)
- `color/…` 변수마다 Dark 칸에 어두운 값을 넣습니다. 아래 표를 써도 되고, 직접 골라도 됩니다.
- 프로필 카드 프레임을 선택하고, 오른쪽 사이드바 **Appearance** 영역의 **Apply variable mode** → 컬렉션 위에 마우스를 올려 `Dark` 를 고릅니다.
- 무료(Starter) 플랜은 모드를 추가할 수 없어요. 파일이 아직 Education 팀에 없다면 이 부분은 건너뛰고 2번 코드만 하세요.

| 토큰 | Light | Dark (예시) |
|---|---|---|
| `color/primary` | `#2563EB` | `#60A5FA` |
| `color/primary-subtle` | `#EFF6FF` | `#1E3A8A` |
| `color/on-primary` | `#FFFFFF` | `#0B1220` |
| `color/text` | `#111827` | `#F9FAFB` |
| `color/text-muted` | `#6B7280` | `#9CA3AF` |
| `color/surface` | `#FFFFFF` | `#1F2937` |
| `color/background` | `#F3F4F6` | `#111827` |
| `color/border` | `#E5E7EB` | `#374151` |

## 2. 코드
힌트:
1. `src/tokens.css` 의 `@theme static { … }` 가 끝난 **바깥 아래**에 새 블록을 만드세요. `@theme` 는 다른 선택자 안에 넣을 수 없어서, 덮어쓰기는 일반 CSS 선택자로 해요.
   ```css
   /* 읽기만 하세요 — 모양 힌트 */
   [data-theme='dark'] {
     --color-surface: #1f2937;
     /* … 나머지 색도 같은 이름으로 … */
   }
   ```
2. `src/App.jsx` 에서 `useState`(Day 13)로 `'light'` 또는 `'dark'` 를 기억하세요.
3. 버튼을 하나 만들고, 누르면 `'light'` ↔ `'dark'` 가 바뀌게 하세요. (삼항 연산자 Day 02)
4. `<main className="page">` 를 `<div>` 로 한 번 감싸고, 그 `<div>` 에 `data-theme={theme}` 를 붙이세요. 버튼은 이 `<div>` 안, `<main>` 위에 두세요. (버튼을 `.page` 안에 넣으면 카드와 같은 줄에 끼어서 배치가 흐트러져요.)
5. 배경과 글자색은 `<body>` 에 칠해져 있어서 바뀌지 않아요. 감싼 `<div>` 에도 `bg-background text-text` 와 `min-h-screen` 을 붙여 보세요. 왜 그래야 하는지 생각해 보세요.

## 확인
- 버튼을 누르면 두 카드(CSS Modules, Tailwind) **모두** 어두워지면 성공!
- 왜 두 방식이 다 바뀔까요? (힌트: `bg-surface` 클래스가 실제로 만드는 CSS는 `background-color: var(--color-surface)` 예요.)

정답: `solutions/src/tokens.css` 아래쪽, `solutions/src/App.jsx`
