# UIUX 프론트엔드 과정 — 109일

비전공 UIUX 디자인 훈련생이 **실무에서 일하는 순서대로** 기술을 익히는 과정입니다.
시안을 만들고 → 웹으로 구현하고 → 동작을 붙이고 → 팀으로 관리하고 → 배포하고 → 데이터를 봅니다.

- **1–80일 수업**: 강의 + 직접 타이핑 + 실습
- **81–108.5일 프로젝트 1·2 (연속)**: 강의 없이 팀(3명)이 직접 진행하고, 강사는 그날 할 일을 주고 피드백합니다.
- 설계 기준: [docs/109일-설계.md](docs/109일-설계.md) · 지금 기수 일정(18일차부터): [docs/현재-기수-일정표.md](docs/현재-기수-일정표.md)

## 이 자료로 공부하는 법

1. 그날 폴더의 `README.md`를 위에서부터 읽습니다.
2. **✍️ 따라 치기** 코드는 복사하지 말고 직접 칩니다. 오타가 나고 고치는 과정이 공부입니다.
3. 막히면 `examples/`의 완성본을 열어 **한 줄씩** 비교합니다. README의 Step 번호와 같은 주석을 찾으면 됩니다.
4. **🔧 바꿔보기**로 값을 바꿔 보고, **실습 과제**(`exercises/`)를 스스로 풉니다.
5. 다 푼 다음에 `solutions/`와 비교합니다.

> 자료 폴더 이름의 "Day 01" 같은 번호는 **자료 회차 번호**예요(예전 35회차 자료). 실제 수업 순서는 아래 표의 **과정 일차**를 따르세요.

## 준비물
- VS Code, Chrome (1일차부터) — VS Code 확장 **Live Server** (1–48일차)
- Figma 계정 — **Education 플랜**(교육 인증은 기관이 훈련생 명단을 제출해 처리, F01 전에 Dev Mode가 켜지는지 확인) (22일차부터)
- Git, GitHub 계정 (46일차부터)
- Node.js LTS (49일차부터, 설치는 그날 자료에서 안내) — React·Next.js는 **TypeScript**로 배워요(JavaScript 기초 30–48일은 Vanilla JS). 처음 보는 TS 표기는 [실무 TypeScript 읽기 사전](docs/shared/ts-reading.md)
- Notion 계정 (78일차 팀 리허설부터)

## 목차

### 1. 웹 기초 — HTML·CSS (1–21일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 1 | W01. 웹의 원리와 작업 환경 | [00-web/w01-start](00-web/w01-start/README.md) |
| 2 | W02. HTML 문서 구조와 텍스트 | [00-web/w02-html-text](00-web/w02-html-text/README.md) |
| 3 | W03. 링크·이미지·목록·표 | [00-web/w03-html-media](00-web/w03-html-media/README.md) |
| 4 | W04. 시맨틱 태그와 접근성 기초 | [00-web/w04-html-semantic](00-web/w04-html-semantic/README.md) |
| 5 | W05. 폼 | [00-web/w05-html-form](00-web/w05-html-form/README.md) |
| 6 | W06. CSS 연결·선택자·우선순위 | [00-web/w06-css-selectors](00-web/w06-css-selectors/README.md) |
| 7 | W07. 단위·색·글자 | [00-web/w07-css-text](00-web/w07-css-text/README.md) |
| 8 | W08. 박스 모델 | [00-web/w08-css-box](00-web/w08-css-box/README.md) |
| 9 | W09. 배경·display·overflow | [00-web/w09-css-display](00-web/w09-css-display/README.md) |
| 10 | W10. Flexbox ① 방향·간격·정렬 | [00-web/w10-flex-1](00-web/w10-flex-1/README.md) |
| 11 | W11. Flexbox ② 늘이기·줄이기·줄바꿈, 레이아웃 실습 | [00-web/w11-flex-2](00-web/w11-flex-2/README.md) |
| 12 | W12. position | [00-web/w12-position](00-web/w12-position/README.md) |
| 13 | W13. Grid | [00-web/w13-grid](00-web/w13-grid/README.md) |
| 14 | W14. 반응형 ① 미디어쿼리·모바일 우선 | [00-web/w14-responsive](00-web/w14-responsive/README.md) |
| 15 | W15. 반응형 ② 유연한 이미지·단위·clamp·컨테이너 쿼리 맛보기 | [00-web/w15-responsive-2](00-web/w15-responsive-2/README.md) |
| 16 | W16. transition·transform·animation | [00-web/w16-motion](00-web/w16-motion/README.md) |
| 17 | W17. CSS 변수와 코드 정리 | [00-web/w17-css-variables](00-web/w17-css-variables/README.md) |
| 18 | W18. 퍼블리싱 실습 ① 시안 읽기·토큰·마크업 | [00-web/w18-publishing-1](00-web/w18-publishing-1/README.md) |
| 19 | W19. 퍼블리싱 실습 ② 배치와 반응형 | [00-web/w19-publishing-2](00-web/w19-publishing-2/README.md) |
| 20 | W20. 퍼블리싱 실습 ③ 움직임·접근성·품질 점검 | [00-web/w20-publishing-3](00-web/w20-publishing-3/README.md) |
| 21 | W21. 웹 기초 점검 | [00-web/w21-checkpoint](00-web/w21-checkpoint/README.md) |

