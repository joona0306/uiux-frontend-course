# MY SHOP — 상품 목록

> 상의·하의·신발·가방 8가지를 검색하고 카테고리로 골라 보는 쇼핑몰 목록 화면 (R05 예시 정답)

- 배포 주소: https://____.vercel.app ← 학생이 배포한 뒤 채워요 (강의 자료에는 배포하지 않았어요)
- Figma 시안: F06 `Screens` 페이지의 `list-mobile` · `list-tablet` · `list-desktop` (명세: `../myshop-spec.md`)
- 만든 사람: UIUX 과정 예시
- 만든 때: 2026년 11월 (UIUX 과정 R05 개인 실습 예시)

## 기술
Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Vercel · (선택) Google 애널리틱스 4

## 구현한 것
- [x] 반응형: 640px 미만 1열, 640px 이상 2열, 1024px 이상 3열 + 간격 `md` → `lg`
- [x] 컴포넌트: `ProductCard`(Figma ProductCard), `ProductBrowser`(검색·필터·개수·목록), `Header` + `MobileMenu`
- [x] 인터랙션: 검색, 카테고리 버튼(`aria-pressed`), 좋아요 토글(아이콘 버튼 44px), 모바일 메뉴(Esc로 닫기) — 모두 키보드로 동작
- [x] (선택) GA4 이벤트: `select_category` (매개변수 `category`). 측정 ID는 `.env.local` / Vercel 환경 변수 `NEXT_PUBLIC_GA_ID`

## 시안과 다른 점
| 시안 | 구현 | 이유 |
|---|---|---|
| 헤더 안에 검색창 | 목록 위(카테고리 버튼 위)에 검색창 | 검색어 state를 목록과 같은 컴포넌트에서 써야 해서. 헤더에 두려면 상태를 위로 끌어올려야 하는데 레이아웃(서버 컴포넌트)까지 바뀌어서 이번 범위에서 뺌 |
| `장바구니 0` | 없음 | 여러 화면이 같이 쓰는 상태라 범위 밖 |
| 카드 `담기` 버튼 | 좋아요(♡) 버튼 | Day 16 상품 앱 사양을 따름 |
| 회색 바탕 위 `8개 상품`·빈 결과 문구가 보조 글자색 | `text-text` | 보조 글자색은 회색 바탕 위 대비 4.39라 흰 바탕에서만 써요 (R02 Step 3) |

## 품질 점검 결과 (`docs/quality-checklist.md`)
| 날짜 | Lighthouse (성능 / 접근성 / 권장사항 / SEO, 모바일) | ESLint | HTML 검사 | 320·768·1280 가로 넘침 |
|---|---|---|---|---|
| 2026-11-14 (로컬 `npm run start`) | 59~78 / 100 / 100 / 100 | 0개 | 우리 코드의 문법 오류 없음 (자세히는 점검표) | 없음 |

## 내 컴퓨터에서 실행하기
```bash
npm install
npm run dev
```
(선택) GA4를 쓰려면 프로젝트 맨 위에 `.env.local` 을 만들고 `NEXT_PUBLIC_GA_ID=G-…` 한 줄. 이 파일은 GitHub에 올리지 않아요.

## 다음에 할 것
- 상품 상세 화면(`/products/[id]`)과 모달 빠른 보기
- 장바구니 개수(여러 화면이 함께 쓰는 상태)
