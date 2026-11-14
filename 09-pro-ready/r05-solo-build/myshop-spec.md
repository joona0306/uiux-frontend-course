# MY SHOP 예시 시안 명세 — 상품 목록 한 화면

> R05에서 ②번(MY SHOP 예시 시안)을 고른 사람용이에요. F06에서 만든 Figma `Screens` 페이지의 `list-mobile` · `list-tablet` · `list-desktop` 을 코드로 옮겨요.
> Figma 파일이 없거나 열리지 않으면 이 명세만 보고 만들어도 돼요. 값은 F06 완성 기준표, Day 25 토큰 표, `docs/shared/product-app-markup.html` 과 같아요.

## 1. 화면 순서 (위 → 아래)
| 순서 | 레이어 (Figma) | 내용 | 코드에서 |
|---|---|---|---|
| 1 | `header` | `MY SHOP` 로고 · 검색창(`상품 이름 검색`) · `장바구니 0` | `components/Header.tsx` (+ 검색창은 목록과 state를 나눠 써야 해서 목록 컴포넌트 안에 둬도 돼요) |
| 2 | `filters` | 카테고리 버튼 `전체` `상의` `하의` `신발` `가방` (넘치면 줄바꿈) | 버튼 5개, 고른 것은 채운 모양 |
| 3 | `result-count` | `8개 상품` (거르면 숫자가 바뀜) | `role="status"` |
| 4 | `product-list` | ProductCard 8장 | `<ul>` + CSS Grid |
| (빈 결과) | — | `조건에 맞는 상품이 없어요.` | 거른 결과가 0개일 때만 |

## 2. 반응형 규칙 (F06 표)
| 너비 | 카드 열 | 헤더 | 바깥 여백 · 카드 간격 | Tailwind |
|---|---|---|---|---|
| 640 미만 (`list-mobile` 375) | 1 | 세로 (로고 줄 아래 검색창) | `space/md` · `space/md` | 기본 |
| 640 이상 | 2 | 세로 | `space/md` · `space/md` | `sm:grid-cols-2` |
| 768 이상 (`list-tablet` 768) | 2 | **한 줄** (로고 · 넓은 검색창 · 장바구니) | `space/md` · `space/md` | `md:flex-row` 등 |
| 1024 이상 (`list-desktop` 1280) | 3 | 한 줄 | `space/lg` · `space/lg` | `lg:grid-cols-3 lg:gap-lg lg:px-lg` |

## 3. 토큰 (Day 25 = 팀 스타터 `app/tokens.css`)
| Figma | CSS 토큰 | 값 | 클래스 예 |
|---|---|---|---|
| `color/primary` | `--color-primary` | `#2563eb` | `bg-primary` `text-primary` |
| `color/text` | `--color-text` | `#111827` | `text-text` |
| `color/text-muted` | `--color-text-muted` | `#6b7280` ⚠️ | `text-text-muted` (흰 바탕에서만) |
| `color/surface` | `--color-surface` | `#ffffff` | `bg-surface` |
| `color/background` | `--color-background` | `#f3f4f6` | (body 배경) |
| `color/border` | `--color-border` | `#e5e7eb` | `border-border` |
| `space/xs·sm·md·lg` | `--spacing-*` | 4 · 8 · 16 · 24px | `p-md` `gap-lg` |
| `radius/md·lg·full` | `--radius-*` | 8 · 16 · 9999px | `rounded-lg` |
| Title · Body · Label · Caption | `--text-*` | 20/28 · 14/20 · 14/20 · 12/16 | `text-title` |

> ⚠️ 보조 글자색 `text-text-muted`는 **흰 바탕(`bg-surface`, 카드·헤더 안)에서만** 써요. 회색 페이지 바탕(`#f3f4f6`) 위에서는 대비 4.39로 기준(4.5)에 못 미쳐요(R02 Step 3). 페이지 바탕에 바로 놓인 글(예: `8개 상품`, 빈 결과 문구)은 `text-text`.

## 4. ProductCard (F04·F06 컴포넌트 = Day 26 Card)
| Figma 레이어·속성 | 값 | 코드 prop |
|---|---|---|
| image | 400×300 상품 그림 (`/images/shirt.jpg` …) | `product.image`, `alt` = 상품 이름 |
| category (Tag) | `상의` 등, 연한 파랑 알약 | `product.category` |
| name | Title | `product.name` |
| price | Body, `39,000원` | `product.price.toLocaleString() + '원'` |
| like (선택) | ♡ / ♥ | `liked`, 아이콘 버튼 `aria-label`·`aria-pressed`, 최소 44px |
| 담기 버튼 (선택) | min height 44 (F06 터치 크기) | 이번 범위에서는 빼도 돼요 |
| 카드 W | Fill container | 격자 칸을 꽉 채움 (`w-full`) |

## 5. 데이터와 그림
- 데이터: `docs/shared/products.json` 의 8개를 내 프로젝트 `data/products.ts` 에 `export const products: Product[] = [ … ];` 로 **그대로 옮겨요**(값은 바꾸지 않아요). `Product` 타입은 `docs/shared/types.ts` 를 프로젝트 맨 위 `types.ts` 로 복사해 `import type { Product } from '@/types'` 로 가져와요. (JSON 파일을 import 하면 `category` 가 그냥 `string` 이 돼서 `Product[]` 에 못 넣어요 — Day 14·23)
- 그림: `docs/shared/images/` 의 `shirt` `knit` `denim` `chino` `sneakers` `loafer` `crossbag` `tote` (.png) → `public/images/`
- 코드에서 경로: `/images/shirt.jpg` (앞에 `/`)

## 6. 동작 (Day 16 상품 앱과 같은 사양)
- 검색: 상품 이름에 입력한 글자가 **포함**되면 보여요 (`includes`)
- 카테고리: 버튼 하나만 켜짐, `전체`는 모두
- 검색 + 카테고리는 **함께** 적용
- 좋아요: 카드마다 ♡ ↔ ♥ (새로 고침하면 처음으로 — 저장은 범위 밖)
- (선택) GA4: 카테고리 버튼에 `select_category` 이벤트, 매개변수 `category` (검색어는 보내지 않아요 — 개인정보가 섞일 수 있어서)