### 2. Figma·UX (22–29일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 22 | F01. Figma 기초와 Auto Layout | [00-figma-ux/f01-figma-basics](00-figma-ux/f01-figma-basics/README.md) |
| 23 | F02. 서비스 분석과 사용자 리서치 | [00-figma-ux/f02-ux-research](00-figma-ux/f02-ux-research/README.md) |
| 24 | F03. 사용자 여정·IA·와이어프레임·요구사항 | [00-figma-ux/f03-ux-structure](00-figma-ux/f03-ux-structure/README.md) |
| 25 | F04. 컴포넌트와 Variants | [00-figma-ux/f04-components](00-figma-ux/f04-components/README.md) |
| 26 | F05. Variables와 스타일 (디자인 토큰) | [00-figma-ux/f05-variables-styles](00-figma-ux/f05-variables-styles/README.md) |
| 27 | F06. 반응형 프레임·앱 UI·디자인 시스템 | [00-figma-ux/f06-responsive-system](00-figma-ux/f06-responsive-system/README.md) |
| 28 | F07. 인터랙션 프로토타입과 사용성 테스트 | [00-figma-ux/f07-prototype](00-figma-ux/f07-prototype/README.md) |
| 29 | F08. AI 디자인 도구 활용 | [00-figma-ux/f08-ai-design](00-figma-ux/f08-ai-design/README.md) |

### 3. JavaScript (30–45일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 30 | Day 01. JavaScript 첫걸음 — 콘솔, 변수, 자료형, 연산자 | [01-javascript/day01-variables](01-javascript/day01-variables/README.md) |
| 31 | Day 02. 조건문과 반복문 — 상황에 따라, 여러 번 | [01-javascript/day02-conditions-loops](01-javascript/day02-conditions-loops/README.md) |
| 32 | Day 03. 함수 — 자주 쓰는 코드에 이름 붙이기 | [01-javascript/day03-functions](01-javascript/day03-functions/README.md) |
| 33 | Day 04. 배열과 객체 — 상품 목록 데이터 다루기 | [01-javascript/day04-arrays-objects](01-javascript/day04-arrays-objects/README.md) |
| 34 | JS 복습 ① 배열·객체 집중 | [01-javascript/day04a-review](01-javascript/day04a-review/README.md) |
| 35 | Day 05. DOM — JavaScript로 화면 바꾸기 | [01-javascript/day05-dom](01-javascript/day05-dom/README.md) |
| 36 | Day 06. 이벤트 — 누르면 반응하는 화면 | [01-javascript/day06-events](01-javascript/day06-events/README.md) |
| 37 | JS 인터랙션 ① 모바일 메뉴·탭·아코디언 | [01-javascript/day06a-interaction-1](01-javascript/day06a-interaction-1/README.md) |
| 38 | JS 인터랙션 ② 슬라이드(캐러셀)·모달 | [01-javascript/day06b-interaction-2](01-javascript/day06b-interaction-2/README.md) |
| 39 | JS 폼 검사 | [01-javascript/day06c-form-validation](01-javascript/day06c-form-validation/README.md) |
| 40 | Day 07. 모듈과 fetch — 파일 나누기, 데이터 불러오기 | [01-javascript/day07-modules-fetch](01-javascript/day07-modules-fetch/README.md) |
| 41 | Day 08. 종합 실습 — 상품 카드 목록 앱 | [01-javascript/day08-product-app](01-javascript/day08-product-app/README.md) |
| 42 | JS 디버깅 연습 (DevTools·오류 읽기) | [01-javascript/day08a-debugging](01-javascript/day08a-debugging/README.md) |
| 43 | JS 종합 복습 | [01-javascript/day08b-review](01-javascript/day08b-review/README.md) |
| 44 | JS 마무리 실습 — 퍼블리싱 실습 페이지에 동작 붙이기 | [01-javascript/day08c-final-practice](01-javascript/day08c-final-practice/README.md) |
| 45 | JS 점검 (보충·평가) | [01-javascript/checkpoint](01-javascript/checkpoint/README.md) |

