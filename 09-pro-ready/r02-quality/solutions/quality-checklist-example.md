# 품질 점검표 — 동네 플리마켓 (R02 기본 과제 예시)

> 강사가 실제로 돌린 결과로 채운 예시예요. 성능 점수와 시간은 컴퓨터마다 달라요.
> 도구: Chrome DevTools 기기 모드, Lighthouse 13.6 (Mobile, Navigation), ESLint(`npm run lint`), Nu HTML 검사기(text input)

- 점검 날짜: 2026-11-14
- 점검한 주소: http://localhost:3000 (`npm run build` → `npm run start`)
- 점검한 페이지: `/`

## 1. 반응형 — DevTools 기기 모드

| 페이지 | 320px | 768px | 1280px | 메모 |
|---|---|---|---|---|
| `/` (고치기 전) | ❌ 가로 스크롤 (`scrollWidth` 496 > 320) | ✅ | ✅ | 범인: `div.flex.w-[480px]` (장소·시간 상자) |
| `/` (고친 뒤) | ✅ | ✅ | ✅ | `w-[480px]` 삭제, `flex-col sm:flex-row` |

## 3. Lighthouse

| 페이지 | 성능 | 접근성 | 권장사항 | 검색엔진 최적화 |
|---|---|---|---|---|
| `/` (고치기 전) | 63 | 69 | 100 | 82 |
| `/` (고친 뒤) | 67 | 100 | 100 | 100 |

| 분류 | 항목 (영어 원문) | 고친 방법 |
|---|---|---|
| 접근성 | Buttons do not have an accessible name | 하트 버튼에 `aria-label="관심 행사로 저장"` |
| 접근성 | Background and foreground colors do not have a sufficient contrast ratio. (2.6, `#99a1af` on `#ffffff`) | `text-gray-400` → `text-text-muted` (`#6b7280`). 흰 상자(`bg-surface`) 안이라 대비 4.83로 통과 |
| 접근성 | Heading elements are not in a sequentially-descending order | `h3` → `h2` |
| 접근성 | `<html>` element does not have a `[lang]` attribute | `<html lang="ko">` |
| 접근성 | Image elements do not have `[alt]` attributes | `next/image` + `alt` |
| 접근성 | Lists do not contain only `<li>` elements … | 안내 문장 `<div>`를 목록 밖 `<p>`로 |
| 접근성 | Touch targets do not have sufficient size or spacing. (Lighthouse에서 실제로 뜸) | 하트 버튼 `size-11` — F06 터치 크기 규칙 44px로 |
| SEO | Document does not have a meta description | `metadata.description` 추가 |
| 성능 | LCP request discovery | 첫 사진 `loading="eager"` + `fetchPriority="high"` |

## 6. ESLint

| 고치기 전 | 고친 뒤 |
|---|---|
| `5:28 error Unexpected any. Specify a different type  @typescript-eslint/no-explicit-any`<br>`5:40 error Unexpected any. …  @typescript-eslint/no-explicit-any`<br>`10:9 warning 'maxSellers' is assigned a value but never used  @typescript-eslint/no-unused-vars`<br>`16:7 warning Using <img> could result in slower LCP …  @next/next/no-img-element`<br>`16:7 warning img elements must have an alt prop …  jsx-a11y/alt-text`<br>`✖ 5 problems (2 errors, 3 warnings)` | 출력 없음 (0개) — `any`→`string`, 안 쓰는 `maxSellers` 삭제, `<img>`→`Image`+`alt` |

## 7. HTML 검사

| 메시지 (고치기 전) | 종류 | 우리 코드? | 고친 방법 |
|---|---|---|---|
| An "img" element must have an "alt" attribute, except under certain conditions. … | Error | 예 | `alt` 추가 |
| Element "div" not allowed as child of element "ul" in this context. (Suppressing further errors from this subtree.) | Error | 예 | 목록 밖으로 |
| The element "button" must not appear as a descendant of the "a" element. | Error | 예 | `Link` 하나만 |
| Consider adding a "lang" attribute to the "html" start tag … | Warning | 예 | `lang="ko"` |
| Trailing slash on void elements has no effect … | Info | 아니요 (Next.js가 만든 `<meta … />`) | 넘어감 |

> 참고: 검사기 버전에 따라 Next.js가 만든 `<link rel="preload" … fetchpriority>` 줄에 대한 메시지가 나올 수 있어요. 우리가 쓴 코드가 아니라 적기만 했어요.

## 8. 빌드

- [x] `npm run build` 성공
- [x] 콘솔 빨간 오류 없음

## 다음에 고칠 것

| 항목 | 이유 | 담당 | 언제 |
|---|---|---|---|
| 성능 점수 60점대 | 대부분 Next.js·글꼴 기본 코드(Reduce unused JavaScript 등). 페이지가 작아서 우리가 줄일 것이 적음 | — | 배포 주소로 다시 측정 |
