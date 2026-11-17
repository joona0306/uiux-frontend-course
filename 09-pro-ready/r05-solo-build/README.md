# R05. 개인 실습: 내 시안 한 화면을 Next.js로 끝까지 (6일)

> 📅 과정 149–154일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 정한 범위(필수·선택 기능)는 **AI 없이** 직접 쳐요 · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 범위를 다 끝낸 뒤 넓히는 **도전**(상세 화면·모달 등)은 AI를 써도 돼요. 대신 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> 사흘 동안 **혼자서** 처음부터 끝까지 해 봐요: 내 Figma 시안 한 화면 → Next.js + Tailwind 코드 → 품질 점검 → Vercel 배포 → Figma에 Dev resource 연결.
> 프로젝트 1·2에서는 이 흐름을 팀으로, 더 크게 해요. 그 전에 **혼자서 한 바퀴** 돌아 보며 어디서 막히는지 알아 두는 리허설이에요.

> 🔤 팀 스타터는 **TypeScript**예요. 파일은 `.tsx`/`.ts`, 타입 오류는 `npm run build`가 알려 줘요. 낯선 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요. 오류 메시지는 **파일(줄,칸) → 오류 번호 → 설명** 순서로 읽어요(Day 11).

> 이 회차는 새 기술을 배우지 않아요. 막히면 아래 **"막히면 볼 곳"** 의 회차로 돌아가 그 부분만 다시 보세요.
> 코드는 여전히 **직접 쳐요.** 앞 회차 파일을 통째로 복사하지 말고, 열어 놓고 보면서 내 화면에 맞게 쳐요.

## 이번 실습의 목표
- [ ] 시안 한 화면을 토큰·컴포넌트 단위로 나눠 Next.js + Tailwind로 구현하고, 320·768·1280px에서 시안과 맞출 수 있다.
- [ ] 품질 점검표(R02)를 채우고, Lighthouse 접근성·권장사항·SEO 90 이상, `npm run lint` 0개를 만들 수 있다.
- [ ] Vercel에 배포하고, Figma 컴포넌트에 Dev resource로 GitHub 코드 링크를 붙일 수 있다.

## 쓰는 말 (다시 보기)
| 용어 | 뜻 | 처음 배운 곳 |
|---|---|---|
| 디자인 토큰 | Figma 변수 ↔ `app/tokens.css`의 `@theme static` ↔ Tailwind 클래스 | Day 25 |
| 컴포넌트 ↔ props | Figma Variant 속성 = React prop | Day 26 |
| 서버/클라이언트 컴포넌트 | state·클릭이 있는 조각만 `'use client'` | Day 23 |
| 품질 점검표 | 기기 모드·Lighthouse·ESLint·W3C 결과를 숫자로 적는 표 | R02 |
| Dev resource | Figma 컴포넌트에 붙이는 GitHub 코드 링크 | Day 26 |
| 완료 기준 | "끝났다"를 판단하는 확인 가능한 문장. 이 문서의 카드마다 있어요 | 이 회차 |

---

## 준비하기 — 무엇을 만들까?

### A. 화면 고르기 (둘 중 하나)
| 선택 | 이럴 때 | 시안 |
|---|---|---|
| **① 내 시안** | F01~F08에서 내 서비스 시안을 만들었고, **한 화면**을 고를 수 있다 | 내 Figma 파일의 모바일·데스크톱 프레임 1쌍 |
| **② MY SHOP 예시 시안** | 내 시안이 아직 덜 됐거나, 첫 개인 실습이라 안전하게 가고 싶다 | F06에서 만든 `Screens` 페이지의 `list-mobile` · `list-tablet` · `list-desktop` (명세: `myshop-spec.md`) |

> 💡 "한 화면"이 기준이에요. 욕심내서 화면 3개를 고르면 3일째 배포·점검을 못 해요. 시간이 남으면 **도전**(상세 화면, 모달)으로 넓혀요.

