# F04 정답 기준과 점검표

## 기본 과제
| 할 일 | 통과 기준 | 이유 |
|---|---|---|
| 1. 와이어프레임 버튼 | `wf-detail` 버튼이 ◇ 인스턴스, `label` 오버라이드, W Fill | 인스턴스 **크기 설정**(Fill)은 Variant가 아니라 그 자리의 배치예요. 코드에서는 `fullWidth` 같은 prop으로 옮겨요 |
| 2. 카드 8개 | 인스턴스 8개(분리 안 함), 데이터 표와 글자·사진 일치 | 분리하면 원본 수정이 안 따라와요 |
| 3. Tag 세트 | 변형 2개, 속성 `tone`, Text 속성 `label` | |
| 4. 속성 표 | 아래와 같음 | |

할 일 4 답:
| 속성 이름 | 종류 | 값 / 기본값 |
|---|---|---|
| `tone` | Variant | `primary` / `neutral` (기본 primary — 왼쪽 위 변형) |
| `label` | Text | 기본 `상의` |

## 도전 과제
| 레이어 | 설정 |
|---|---|
| `FilterButton/true` | Fill 2563EB · Stroke 1 2563EB **0%** · 글자 FFFFFF |
| `FilterButton/false` | Fill FFFFFF · Stroke 1 E5E7EB 100% · 글자 111827 |
| 공통 | Horizontal · Hug · Padding 8·16 · 모서리 8 · 14/20 Bold |

`true` 에도 투명 Stroke를 줘야 두 상태의 크기가 같아요. 안 주면 버튼을 누를 때마다 줄 전체가 2px씩 들썩여요.

## 강사 점검표
- [ ] 메인 컴포넌트가 모두 `Components` 페이지에만 있다 (다른 페이지엔 인스턴스만)
- [ ] Button 변형 8개 이름이 `Button/variant/size/disabled` 순서이고, 속성 이름이 소문자 `variant`·`size`·`disabled`
- [ ] primary 변형에 불투명도 0% Stroke가 있다 (secondary와 크기 같음)
- [ ] `showIcon` 기본값 false → 기본 버튼에 아이콘이 안 보인다
- [ ] 카드 8개가 분리되지 않은 인스턴스다
