# UIUX 과정 — JavaScript ~ 협업 프로젝트 강의 계획 (35일)

- 전제: 남은 CSS 진도는 별도(기존 자료)로 진행하고, 이 35일은 JavaScript 기초부터 시작한다.
- 하루 수업 8시간 기준.
- 자료 형식: 회차별 Markdown 1개 + 예제 코드.
- 결정 사항: Git을 React 앞에 둔다 / 스타일링은 CSS Modules → Tailwind 순서.

## 1. 전체 일정

| 단계 | 일차 | 기간 |
|---|---|---|
| 1. JavaScript 기초 | Day 01–08 | 8일 |
| 2. Git·GitHub 기초 (혼자 쓰기) | Day 09–10 | 2일 |
| 3. React 기초 | Day 11–16 | 6일 |
| 4. React 응용 + 스타일링 | Day 17–20 | 4일 |
| 5. Next.js | Day 21–24 | 4일 |
| 6. Figma → 코드 | Day 25–26 | 2일 |
| 7. GitHub 협업 | Day 27 | 1일 |
| 8. 협업 프로젝트 | Day 28–35 | 8일 |
| **합계** | | **35일** |

> 흐름의 핵심: Day 08에 JS로 만든 "카드 목록 + 필터" 앱을 Day 11~16에 React로 다시 만든다.
> 같은 결과물을 두 방식으로 만들면 "React가 왜 필요한지"를 직접 체감한다.

## 2. 단원별 상세

### 1단계 · JavaScript 기초 (Day 01–08)
디자이너 대상이므로 **화면을 움직이는 JS(DOM·이벤트)** 에 비중을 둔다.

| Day | 주제 | 실습 |
|---|---|---|
| 01 | JS 소개, `<script>` 연결, `console.log`, 변수(`let`/`const`), 자료형, 연산자 | 자기소개 정보 변수로 출력 |
| 02 | 조건문(`if`, `else if`, 논리 연산자, 삼항), 반복문(`for`, `while`) | 배송비 계산, 점수 → 등급, 구구단 |
| 03 | 함수 (선언식, 화살표 함수, 매개변수·반환값, 스코프), 템플릿 리터럴 | 가격 계산 함수 |
| 04 | 배열·객체, `for...of`, 구조 분해, 전개 연산자, `map`/`filter`/`find`/`forEach`, 문자열 `includes` | 상품 데이터 가공 |
| 05 | DOM 선택·조작 (`querySelector`, `textContent`, `innerHTML`, `classList`, 요소 생성) | 배열 → 카드 목록 화면에 그리기 |
| 06 | 이벤트 (`click`, `input`, `submit`, 이벤트 객체, 기본 동작 막기) | 탭 메뉴, 모달, 다크모드 토글 |
| 07 | 모듈(`import`/`export`), JSON, 비동기(`Promise`, `fetch`, `async`/`await`) | 로컬 JSON 파일(products.json) 불러오기 |
| 08 | **종합 실습**: fetch로 받은 데이터 → 카드 목록 + 검색·카테고리 필터 | (React 단원에서 재구현할 앱) |

React 진입 전 필수 문법 체크: 화살표 함수, 구조 분해, 전개 연산자, `map`/`filter`, `import`/`export`, `async`/`await` — 모두 Day 03~07에 포함.

### 2단계 · Git·GitHub 기초 (Day 09–10)
| Day | 주제 | 실습 |
|---|---|---|
| 09 | GitHub 가입·비공개(noreply) 이메일 설정, Git 개념, 설치·설정, `init`/`add`/`commit`/`log`/`status`, `.gitignore` | JS 실습 폴더를 저장소로 만들기 |
| 10 | GitHub 저장소, `remote`/`push`/`pull`/`clone`, README 작성, GitHub Pages 배포 | Day 08 앱을 Pages로 배포 |

이후 모든 실습은 **매 회차 커밋·푸시**를 과제 제출 방식으로 쓴다.

### 3단계 · React 기초 (Day 11–16)
| Day | 주제 | 실습 |
|---|---|---|
| 11 | React가 필요한 이유, Vite로 프로젝트 생성, 폴더 구조, JSX 규칙 | 정적 프로필 카드 |
| 12 | 컴포넌트 나누기, props, children | 버튼·카드 컴포넌트 |
| 13 | `useState`, 이벤트 처리 | 카운터, 좋아요 버튼, 토글 |
| 14 | 조건부 렌더링, 목록과 `key` | 카드 목록 렌더링 |
| 15 | 폼 입력 다루기(제어 컴포넌트), state 끌어올리기 | 할 일 목록 앱 |
| 16 | `useEffect`, fetch로 데이터 불러오기 | **Day 08 앱을 React로 재구현** |