### B. 화면 크기 정하기 — 3일에 맞는가?
아래 중 **필수 4개**가 들어 있고, 선택은 1~2개면 적당해요.
| 필수 | 선택 (하나 이상) |
|---|---|
| 반응형 3단계(1열 → 2열 → 3열 같은 배치 변화) | 모바일 메뉴 (R01) |
| 토큰 클래스만 쓴 색·간격·글자 | 모달 또는 슬라이드 (R01) |
| 공통 컴포넌트 2개 이상(예: Button, Card) | 필터·검색 (Day 16·R03) |
| 이미지 `alt`·키보드로 쓸 수 있음 | GA4 이벤트 1개 (R04) |

### C. 작업 계획표
`solo-plan.md`를 내 저장소의 `docs/solo-plan.md`로 복사해 1절(화면·범위)을 먼저 채워요. 강사가 1일차 카드 첫날 2교시 끝에 이 표를 봐요.

---

> 🔴 여기부터 사흘 동안 정한 범위는 **AI 없이** 직접 쳐요 · 막히면 🟡 "정답 말고 **힌트만** 줘" · 범위를 다 끝낸 뒤 도전은 🟢

## 1일차 카드 (과정 149~150일차) — 뼈대·토큰·컴포넌트

### 오늘 할 일
| 교시 · 시간 | 할 일 | 막히면 볼 곳 |
|---|---|---|
| 첫날 1교시 · 훈련생 실습 35분 | 화면 고르기, `docs/solo-plan.md` 1절 채우기 | 이 문서 "준비하기" |
| 첫날 1~2교시 · 훈련생 실습 65분 | 팀 스타터 복사로 새 프로젝트 `my-solo`(이름 자유) 만들기 → `npm install` → `npm run dev` → **첫 커밋 + GitHub 새 저장소(Public) push** | R01 준비하기·커밋하기, Day 10 |
| 첫날 3~4교시 · 훈련생 실습 100분 | Figma 변수 → `app/tokens.css` 옮기기 (색·간격·모서리·글자). 보조 글자색 `text-text-muted`는 흰 바탕(`bg-surface`)에서만 (R02 Step 3) | Day 25, 스타터 README "디자인 토큰", R02 Step 3 |
| 둘째 날 1~2교시 · 훈련생 실습 65분 | 화면을 **덩어리로 나누기**: Figma 레이어 → 컴포넌트 표 (`solo-plan.md` 2절) | Day 26 대응표 |
| 둘째 날 2~4교시 · 훈련생 실습 110분 | 공통 컴포넌트 2개 이상 만들기 (예: `Button`, `ProductCard`) + 데이터 파일(`data/*.ts`, `Product[]` 타입)로 목록 그리기 | Day 26 Step 2~7, Day 23 |
| 둘째 날 4교시 · 훈련생 실습 25분 | 커밋·푸시, `solo-plan.md` 3절 "오늘 한 일" | 아래 "커밋하기" |

### 완료 기준 (1일차)
- [ ] GitHub에 `my-solo` 저장소가 있고, 오늘 커밋이 **2개 이상** 올라가 있다
- [ ] `app/tokens.css`의 토큰 이름이 Figma 변수 이름과 같은 규칙이다 (`color/primary` → `--color-primary`)
- [ ] 화면에 컴포넌트 2개 이상이 데이터로 그려진다 (아직 반응형이 아니어도 돼요)
- [ ] `npm run build`가 성공한다

### 🧑‍🏫 강사 체크포인트
- **첫날 2교시 끝** 범위가 한 화면인가? 필수 4개가 들어 있나? 너무 크면 이 자리에서 줄인다.
- **둘째 날 2교시 중** 컴포넌트 표: Figma Variant 속성과 prop 이름이 같은가? `'use client'`가 필요한 조각만 표시했나?
- **둘째 날 4교시 중** GitHub 저장소 주소를 받아 둔다. 빌드 실패면 내일 아침 첫 일로.

