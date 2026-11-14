# 품질 점검표 — MY SHOP 상품 목록 (R05 예시)

- 점검 날짜: 2026-11-14
- 점검한 주소: http://localhost:3000 (`npm run build` → `npm run start`). 강의 자료는 배포하지 않았어요. 학생은 **배포 주소**로 점검해요.
- 점검한 페이지: `/`, `/privacy`
- 도구: Chrome 기기 모드(헤드리스 Chrome으로 같은 계산), Lighthouse 13.6 (Mobile, Navigation), ESLint, Nu HTML 검사기(validator.nu)

## 1. 반응형
| 페이지 | 320px | 768px | 1280px | 메모 |
|---|---|---|---|---|
| `/` | ✅ 가로 넘침 없음 | ✅ 2열 | ✅ 3열 | `scrollWidth` = 화면 폭 (세 너비 모두) |

## 2. 키보드·움직임
- [x] 검색 → 카테고리 버튼 → 좋아요 순서로 `Tab` 이동, 포커스 테두리 보임
- [x] 모바일 메뉴 `Esc` 로 닫히고 포커스가 메뉴 버튼으로
- [x] 좋아요 버튼 `aria-label="린넨 셔츠 좋아요"`, `aria-pressed`
- [x] `prefers-reduced-motion: reduce` 에서 전환 효과 멈춤 (`globals.css`)

## 3. Lighthouse (모바일)
| 페이지 | 성능 | 접근성 | 권장사항 | 검색엔진 최적화 |
|---|---|---|---|---|
| `/` (고치기 전) | 62 | 100 | 100 | 100 |
| `/` (고친 뒤) | 59~78 (돌릴 때마다 다름) | 100 | 100 | 100 |

| 분류 | 항목 (영어 원문) | 고친 방법 | 다시 돌린 결과 |
|---|---|---|---|
| 성능 | LCP request discovery (`LCP resources shouldn't use loading=lazy`, `fetchpriority=high should be applied`) | 첫 카드 사진만 `loading="eager"` + `fetchPriority="high"` (`isFirst`) | 통과 목록으로 이동 |

> 성능 점수는 59~78로 오르내렸어요(같은 코드). 남은 항목은 Total Blocking Time, Reduce unused JavaScript 등 Next.js·React 기본 코드 쪽이라 이번 범위에서는 두었어요.

## 4. 색 대비
- [x] `color-contrast` 통과 — 회색 바탕 위 글자는 `text-text`, `text-text-muted` 는 카드·헤더·푸터(흰 바탕) 안에서만 (R02 Step 3)

## 5. 이미지
- [x] 모든 `Image` 에 `alt`(상품 이름)
- [x] 첫 카드만 eager + high, 나머지 lazy
- [x] `sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"`
- [x] 상품 그림 8장 모두 4KB 안팎 (`public/images/`)

## 6. ESLint
- [x] `npm run lint` → 0개

## 7. HTML 검사
| 메시지 | 종류 | 우리 코드? | 처리 |
|---|---|---|---|
| Trailing slash on void elements … | Info | 아니요 (Next.js가 만든 `<meta … />`) | 넘어감 |
| Attribute "fetchpriority" not allowed on element "img"/"link" …, Attribute "imagesrcset"/"imagesizes" not allowed … | Error (validator.nu) | 첫 카드의 `fetchPriority` 와 Next.js가 만든 preload `<link>` | `fetchpriority` 는 현재 HTML 표준에 있는 속성이라, 이 판의 검사기가 아직 모르는 것으로 보고 넘어감. **validator.w3.org 로는 확인 못 함**(자동 요청이 막혀서) — 학생은 배포 주소로 validator.w3.org 에서 다시 확인 |
| The "aria-controls" attribute must point to an element in the same document. | Error (validator.nu) | 예 — 모바일 메뉴가 닫혀 있을 때 `#mobile-menu` 가 없었음 | 목록을 늘 그리고 `hidden={!isOpen}` 으로 숨김 (R01 Step 2 수정) |

## 8. 빌드
- [x] `npm run build` 성공 (`/`, `/privacy` 정적 페이지)
- [x] 콘솔 빨간 오류 없음 (측정 ID 없이 실행하면 노란 경고 `@next/third-parties: GA has not been initialized` 는 나와요 — R04)

## 다음에 고칠 것
| 항목 | 이유 | 언제 |
|---|---|---|
| 배포 주소로 Lighthouse·W3C 다시 | 로컬 점검만 함 | 배포 직후 |
