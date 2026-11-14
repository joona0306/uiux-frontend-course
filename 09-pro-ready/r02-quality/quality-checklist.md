# 품질 점검표 — ____ (프로젝트 이름)

> 이 파일을 프로젝트의 `docs/quality-checklist.md` 로 복사해서 씁니다. (R02에서 처음 쓰고, R05·프로젝트 1·2에서 다시 써요)
> 점검할 때마다 **날짜·주소·도구 결과를 숫자와 문장 그대로** 적어요. "괜찮아 보임"이 아니라 "320px 가로 스크롤 없음"처럼.
> 방법은 R02 README의 Step 번호를 따라가세요.

- 점검 날짜:
- 점검한 사람:
- 점검한 주소: (배포 주소 `https://____.vercel.app` 권장. 로컬이면 `npm run build` → `npm run start` 로 연 주소)
- 점검한 페이지: `/` , `/____` , `/____`

## 1. 반응형 — DevTools 기기 모드 (R02 Step 1)

| 페이지 | 320px | 768px | 1280px | 메모 |
|---|---|---|---|---|
| `/` | ☐ 가로 스크롤 없음 ☐ 글자 잘림 없음 | ☐ | ☐ | |
| | | | | |

- [ ] 콘솔 확인 `document.documentElement.scrollWidth > document.documentElement.clientWidth` → 세 너비 모두 `false`
- [ ] 메뉴·모달·슬라이드가 320px에서도 쓸 수 있다
- [ ] Figma 시안의 모바일·데스크톱 프레임과 배치가 같다 (다르면 이유를 메모)

## 2. 키보드·움직임 (R01 점검표, R02 Step 6)

- [ ] `Tab` 순서가 화면 순서와 같고, 포커스가 항상 보인다
- [ ] 메뉴·모달은 `Esc`로 닫히고 포커스가 연 버튼으로 돌아온다
- [ ] 글자 없는 버튼에 `aria-label`이 있다
- [ ] Rendering 탭 `prefers-reduced-motion: reduce` 에서 큰 움직임이 멈춘다

## 3. Lighthouse (R02 Step 2) — 모바일, 시크릿 창

| 페이지 · 주소 | 성능 | 접근성 | 권장사항 | 검색엔진 최적화 |
|---|---|---|---|---|
| `/` · 로컬 | | | | |
| `/` · 배포 주소 | | | | |
| | | | | |

통과 못 한 항목 (Lighthouse 문장 그대로):

| 페이지 | 분류 | 항목 (영어 원문) | 고친 방법 | 다시 돌린 결과 |
|---|---|---|---|---|
| | 접근성 | | | |

> 성능 점수는 돌릴 때마다 조금씩 달라요. 2~3번 돌려 **가운데 값**을 적고, 점수보다 **항목**을 고쳐요.

## 4. 색 대비 (R02 Step 3)

- [ ] Lighthouse `color-contrast` 통과
- [ ] 의심되는 글자는 DevTools 색 선택기의 **Contrast ratio** 로 확인 (본문 4.5 이상)
- [ ] 회색 페이지 바탕(`bg-background`) 위 글자는 `text-text`, 보조 글자색(`text-text-muted`)은 흰 바탕(`bg-surface`) 안에서만
- 고친 곳: `____` (`text-text-muted` → `text-text` / 흰 상자 안으로)

## 5. 이미지 (R02 Step 4·5)

- [ ] 모든 `Image` 에 `alt` (꾸밈용이면 `alt=""`)
- [ ] 첫 화면의 큰 사진에 `loading="eager"` + `fetchPriority="high"`
- [ ] 폭이 화면에 따라 바뀌는 사진에 `sizes`
- [ ] `public/images/` 파일 하나가 너무 크지 않다 (사진 기준 대략 수백 KB 이하, 큰 원본은 줄여서 넣기)

## 6. ESLint (R02 Step 7)

- [ ] `npm run lint` → error·warning 0개 (`any`·안 쓰는 변수 포함)
- 남긴 경고가 있다면 이유:

## 7. HTML 검사 — W3C (R02 Step 8)

검사 주소: https://validator.w3.org/nu/ → 배포 주소 입력

> 검사기 판에 따라 표준 속성 `fetchpriority`·`imagesrcset` 이 Error로 나올 수 있어요. 이 두 가지는 기록만 하고 예외로 둬요.

| 페이지 | Error 수 | Warning 수 | 우리 코드에서 난 것 | 고친 방법 |
|---|---|---|---|---|
| `/` | | | | |

> `Trailing slash on void elements` 같은 **Info** 와, Next.js가 자동으로 만든 `<link>`·`<script>` 줄의 메시지는 우리 코드가 아니라서 적기만 하고 넘어가요.

## 8. 빌드·배포

- [ ] `npm run build` 성공
- [ ] 배포 주소에서 모든 페이지가 열린다 (휴대폰으로도 한 번)
- [ ] 브라우저 콘솔(F12)에 빨간 오류가 없다

## 다음에 고칠 것 (이번에 못 고친 것)

| 항목 | 이유 | 담당 | 언제 |
|---|---|---|---|
| | | | |
