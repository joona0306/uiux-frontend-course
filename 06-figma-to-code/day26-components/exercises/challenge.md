# Day 26 도전 과제 — Boolean 속성과 Instance swap 속성 옮기기

기본 과제를 끝낸 `exercises/` 프로젝트에 이어서 합니다. TODO는 없어요. 힌트를 보고 직접 설계해 보세요.

## ① Boolean 속성 → `showImage` prop
**Figma**
- `ProjectCard` 메인 컴포넌트를 선택 → 오른쪽 사이드바 **Properties** 옆 **+** → **Boolean** → 이름 `showImage`, 기본값 `true` → **Create property**.
- 이미지 레이어를 선택하고, 오른쪽 사이드바에서 레이어 **보이기(눈) 설정 근처의 속성 연결 아이콘**을 눌러 `showImage` 를 연결해 보세요. (아이콘 위치는 Figma 버전에 따라 조금 달라요. 마우스를 올리면 이름이 나와요.) 인스턴스에서 스위치를 끄면 이미지가 사라지면 성공. (Figma 공식 도움말 기준, Boolean 속성은 **레이어 보이기/숨기기**에만 쓸 수 있어요.)

**코드** 힌트
1. `ProjectCard` 의 `ProjectCardProps` 에 `showImage?: boolean;` 을 추가하고(Figma Boolean 속성 = `boolean`), 괄호 `{ }` 안에서 기본값을 `true` 로 하세요. (Figma 기본값과 같게)
2. `<img … />` 를 `{showImage && ( … )}` 로 감싸세요. (Day 14 조건부 렌더링)
3. `App.tsx` 에서 `useState(true)` 로 `showImage` 를 만들고, 헤더에 `Button`(secondary, sm)을 놓아 누를 때마다 `true` ↔ `false` 가 바뀌게 하세요. (`!` 는 참/거짓 뒤집기)
4. 모든 `ProjectCard` 에 `showImage={showImage}` 를 넘기세요.

## ② Instance swap 속성 → `icon` prop
**Figma** — F04에서 `Button` 에 이미 Boolean 속성 `showIcon`(기본 false)과 Instance swap 속성 `icon`(기본 `icon/plus`, 선호 `icon/plus`·`icon/heart`)을 만들었어요. 확인하고 아이콘 하나만 보강해요.
- `Components` 페이지에서 `icon/plus` 를 `Ctrl + D` 로 복제 → 이름 `icon/arrow`, 안의 `glyph` 글자를 `→` 로 바꿉니다(F04 🎨 Figma 1과 같은 방법).
- `Button` 세트를 선택 → **Properties** 의 `icon` 속성을 눌러 **Preferred instances** 에 `icon/arrow` 를 더합니다.
- `ProjectCard` 안의 Button 인스턴스에서 `showIcon` 을 켜고 `icon` 을 `icon/arrow` 로 바꿔 보세요. `자세히 보기 →` 처럼 보이면 성공. (F04는 아이콘을 글자 **왼쪽**에 두었어요. 오른쪽에 두고 싶으면 이 인스턴스가 아니라 메인 세트에서 순서를 바꿔야 해요. 코드 정답은 오른쪽에 그려요.)
- F04 💡 표의 약속대로, Figma의 `showIcon` + `icon` 두 손잡이는 코드에서 prop **하나** `icon` 이 돼요. 넘기면 그리고, 안 넘기면 안 그리니까 `showIcon` prop이 따로 필요 없어요.

**코드** 힌트
1. `Button` 의 `ButtonProps` 에 `icon?: ReactNode;` 를 추가하고(맨 위 `import type` 줄에 `ReactNode` 도 더해요), 괄호 `{ }` 안에도 `icon` 을 넣으세요. (기본값 없음 → 안 넘기면 `undefined`)
2. `{children}` 뒤에 `{icon && <span aria-hidden="true">{icon}</span>}` 처럼 **있을 때만** 그리세요. `aria-hidden` 은 화면 낭독기가 화살표를 읽지 않게 하는 속성이에요.
3. 글자와 아이콘 사이 간격은 버튼 className에 `inline-flex items-center justify-center gap-xs` 를 더해 Auto layout처럼 만드세요.
4. `ProjectCard` 의 `자세히 보기` 버튼에 `icon="→"` 를 넘겨 보세요.

> 💡 Figma Instance swap은 "안에 든 컴포넌트를 통째로 바꾸기"예요. React에서는 글자뿐 아니라 `icon={<MyIcon />}` 처럼 **컴포넌트 자체**를 prop으로 넘길 수도 있어요. 그래서 `icon` 의 타입을 `string` 이 아니라 둘 다 받는 `ReactNode` 로 적어요. 오늘은 간단히 글자 하나로 해 봅니다.

## 확인
- 헤더 버튼을 누르면 카드 3장의 이미지가 한꺼번에 사라졌다 나타난다.
- `자세히 보기 →` 처럼 화살표가 보이고, 다른 버튼에는 화살표가 없다.

정답: `solutions/src/components/ProjectCard.tsx`, `solutions/src/components/Button.tsx`, `solutions/src/App.tsx`
