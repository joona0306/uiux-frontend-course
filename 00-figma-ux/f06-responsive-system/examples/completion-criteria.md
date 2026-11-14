# F06 완성 기준표

## `Screens` 페이지
| 프레임 | W × H | Padding · Gap | header | product-list (Grid) |
|---|---|---|---|---|
| `list-mobile` | 375 × 812 | `space/md` · `space/md` | **Vertical** (header-top + search) | 열 1 · 간격 `space/md` |
| `list-tablet` | 768 × 1024 | `space/md` · `space/md` | **Horizontal** (MY SHOP · search Fill · 장바구니 0) | 열 2 · 간격 `space/md` |
| `list-desktop` | 1280 × 900 | `space/lg` · `space/lg` | Horizontal | 열 3 · 간격 `space/lg` |

공통: Fill `color/background` · Clip content 켬 · 내용 순서 header → filters → result-count → product-list · 카드 8개 인스턴스, W **Fill container**.

### 카드 한 장 너비 검산 (Grid가 계산해 주는 값)
| 프레임 | 안쪽 너비 | 열 · 간격 | 카드 너비 |
|---|---|---|---|
| mobile | 375 − 32 = 343 | 1열 | 343 |
| tablet | 768 − 32 = 736 | 2열 · 16 | (736 − 16) ÷ 2 = 360 |
| desktop | 1280 − 48 = 1232 | 3열 · 24 | (1232 − 48) ÷ 3 ≈ 394.7 |

## 🎨 Figma 5~6. 터치 크기
| 항목 | 고치기 전 | 고친 뒤 |
|---|---|---|
| 카드 `담기` 버튼 (sm) | H 26 | **min height 44** (메인 ProductCard에서) |
| Button md | H 38 | (오늘은 그대로. 모바일 화면에 단독으로 쓸 땐 min 44 권장) |

## 🎨 Figma 7. `Design System` 페이지
```
design-system  (Horizontal, Wrap)
├─ ds-colors        색 견본 8 × Light / Dark
├─ ds-typography    Title · Body · Label · Caption
├─ ds-spacing       4 · 8 · 16 · 24 사각형 (크기에 space 변수 연결) + CSS 이름
├─ ds-components    Button 8변형 · Tag 2변형 · ProductCard
└─ ds-rules         브레이크포인트 · 터치 44/48 · 카드 Fill container
```

## 화면 설명
- 모바일: 흰 헤더 카드 안에 로고 줄과 검색창 두 줄, 그 아래 카테고리 버튼(넘치면 줄바꿈), `8개 상품`, 카드가 한 장씩 꽉 차게.
- 태블릿: 헤더 한 줄(로고 · 넓은 검색창 · 장바구니), 카드 두 장씩.
- 데스크톱: 같은 헤더, 카드 세 장씩, 여백이 조금 더 넓음(24).