### 4. Git·GitHub 협업 (46–48일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 46 | Day 09. Git 첫걸음 — 내 작업에 "버전 기록" 남기기 | [02-git/day09-git-basics](02-git/day09-git-basics/README.md) |
| 47 | Day 10. GitHub — 내 기록을 인터넷에 올리고, 웹사이트로 배포하기 | [02-git/day10-github](02-git/day10-github/README.md) |
| 48 | Day 27. GitHub 협업 — 브랜치, Pull Request, 충돌 해결 | [07-github-collab/day27-branch-pr](07-github-collab/day27-branch-pr/README.md) |

### 5. React (49–62일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 49 | Day 11. React 시작 — Vite로 프로젝트 만들고 JSX 쓰기 | [03-react-basic/day11-react-start](03-react-basic/day11-react-start/README.md) |
| 50 | Day 12. 컴포넌트와 props — 화면을 부품으로 나누기 | [03-react-basic/day12-components-props](03-react-basic/day12-components-props/README.md) |
| 51 | Day 13. state와 이벤트 — 누르면 바뀌는 화면 | [03-react-basic/day13-state-events](03-react-basic/day13-state-events/README.md) |
| 52 | Day 14. 조건부 렌더링과 목록 — 상품 카드 목록 그리기 | [03-react-basic/day14-conditional-list](03-react-basic/day14-conditional-list/README.md) |
| 53 | Day 15. 폼 다루기 — 제어 컴포넌트와 state 끌어올리기 | [03-react-basic/day15-forms](03-react-basic/day15-forms/README.md) |
| 54 | React 복습 ① state·props·폼 | [03-react-basic/day15a-review](03-react-basic/day15a-review/README.md) |
| 55 | Day 16. useEffect와 fetch — Day 08 상품 앱을 React로 다시 만들기 | [03-react-basic/day16-effect-fetch](03-react-basic/day16-effect-fetch/README.md) |
| 56 | React 실습 — 상품 앱 기능 늘리기 | [03-react-basic/day16a-practice](03-react-basic/day16a-practice/README.md) |
| 57 | Day 17. React Router — 한 앱 안에 여러 페이지 만들기 | [04-react-advanced/day17-router](04-react-advanced/day17-router/README.md) |
| 58 | Day 18. CSS Modules — 이 스타일은 이 컴포넌트에서만 | [04-react-advanced/day18-css-modules](04-react-advanced/day18-css-modules/README.md) |
| 59 | Day 19. Tailwind CSS — Figma 속성 값을 class로 바로 쓰기 | [04-react-advanced/day19-tailwind](04-react-advanced/day19-tailwind/README.md) |
| 60 | React 복습 ② Router·스타일링 | [04-react-advanced/day19a-review](04-react-advanced/day19a-review/README.md) |
| 61 | Day 20. 미니 프로젝트 — 나의 포트폴리오 사이트 | [04-react-advanced/day20-mini-portfolio](04-react-advanced/day20-mini-portfolio/README.md) |
| 62 | React 점검 (보충·평가) | [04-react-advanced/checkpoint](04-react-advanced/checkpoint/README.md) |