---

## 2일차 카드 (과정 151~152일차) — 반응형·인터랙션·접근성

### 오늘 할 일
| 교시 · 시간 | 할 일 | 막히면 볼 곳 |
|---|---|---|
| 첫날 1교시 · 훈련생 실습 15분 | 어제 `solo-plan.md` 3절 확인, 오늘 할 일 3개 적기 | — |
| 첫날 1~4교시 · 훈련생 실습 150분 | **모바일 먼저** 배치 → `sm:`·`md:`·`lg:`로 태블릿·데스크톱. 시안 프레임과 나란히 비교 | Day 26 Step 8, F06 표 |
| 첫날 4교시 · 훈련생 실습 35분 | 기기 모드 320·768·1280 + 콘솔 한 줄로 가로 넘침 확인 | R02 Step 1 |
| 둘째 날 1~3교시 · 훈련생 실습 110분 | 선택 기능 1~2개: 모바일 메뉴 / 모달 / 슬라이드 / 필터 | R01, R03 도전 과제 |
| 둘째 날 3~4교시 · 훈련생 실습 45분 | ⌨️ 키보드 점검표(R01) 전부 통과시키기, 아이콘 버튼 `aria-label` | R01 4장 |
| 둘째 날 4교시 · 훈련생 실습 45분 | AI를 썼다면 `docs/ai-log.md`에 기록(R03 양식) → 커밋·푸시 | R03 4장 |

### 완료 기준 (2일차)
- [ ] 320·768·1280px에서 가로 넘침이 없고(`false`), 배치가 시안 규칙(열 수·헤더 모양)과 같다
- [ ] 선택 기능 1개 이상이 키보드로도 동작한다 (`Tab`·`Enter`·`Esc`)
- [ ] 색·간격에 `bg-[#…]`, `p-[13px]` 같은 직접 값이 없다 (토큰 클래스만)
- [ ] `npm run build`, `npm run lint` 통과
- [ ] AI를 썼다면 기록이 있다

### 🧑‍🏫 강사 체크포인트
- **첫날 4교시 중** 휴대폰 너비 화면을 시안과 나란히 놓고 보여 달라고 한다. 간격·글자 크기 차이를 같이 찾는다.
- **둘째 날 3교시 중** 키보드만으로 시연. 모달·메뉴를 닫은 뒤 포커스가 돌아오나?
- **둘째 날 4교시 중** 내일 배포를 위해 `main` 빌드 성공인지 확인.

---

## 3일차 카드 (과정 153~154일차) — 점검·배포·연결·발표

### 오늘 할 일
| 교시 · 시간 | 할 일 | 막히면 볼 곳 |
|---|---|---|
| 첫날 1교시 · 훈련생 실습 50분 | **Vercel 배포** (Day 24 6장). GA4를 넣었다면 Vercel 환경 변수 `NEXT_PUBLIC_GA_ID` + 다시 배포 | Day 24, R04 Step 6 |
| 첫날 2~3교시 · 훈련생 실습 100분 | **품질 점검표** 채우기: 기기 모드 → Lighthouse(시크릿 창) → ESLint → **W3C 검사기(배포 주소)** → Rendering 탭 움직임 줄이기 | R02 전체, `09-pro-ready/r02-quality/quality-checklist.md` |
| 첫날 4교시 · 훈련생 실습 50분 | 점검표에서 찾은 문제 고치기 → 다시 배포 → "다시 돌린 결과" 칸 | R02 |
| 둘째 날 1교시 · 훈련생 실습 30분 | **Dev resource**: GitHub의 컴포넌트 파일 주소를 Figma 메인 컴포넌트에 붙이기 (2개 이상) | Day 26 "Figma ↔ GitHub 연결하기" |
| 둘째 날 1~2교시 · 훈련생 실습 55분 | 저장소 `README.md` 정리 (`readme-template.md`): 배포 주소, Figma 링크, 시안과 다른 점, 점검 결과 | 이 폴더 `readme-template.md` |
| 둘째 날 2~4교시 · 훈련생 실습 85분 | **3분 발표** (한 사람씩): 시안 ↔ 배포 화면 나란히, 점검 결과 숫자 1개, 막혔던 것 1개 | — |
| 둘째 날 4교시 · 훈련생 실습 30분 | 마지막 커밋·푸시, `solo-plan.md` 4절 회고 | — |

### 완료 기준 (3일차 = R05 전체 완료 기준)
- [ ] 배포 주소가 열리고, 휴대폰에서도 확인했다
- [ ] `docs/quality-checklist.md`에 날짜·배포 주소·숫자가 적혀 있고, **Lighthouse 접근성·권장사항·SEO 90 이상**, `npm run lint` 0개, W3C 검사기 **우리 코드에서 난 Error 0개** (검사기 판에 따라 표준 속성 `fetchpriority`·`imagesrcset` 이 Error로 나올 수 있어요. 이 두 가지는 기록만 하고 예외로 둬요)
- [ ] Figma 메인 컴포넌트 2개 이상에 Dev resource 링크가 있고, 누르면 GitHub 파일이 열린다
- [ ] `README.md`에 배포 주소·Figma 링크·시안과 다른 점이 있다
- [ ] `.env.local`, `node_modules`, `AGENTS.md`가 GitHub에 올라가지 않았다 (`git status`, GitHub 파일 목록으로 확인)

### 🧑‍🏫 강사 체크포인트
- **첫날 1교시 끝** 배포 주소를 받는다. 배포 실패면 Day 24 "배포가 실패했다면" 표로 함께 원인 찾기(대소문자 import가 가장 흔함).
- **첫날 3교시 끝** 점검표의 숫자가 **배포 주소** 기준인가? Lighthouse를 `npm run dev`로 돌리지 않았나?
- **둘째 날 2교시 중** 발표에서 확인: ① 시안과 코드가 같은 토큰 이름을 쓰는가 ② 키보드 시연 ③ 점검표 숫자 ④ Dev resource 클릭 시연.
- 피드백 질문 예: "시안과 다르게 만든 곳은 어디고, 왜 그렇게 했나요?", "AI에게 맡긴 것 중 직접 고친 것은?"

---

## 예시 정답 — `example-solution/` (MY SHOP 상품 목록)

②번(MY SHOP 예시 시안)을 고른 사람이 **막혔을 때 비교용**이에요. 그대로 `npm install` → `npm run dev`로 실행돼요. 처음부터 열어 놓고 따라 치지 말고, 하루를 마친 뒤 비교해 보세요.

| 파일 | 무엇 | 쓴 회차 |
|---|---|---|
| `app/tokens.css` | 스타터 토큰 그대로 (`text-muted`는 흰 바탕에서만 쓰는 규칙을 주석으로) | Day 25, R02 |
| `app/layout.tsx` | 본문 바로가기, 헤더·푸터, GA4(환경 변수 있을 때만) | R01, R04 |
| `app/page.tsx` | 서버 컴포넌트에서 `data/products.ts`(`products: Product[]`) 읽기 | Day 23 |
| `types.ts` | `Category`·`Product` 타입 (`docs/shared/types.ts` 그대로) | Day 14 |
| `components/ProductBrowser.tsx` | 검색·카테고리(`aria-pressed`)·개수(`role="status"`)·빈 결과·좋아요 state, `select_category` 이벤트 | Day 16, R03, R04 |
| `components/ProductCard.tsx` | Figma ProductCard ↔ props, `sizes`, 좋아요 아이콘 버튼 44px | Day 26, R02 |
| `components/Header.tsx` + `MobileMenu.tsx` | 넓은 메뉴 / 모바일 메뉴 | R01 |
| `app/privacy/page.tsx` | 개인정보 처리방침 | R04 |
| `docs/quality-checklist.md` | 이 예시를 실제로 점검한 결과 | R02 |
| `README.md` | `readme-template.md`를 채운 예 | 이 회차 |

---

## 자주 막히는 곳

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| ``You're importing a module that depends on `useState` into a React Server Component module. …`` | state를 쓰는 파일에 `'use client'` 없음 | 그 파일 첫 줄에 `'use client';` (R01·R03) |
| `ReferenceError: window is not defined` (빌드) | 컴포넌트 본문에서 `window` 사용 | 클릭 함수나 `useEffect` 안으로 (R03) |
| `error TS2322: Type '{ id: number; name: string; category: string; … }[]' is not assignable to type 'Product[]'.` … 끝줄 `Type 'string' is not assignable to type 'Category'.` (`npm run build`) | `.json` 을 import 하면 `category` 가 `string` 으로 읽혀서 `Product[]` 에 못 넣음 | 데이터를 `data/products.ts` 에 `products: Product[]` 로 두기 (Day 14). `as Product[]` 로 우기면 오타도 못 잡아요 |
| 타입 오류가 많이 나서 어디부터 볼지 모르겠음 | 한 오류가 다른 오류를 낳음 | **첫 번째 오류부터**, 파일(줄,칸)로 가서 고치고 다시 `npm run build` ([읽기 사전](../../docs/shared/ts-reading.md) 6절) |
| 토큰 클래스(`bg-primary`)가 안 먹음 | `tokens.css`의 이름이 `--color-`로 시작하지 않음, 또는 `globals.css`에서 `@import './tokens.css'`를 지움 | 스타터 `globals.css`와 비교 |
| `max-w-md`가 16px로 좁아짐 | 간격 토큰 `md`와 이름이 겹침 | `max-w-xl` 이상이나 `max-w-[28rem]` (스타터 README) |
| 배포 사이트에서만 이미지가 안 나옴 | 파일 이름 대소문자가 코드와 다름 (`Shirt.jpg` vs `shirt.jpg`) | 파일 이름과 코드를 똑같이 (Day 24 표) |
| Dev resource 링크가 GitHub `404` | 저장소가 Private이거나 주소 복사 실수 | 저장소 Public, GitHub에서 파일을 열고 주소창 복사 (Day 26) |
| 3일째인데 기능이 다 안 됨 | 범위가 큼 | **배포·점검이 먼저.** 안 된 기능은 README "다음에 할 것"으로 |

## 체크리스트 (3일 전체)
- [ ] 한 화면을 시안과 같은 규칙(토큰·컴포넌트·반응형)으로 구현했다
- [ ] 키보드 점검표, 품질 점검표를 채웠다
- [ ] 배포 주소가 있다
- [ ] Dev resource 2개 이상
- [ ] README·`solo-plan.md` 회고를 썼다

---

## 커밋하기
하루에도 **의미 있는 단위마다** 커밋해요. 예:
```bash
git add .
git commit -m "style: Figma 변수로 디자인 토큰 설정"
git push
```
```bash
git add .
git commit -m "feat: 상품 카드 컴포넌트와 목록 화면"
git push
```
```bash
git add .
git commit -m "fix: 320px 가로 넘침과 아이콘 버튼 이름 수정"
git push
```
```bash
git add .
git commit -m "docs: 품질 점검표와 README 정리"
git push
```
> 혼자 쓰는 저장소라 오늘은 `main`에 바로 커밋해도 돼요. 브랜치 → PR 연습을 더 하고 싶으면 기능마다 `feature/…` 브랜치를 만들어 PR로 합쳐 보세요(Day 27). 프로젝트에서는 PR이 필수예요.

## 다음 시간 예고
다음 이틀(R06)은 **3명이 한 팀**으로 같은 흐름을 짧게 리허설해요. 오늘 혼자 만든 README·점검표·Dev resource 습관이 팀 규칙(이슈 → 브랜치 → PR → 리뷰)과 만나요.
