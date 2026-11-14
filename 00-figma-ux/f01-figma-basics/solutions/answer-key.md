# F01 정답 기준과 점검표

## 기본 과제 정답 기준
| 할 일 | 통과 기준 | 이유 |
|---|---|---|
| 1. 카드 복제 | 레이어 `ProductCard-denim` 이 있다 | 복제하면 Auto Layout 설정까지 그대로 따라와요 |
| 2. 내용 바꾸기 | 태그 `하의`, 이름 `와이드 데님`, 가격 `59,000원`, 사진 데님 | 이미지 레이어 이름·크기 규칙(`image`, Fill/160/8)이 첫 카드와 같아야 두 카드 모양이 같아요 |
| 3. 줄 세우기 | `product-row`: Horizontal · Gap 24 · Padding 24 · Fill F3F4F6 | 카드 W가 Fixed 320이라 줄 너비 = 24 + 320 + 24 + 320 + 24 = 712 (Hug) |
| 4. CSS 적기 | 아래 답과 뜻이 같으면 통과 | |

할 일 4 답:
```css
.product-row {
  display: flex;            /* Auto layout */
  flex-direction: row;      /* Horizontal — 기본값이라 생략해도 됨 */
  gap: 24px;                /* Gap 24 */
  padding: 24px;            /* Padding 24 */
  background: #f3f4f6;      /* Fill */
}
```
> 카드 쪽에 `flex-shrink: 0;` 까지 적었다면 훌륭해요. 가로 flex에서 공간이 모자라면 CSS는 자식을 줄이는데, Figma의 Fixed는 줄지 않거든요.

## 도전 과제 정답 기준
| 레이어 | 설정 |
|---|---|
| `page-top` | Vertical · W Fixed 1024 · Gap 16 · Padding 24 |
| `header` | Horizontal · W **Fill container** · Gap **Auto** · 세로 가운데 |
| `search` | Horizontal · W Fixed 280 · Padding 8/16 · Stroke 1 E5E7EB · 모서리 8 · 글자 6B7280 |
| `filters` | Horizontal · Gap 8 (Wrap은 선택) |
| `filter-btn` ×5 | Hug · Padding 8/16 · 모서리 8 · `전체` 만 Fill 2563EB / 글자 FFFFFF |
| `result-count` | 14 · 6B7280 |

자주 하는 실수: `header` 의 W가 Hug면 Gap Auto여도 로고와 검색창이 붙어 있어요. **남는 공간이 있어야** 양 끝으로 벌어져요(CSS에서도 `space-between` 은 부모가 넓어야 효과가 있어요).

## 강사 점검표 (수업 끝 5분)
- [ ] 파일이 Education 팀 안에 있다 (Dev Mode `Shift + D` 가 열린다)
- [ ] 기본 레이어 이름(`Frame 1`, `Rectangle 2`)이 카드 안에 남아 있지 않다
- [ ] `ProductCard` 안 순서가 image → tag → 이름 → footer
- [ ] 이름을 길게 고치면 카드 높이가 늘어난다 (Hug 확인)
- [ ] Auto Layout ↔ flex 표 중 3개를 말로 설명할 수 있다