### 6. Next.js와 Figma → 코드 (63–70일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 63 | Day 21. Next.js 시작 — 폴더가 곧 주소가 되는 React | [05-nextjs/day21-next-start](05-nextjs/day21-next-start/README.md) |
| 64 | Day 22. 동적 라우트 — 폴더 하나로 상세 페이지 여러 개 | [05-nextjs/day22-dynamic-routes](05-nextjs/day22-dynamic-routes/README.md) |
| 65 | Day 23. 서버 컴포넌트 vs 클라이언트 컴포넌트 | [05-nextjs/day23-server-client](05-nextjs/day23-server-client/README.md) |
| 66 | Day 24. Tailwind 정리 · 포트폴리오 옮기기 · Vercel 배포 | [05-nextjs/day24-deploy](05-nextjs/day24-deploy/README.md) |
| 67 | Next.js 복습 | [05-nextjs/day24a-review](05-nextjs/day24a-review/README.md) |
| 68 | Next.js 실습 — next-shop 기능 늘리기 | [05-nextjs/day24b-practice](05-nextjs/day24b-practice/README.md) |
| 69 | Day 25. Figma → 코드 ① 디자인 토큰과 Auto Layout | [06-figma-to-code/day25-tokens-layout](06-figma-to-code/day25-tokens-layout/README.md) |
| 70 | Day 26. Figma → 코드 ② 컴포넌트·Variants → React props, 반응형 화면 | [06-figma-to-code/day26-components](06-figma-to-code/day26-components/README.md) |

### 7. 실무 준비 (71–80일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 71 | R01. React 인터랙션과 접근성 (모바일 메뉴·모달·슬라이드) | [09-pro-ready/r01-react-interaction](09-pro-ready/r01-react-interaction/README.md) |
| 72 | R02. 반응형·품질 점검 (DevTools 기기 모드, Lighthouse, ESLint, HTML 검사) | [09-pro-ready/r02-quality](09-pro-ready/r02-quality/README.md) |
| 73 | R03. AI 코딩 도구 활용 | [09-pro-ready/r03-ai-coding](09-pro-ready/r03-ai-coding/README.md) |
| 74 | R04. 운영 데이터 (GA4 이벤트) | [09-pro-ready/r04-analytics](09-pro-ready/r04-analytics/README.md) |
| 75–77 | R05. 개인 실습: 내 시안 한 화면을 Next.js로 끝까지 (3일) | [09-pro-ready/r05-solo-build](09-pro-ready/r05-solo-build/README.md) |
| 78–79 | R06. 팀 리허설 (3명, 2일) | [09-pro-ready/r06-team-rehearsal](09-pro-ready/r06-team-rehearsal/README.md) |
| 80 | R07. 프로젝트 준비 | [09-pro-ready/r07-project-prep](09-pro-ready/r07-project-prep/README.md) |

### 8. 프로젝트 (81–109일)
| 과정 일차 | 주제 | 자료 |
|---|---|---|
| 81–91 | 프로젝트 1 · 상용 서비스 클론 (11일) | [10-project-1-clone](10-project-1-clone/README.md) |
| 92–108.5 | 프로젝트 2 · 반응형 웹사이트 (17.5일) | [11-project-2-web](11-project-2-web/README.md) |
| 108.5–109 | 정리 | [11-project-2-web](11-project-2-web/README.md) |

팀 작업 공통 자료(스타터, 양식, 평가표): [08-team-project](08-team-project/README.md)

## 강사·작성자용 문서
- [docs/109일-설계.md](docs/109일-설계.md) — 109일 배치, 단원 사이 연결, 최신 흐름 반영 원칙
- [docs/현재-기수-일정표.md](docs/현재-기수-일정표.md) — 지금 기수(18일차부터)용 92일 일정
- [CURRICULUM.md](CURRICULUM.md) — 단원별 목표와 흐름 요약
- [docs/작성가이드.md](docs/작성가이드.md) — 자료 형식, 타이핑 학습 규칙, 검토 기준
- [docs/TS-도입-설계.md](docs/TS-도입-설계.md) — React부터 TypeScript로 배우는 기준, 회차별 TS 개념 지도
- [docs/작성자-공통지시.md](docs/작성자-공통지시.md) — 자료를 고치거나 늘릴 때의 공통 지시
- [docs/shared/](docs/shared/) — 여러 회차가 같이 쓰는 데이터·스타일·그림(`images/`) 기준 파일
- [08-team-project/instructor-guide.md](08-team-project/instructor-guide.md) — 강사용 진행 가이드 (Figma Education 사전 준비 포함)
- [08-team-project/topic-examples.md](08-team-project/topic-examples.md) — 팀 프로젝트 주제 예시

## 기준 버전 (2026-11-14 확인)
React 19.3 · Vite 8.3 · React Router 8.5 · Tailwind CSS 4.3 · Next.js 16.4 · Node.js LTS 26
