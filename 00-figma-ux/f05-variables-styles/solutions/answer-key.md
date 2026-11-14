# F05 정답 기준과 점검표

## 기본 과제
### 할 일 1 답
| Figma 이름 | 코드 표기 |
|---|---|
| `color/primary-subtle` | `var(--color-primary-subtle)` |
| `color/on-primary` | `var(--color-on-primary)` |
| `space/xs` | `var(--spacing-xs)` ← `space` 가 아니라 `spacing` |
| `space/lg` | `var(--spacing-lg)` |
| `radius/lg` | `var(--radius-lg)` |

가장 많이 틀리는 곳: `var(--space-xs)`. W17·Day 25 CSS 이름은 `--spacing-` 이에요. Day 25에서 Tailwind가 `--spacing-*` 이름을 보고 `p-lg`, `gap-md` 같은 클래스를 만들기 때문에 정한 약속이에요.

### 할 일 2~4 기준
| 할 일 | 통과 기준 |
|---|---|
| 2. Tag | 두 변형 모두 Fill·글자·Padding·모서리가 변수, 글자 스타일 `Caption` |
| 3. 색 견본 | 8개, 사각형 Fill이 숫자가 아닌 **변수**, Dark 복제본이 저절로 어두운 색 |
| 4. 다크 구멍 | `card-sheet` 에 Dark를 줬을 때 안 바뀌는 곳 0개. 자주 나오는 곳: `card-sheet` 배경(숫자 FFFFFF 그대로 → `color/background` 연결) |

## 도전 과제 예시 답 (다른 값도 대비 기준만 넘으면 정답)
| 모드 | 값 | 배경 | 대비 |
|---|---|---|---|
| Light | `DC2626` | FFFFFF | 약 4.8 : 1 |
| Dark | `F87171` | 1F2937 | 약 5.3 : 1 |

(검사기마다 소수점 아래가 조금 다를 수 있어요. 4.5를 넘는지만 확인하세요.)

## 강사 점검표
- [ ] 변수 이름 15개가 Day 25 표와 **글자까지** 같다 (특히 `primary-subtle`, `on-primary`, `text-muted`)
- [ ] 값이 Day 25 표와 같다 (Light)
- [ ] 모드 이름이 `Light` / `Dark`
- [ ] 텍스트 스타일 이름이 `Title`·`Body`·`Label`·`Caption` (첫 글자 대문자)
- [ ] Dev Mode에서 코드 표기가 보인다

## 도전 과제 2 (선택) 기준 — 토큰 두 층
- `primitives` 컬렉션이 `tokens` 와 **따로** 있다.
- `color/primary` 의 값이 숫자가 아니라 별칭: Light → `blue/600`, Dark → `blue/400`. `color/primary-subtle`: Light → `blue/50`, Dark → `blue/950`.
- 별칭으로 바꾼 뒤 화면 모양이 **그대로**다.
- 기본 색을 바꾸면 쓰임 이름을 쓰는 곳이 모두 따라 바뀌는 것을 확인했다.
- 강사 완성본 파일에는 9개 색 모두 별칭으로 연결된 `primitives`(15개, Tailwind 팔레트 이름)가 있어요. 이 파일은 F07까지 끝난 모습이라 도전 과제 2까지 포함돼 있어요.
