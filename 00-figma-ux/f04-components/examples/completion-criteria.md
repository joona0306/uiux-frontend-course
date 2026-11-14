# F04 완성 기준표

## `Components` 페이지 Layers
```
icon/plus          ◆ 16 × 16, Fill 없음, 안에 glyph "+" (14 Bold FFFFFF)
icon/heart         ◆ 16 × 16, 안에 glyph "♥"
Button             ◆◆ 컴포넌트 세트 (변형 8개)
  variant=primary, size=md, disabled=false   ← 왼쪽 위 (기본값)
  variant=secondary, size=md, disabled=false
  … (8개)
ProductCard        ◆ 컴포넌트
```

## 🎨 Figma 2~4. Button 변형 8개
| 레이어 이름 | Fill | Stroke 1 | 글자·아이콘 | Padding (위아래·좌우) | 글자 | Opacity |
|---|---|---|---|---|---|---|
| `Button/primary/md/false` | 2563EB | 2563EB **0%** | FFFFFF | 8 · 16 | 14/20 Bold | 100% |
| `Button/secondary/md/false` | FFFFFF | 2563EB 100% | 2563EB | 8 · 16 | 14/20 Bold | 100% |
| `Button/primary/sm/false` | 2563EB | 2563EB 0% | FFFFFF | 4 · 8 | 12/16 Bold | 100% |
| `Button/secondary/sm/false` | FFFFFF | 2563EB 100% | 2563EB | 4 · 8 | 12/16 Bold | 100% |
| `…/true` 4개 | 위와 같음 | | | | | **40%** |

공통: Horizontal · Hug · Gap 4 · 세로 가운데 · 모서리 8 · 안에 `icon/plus` 인스턴스 + 글자.

## 🎨 Figma 5~7. Button 속성 6개
| 속성 | 종류 | 값 / 기본값 | 연결된 레이어 |
|---|---|---|---|
| `variant` | Variant | primary / secondary | — |
| `size` | Variant | md / sm | — |
| `disabled` | Variant | false / true | — |
| `label` | Text | 기본 `버튼` | 글자 레이어 8개 |
| `showIcon` | Boolean | 기본 **false** | 아이콘 인스턴스 8개 |
| `icon` | Instance swap | 기본 `icon/plus`, 선호: plus·heart | 아이콘 인스턴스 8개 |

## 🎨 Figma 8~9. ProductCard
F01 카드와 같고, 차이는 세 가지:
- 이름 아래 `description` 글자 `가볍고 시원한 여름용 셔츠예요.` (14/20 Regular · 6B7280 · W Fill) — Day 25 카드와 같은 구성
- `footer` 안 버튼이 `Button` **인스턴스**(primary · sm · `담기`)
- Text 속성 `category`(상의) · `name`(린넨 셔츠) · `description` · `price`(39,000원)

레이어 순서: image → tag → 이름 → description → footer

## 🎨 Figma 10. 오버라이드 확인
- 인스턴스 하나가 `가방 / 캔버스 토트백 / 29,000원 / tote.png`
- Reset all changes → 린넨 셔츠로 돌아가는 것 확인 후 `Ctrl + Z`

## 같은 버튼을 코드로 쓰면 (읽기만 하세요 — Day 26에서 직접 칩니다)
```jsx
// variant·size·disabled → 같은 이름 prop, label → children(태그 사이 글자),
// showIcon + icon → Day 26 도전 과제의 icon prop 하나 (넘기면 아이콘을 그림)
<Button variant="secondary" size="sm" disabled={false} icon={<HeartIcon />}>담기</Button>
```