### 4단계 · React 응용 + 스타일링 (Day 17–20)
| Day | 주제 | 실습 |
|---|---|---|
| 17 | React Router — 여러 페이지, 동적 경로, 링크 | 목록 → 상세 페이지 |
| 18 | **CSS Modules** — 이미 배운 CSS를 컴포넌트 단위로 | 재구현 앱에 스타일 적용 |
| 19 | **Tailwind CSS** — 유틸리티 클래스, 반응형, 상태(hover 등) | 같은 화면을 Tailwind로 다시 |
| 20 | 미니 프로젝트 (개인): 포트폴리오(Home·About·Projects·상세) | GitHub 제출 |

### 5단계 · Next.js (Day 21–24)
| Day | 주제 | 실습 |
|---|---|---|
| 21 | Next.js란, 프로젝트 생성, App Router: `page`/`layout`, `Link` | 3페이지 사이트 뼈대 |
| 22 | 동적 라우트, `Image`, 글꼴, 메타데이터 | 상세 페이지 |
| 23 | 서버 컴포넌트 vs 클라이언트 컴포넌트(`"use client"`), 데이터 불러오기 | 상품 목록 앱을 Next.js로(로컬 JSON을 서버 컴포넌트에서 읽기 + 좋아요·필터는 클라이언트 컴포넌트) |
| 24 | Tailwind 적용, Vercel 배포 | Day 20 미니 프로젝트를 Next.js로 옮겨 배포 |

### 6단계 · Figma → 코드 (Day 25–26)
| Day | 주제 | 실습 |
|---|---|---|
| 25 | 수치 읽기(Education 플랜이라 Dev Mode 사용 — 무료 플랜이면 오른쪽 사이드바), Figma 변수(색·글꼴·간격) → CSS 변수 / Tailwind 테마, Auto Layout ↔ Flex 대응 | 디자인 토큰 파일 만들기 |
| 26 | Figma 컴포넌트·Variants ↔ React 컴포넌트·props 대응, 반응형 프레임 → 반응형 코드, Dev resource로 Figma 컴포넌트에 GitHub 코드 링크 붙이기 | 시안 1화면을 컴포넌트 단위로 구현 |

### 7단계 · GitHub 협업 (Day 27)
- 브랜치 만들기·이동, Pull Request, 코드 리뷰, 머지, 충돌 해결
- 이슈·프로젝트 보드로 업무 나누기, 브랜치 이름·커밋 메시지 규칙
- PR·이슈에 Figma 시안 링크 붙이기 (팀 프로젝트 템플릿에 칸이 있음)
- 실습: 조별로 한 저장소에서 각자 페이지 하나씩 PR → 일부러 충돌 내고 해결

### 8단계 · 협업 프로젝트 (Day 28–35, 4~5명 팀)
| Day | 할 일 |
|---|---|
| 28 | 주제 선정, 기능 목록, 역할 분담, 이슈 등록 |
| 29 | Figma 시안 + 디자인 토큰 + 공통 컴포넌트 정의, 이슈에 시안 링크·컴포넌트 머지 후 Dev resource 규칙 |
| 30–33 | 기능별 브랜치 → PR → 리뷰 → 머지 반복 (매일 아침 10분 스탠드업) |
| 34 | 통합, 버그 수정, Vercel 배포 |
| 35 | 발표 + 회고 |

## 3. 자료 폴더 구조

폴더·파일 이름은 영문으로 둡니다(npm·Git·터미널에서 한글 경로 문제를 피하려고). 실제 폴더 목록은 [README.md](README.md) 목차를 보세요.

```
uiux-frontend-course/
├─ README.md                  ← 전체 목차
├─ CURRICULUM.md              ← 이 계획표
├─ docs/                      ← 작성가이드, 작성자 공통지시, shared/(공통 데이터·CSS·그림 24장)
├─ 01-javascript/
│  ├─ day01-variables/
│  │  ├─ README.md            ← 강의 자료 (Markdown)
│  │  ├─ examples/            ← 따라하기 예제 코드
│  │  ├─ exercises/           ← 실습 과제 시작 파일
│  │  └─ solutions/           ← 정답 코드
│  └─ ...
├─ 02-git/
├─ 03-react-basic/
├─ 04-react-advanced/
├─ 05-nextjs/
├─ 06-figma-to-code/
├─ 07-github-collab/
└─ 08-team-project/           ← 프로젝트 가이드, 강사용 가이드, day28~35, templates/(평가표·양식), starter/(Next 스타터)
```

## 4. 회차 README.md 공통 틀

[docs/작성가이드.md](docs/작성가이드.md) 3절(회차 README.md 형식)을 참고하세요.

## 5. 제작 순서

1. **샘플 1회차(Day 01)** 를 먼저 완성해 형식 확정
2. 수업 진도보다 1~2주 앞서 단원 단위로 제작: JS → Git → React → Next.js → Figma → 협업
3. 각 단원 제작 시 해당 기술 공식 문서(MDN, react.dev, nextjs.org, vite.dev, tailwindcss.com)를 확인해 그 시점 버전·권장 방식에 맞춤 — 특히 Next.js·Tailwind는 버전별 설정 방식 차이가 큼
4. 예제 코드는 모두 실제로 실행해 확인한 뒤 수록
