# Day 12 도전 과제 — 팀원 소개 카드

이번엔 TODO 가 없어요. 기본 과제를 끝낸 `exercises/` 프로젝트에 이어서 만들어 보세요.

## 요구사항
1. Day 11 에서 만든 프로필 카드를 **`ProfileCard` 컴포넌트**로 만드세요. (`src/components/ProfileCard.tsx`)
   - props: `name`, `job`, `photo` (사진 파일 이름에서 `.jpg` 를 뺀 부분. 예: `profile-1`)
   - 컴포넌트 바로 위에 props 설명서 `type ProfileCardProps = { ... };` 를 만드세요. (세 값 모두 글자 `string`)
2. App 에서 팀원 **3명**의 카드를 보여 주세요. (요금제 목록 아래에 `<h2>우리 팀</h2>` 과 함께)
3. 이름 바로 아래에 붙는 작은 딱지 **`Badge` 컴포넌트**를 만드세요. 딱지 글자는 **children** 으로 받아요.
   - 예: `<Badge>리더</Badge>`, `<Badge>NEW</Badge>`
4. 클래스 이름과 CSS 는 직접 정해서 `src/index.css` 맨 아래에 추가하세요.
5. 다 만들면 `npm run build` 로 타입 검사까지 통과하는지 확인하세요.

## 힌트
- 사진 3장(`profile-1.jpg`, `profile-2.jpg`, `profile-3.jpg`)은 `exercises/public/images/` 에 이미 들어 있어요. (강의 자료 `docs/shared/images/` 에서 복사해 둔 것)
- 사진 주소는 템플릿 리터럴로: `` `/images/${photo}.jpg` `` → `photo` 가 `profile-2` 면 `/images/profile-2.jpg` 가 돼요.
- Badge 를 쓰는 파일마다 `import Badge from ...` 가 필요해요.
- 모든 사람에게 딱지가 필요한 건 아니죠? ProfileCard 도 `children` 을 받아 이름 아래에 `{children}` 을 두면,
  `<ProfileCard ...><Badge>리더</Badge></ProfileCard>` 처럼 **필요한 카드에만** 딱지를 넣을 수 있어요.
  아무것도 안 넣은 카드(`<ProfileCard ... />`)는 children 이 비어 있어서 그 자리에 아무것도 안 보여요.
- 타입 힌트: Badge 는 children 이 꼭 있으니 `children: ReactNode`, ProfileCard 는 children 이 없을 수도 있으니 `children?: ReactNode` (물음표!).
  `ReactNode` 는 `import type { ReactNode } from 'react';` 로 가져와요. `?` 를 빼먹으면 박현우 카드에서 `TS2741` 오류가 나요.

정답 예시는 `solutions/src/components/ProfileCard.tsx`, `Badge.tsx` 와 `solutions/src/App.tsx` 아래쪽에 있어요.
**먼저 끝까지 해 본 다음** 비교하세요.
