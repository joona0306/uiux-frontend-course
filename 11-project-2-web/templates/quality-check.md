# 품질 점검표 — ____ (팀 이름)

> D13에 페이지를 나눠 채워요. 도구 쓰는 법은 [R02 반응형·품질 점검](../../09-pro-ready/r02-quality/)에서 배운 그대로이고, 이 표는 R02 [품질 점검표](../../09-pro-ready/r02-quality/quality-checklist.md)에 프로젝트 2 항목(768 구조표, 실제 휴대폰, 인터랙션)을 더한 것이에요.
> 점검은 **배포 주소**(또는 `npm run build` → `npm run start` 로 연 주소)에서 해요. 결과는 "괜찮아 보임"이 아니라 숫자와 문장 그대로 적어요.
> 점수 자체보다 **지적된 항목을 읽고, 고칠 수 있는 것을 고치는 것**이 목표예요. 고칠 것은 버그 이슈로 남기고 이슈 번호를 적어요.

## 1. 저장소 전체 (깃 관리자)
| 점검 | 명령·도구 | 기준 | 결과 | 이슈 |
|---|---|---|---|---|
| 빌드 | `npm run build` (최신 `main`) | 성공 | [ ] |  |
| 코드 규칙 | `npm run lint` | 메시지 없이 끝남 | [ ] |  |
| 쓰지 않는 import·변수 | VS Code에서 흐리게 보이는 줄 (lint가 이 설정에서는 잡지 않음) | 없음 | [ ] |  |
| `console.log`, 주석 처리된 옛 코드 | `Ctrl + Shift + F` 로 `console.log` 검색 | 없음 | [ ] |  |
| 직접 값 클래스 | `Ctrl + Shift + F` 로 `-[#` 검색 (예: `bg-[#...]`) | 이유 있는 것만 | [ ] |  |
| 배포 주소 = 최신 `main` | Vercel **Deployments** | 마지막 머지가 배포됨 | [ ] |  |

## 2. 페이지별 점검 (페이지 담당이 아닌 사람이)

### 페이지: ____ (`/____`) — 점검한 사람: ____
| 점검 | 도구 | 기준 | 결과 | 이슈 |
|---|---|---|---|---|
| HTML 검사 (R02 Step 8) | W3C 검사기 https://validator.w3.org/nu/ → **address** 에 배포 주소 | 우리 코드에서 난 오류(Error) 0. Info와 Next.js가 자동으로 만든 `<link>`·`<script>` 줄의 메시지는 적기만. 검사기 판에 따라 표준 속성 `fetchpriority`·`imagesrcset` 이 Error로 나올 수 있어요. 이 두 가지는 기록만 하고 예외로 둬요. | 오류 __, 경고 __ |  |
| Lighthouse 접근성 (R02 Step 2) | Chrome DevTools **Lighthouse** 탭, 모바일, 시크릿 창 | 지적 항목을 영어 원문 그대로 적고 고친 뒤 다시 돌리기 | 점수 __ |  |
| Lighthouse 성능 | 같은 화면, 2~3번 돌려 **가운데 값** | 점수보다 항목(큰 이미지, `sizes`, 첫 화면 사진 `loading="eager"`) | 점수 __ |  |
| 320 · 375 모바일 (R02 Step 1) | DevTools 기기 모드 | 가장 좁은 320에서도 가로 스크롤 없음(콘솔 `document.documentElement.scrollWidth > document.documentElement.clientWidth` → `false`), 375는 시안 배치와 같음 | [ ] |  |
| 768 태블릿 | DevTools 기기 모드 | 기기별 구조표 2절과 같음 | [ ] |  |
| 1280 · 1440 데스크톱 | DevTools 기기 모드 / 브라우저 | 1280에서 깨지지 않음, 1440은 시안과 같음, 콘텐츠 최대 너비 | [ ] |  |
| 실제 휴대폰 | 배포 주소를 휴대폰으로 | 글자 크기, 버튼 누르기, 메뉴·모달 | [ ] |  |
| 키보드 | `Tab`·`Enter`·`Esc` | 모든 링크·버튼에 갈 수 있고 위치가 보임, 모달 `Esc` 로 닫힘 | [ ] |  |
| 대비 (R02 Step 3) | Lighthouse `color-contrast`, DevTools 색 선택기 **Contrast ratio** | 본문 4.5 이상. **보조 글자색(`text-text-muted`)은 흰 바탕(`bg-surface`) 위에서만** 써요 — 스타터 값 `#6b7280` 은 흰 바탕에서 4.83이지만 회색 페이지 배경 `#f3f4f6` 위에서는 4.39로 모자라요 | [ ] |  |
| 이미지 `alt` | 코드 | 모두 의미 있음 | [ ] |  |
| 제목 순서 | 코드 / Lighthouse | `<h1>` 하나, 순서대로 | [ ] |  |
| 움직임 줄이기 (R02 Step 6) | DevTools `Ctrl + Shift + P` → `rendering` → **Show Rendering** → **Emulate CSS media feature prefers-reduced-motion** 을 `reduce` 로 | 슬라이드·모달의 큰 움직임이 멈춤 | [ ] |  |
| 끝자락 | 빈 결과, 긴 제목, 없는 주소 | 무너지지 않음 | [ ] |  |

### 페이지: ____ (`/____`) — 점검한 사람: ____
(위 표를 복사해서)

## 3. 요약 (발표·README용)
- HTML 검사 오류: 처음 __ → 지금 __
- Lighthouse 지적 중 고친 것:
- 남은 문제와 이유:
