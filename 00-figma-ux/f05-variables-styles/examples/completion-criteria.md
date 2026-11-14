# F05 완성 기준표

## 🎨 Figma 1~3, 6, 10. 변수 창 (컬렉션 1개, 모드 2개)
| 그룹 / 이름 | Light | Dark | Code syntax (Web) |
|---|---|---|---|
| `color/primary` | 2563EB | 60A5FA | `var(--color-primary)` |
| `color/primary-subtle` | EFF6FF | 172554 | `var(--color-primary-subtle)` |
| `color/on-primary` | FFFFFF | 111827 | `var(--color-on-primary)` |
| `color/text` | 111827 | F9FAFB | `var(--color-text)` |
| `color/text-muted` | 6B7280 | 9CA3AF | `var(--color-text-muted)` |
| `color/surface` | FFFFFF | 1F2937 | `var(--color-surface)` |
| `color/background` | F3F4F6 | 111827 | `var(--color-background)` |
| `color/border` | E5E7EB | 374151 | `var(--color-border)` |
| `space/xs` · `sm` · `md` · `lg` | 4 · 8 · 16 · 24 | 같음 | `var(--spacing-xs)` … `var(--spacing-lg)` |
| `radius/md` · `lg` · `full` | 8 · 16 · 9999 | 같음 | `var(--radius-md)` · `var(--radius-lg)` · `var(--radius-full)` |

(Dev Mode에서 두 번 감싸져 보였다면 코드 표기를 `--color-primary` 형태로 넣은 것도 정답이에요.)

## 명암 대비 검산 (작은 글자 기준 4.5 : 1 이상)
| 글자 / 배경 | Light | Dark |
|---|---|---|
| `text` / `surface` | 17.7 | 14.1 |
| `text-muted` / `surface` | 4.8 | 5.8 |
| `on-primary` / `primary` (버튼) | 5.2 | 7.0 |
| `primary` / `primary-subtle` (태그) | 4.8 | 5.8 |

## 🎨 Figma 4~5, 9. 컴포넌트 연결
| 컴포넌트 | 연결 |
|---|---|
| Button primary | Fill `color/primary` · 글자·glyph `color/on-primary` |
| Button secondary | Fill `color/surface` · Stroke `color/primary` · 글자·glyph `color/primary` |
| Button md / sm | Padding `space/sm`·`space/md` / `space/xs`·`space/sm` · 글자 `Label` / `Caption` |
| Button 공통 | Gap `space/xs` · 모서리 `radius/md` |
| ProductCard | Fill `surface` · Stroke `border` · Padding `space/lg` · Gap `space/md` · 모서리 `radius/lg` · 이름·가격 `Title` + `color/text` |
| tag | Fill `primary-subtle` · 글자 `Caption` + `color/primary` · 모서리 `radius/full` |

## 🎨 Figma 7~8. `Design System` 페이지
```
Title — 린넨 셔츠         (Title 스타일)
Body — 가볍고 …           (Body)
Label — 담기              (Label)
Caption — 상의            (Caption)
preview-light  (Fill color/background, 모드 기본=Light)  ProductCard + Button
preview-dark   (Apply variable mode → Dark)             ProductCard + Button
```

## 화면 설명
- `preview-light`: 연회색 바탕, 흰 카드, 파란 버튼.
- `preview-dark`: 거의 검정 바탕(111827), 진회색 카드(1F2937), 하늘색 버튼(60A5FA) 위 어두운 글자, 밝은 상품 이름.
