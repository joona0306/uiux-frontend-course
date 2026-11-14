# ____ (프로젝트 이름)

> ____ (한 줄 소개 — 기획서 1번을 그대로)

- 배포 주소: https://____.vercel.app  ← 첫 배포 뒤 채우기 (R06 H절)
- Figma: ____
- Projects 보드: ____
- Notion 팀 공간: ____

## 팀원

| 이름 | GitHub | 역할 | 맡은 페이지 |
|---|---|---|---|
|  | [@아이디](https://github.com/아이디) |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

## 기술

Next.js 16 (App Router, **TypeScript**) · Tailwind CSS 4 · Vercel 배포 · 데이터는 `data/` 폴더의 TypeScript 파일(모양은 `types.ts`)

> 처음 보는 TypeScript 표기는 강의 자료의 `docs/shared/ts-reading.md`(실무 TS 읽기 사전)에서 찾아보세요.

---

## 내 컴퓨터에서 실행하기

필요한 것: Node.js 20.9 이상 (Day 11에서 설치한 LTS 버전이면 됩니다)

```bash
git clone https://github.com/____/____.git
cd ____
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 개발 서버 실행. 저장하면 화면이 바로 바뀜 |
| `npm run build` | 배포용으로 묶어 보기 + **타입 검사**. **PR 올리기 전에 꼭 성공하는지 확인** (`npm run dev` 는 타입 오류가 있어도 화면이 뜰 수 있어요. 타입 오류는 빌드에서 걸려요) |
| `npm run lint` | 코드 규칙 검사 |

> 다른 사람이 `package.json` 을 바꾼 PR이 머지되었다면, `git pull` 다음에 `npm install` 을 한 번 더 하세요.
> `npm install` 은 저장소의 `package-lock.json` 에 적힌 버전 그대로 설치해요. 끝에 `vulnerabilities` 경고가 나와도 무시하고, **`npm audit fix --force` 는 실행하지 마세요.**
> PR에서 `package-lock.json` 이 충돌하면 손으로 고치지 말고 `git checkout main -- package-lock.json` → `npm install` → `git add package-lock.json` → 커밋.

## 폴더 규칙

```
app/                  페이지 (폴더 이름 = 주소)
├─ layout.tsx         모든 페이지를 감싸는 틀 (헤더 위치)
├─ page.tsx           홈  /
├─ globals.css        Tailwind 불러오기 + tokens.css 연결
├─ tokens.css         디자인 토큰 (@theme static) — 디자인 리드만 수정
└─ items/
   ├─ page.tsx        목록  /items
   └─ [id]/page.tsx   상세  /items/1, /items/2 ...
components/           여러 페이지에서 같이 쓰는 조각 (주인 1명이 관리)
├─ Header.tsx
├─ Button.tsx
├─ Card.tsx
├─ CartCount.tsx      헤더의 담은 개수 ('use client') — Context 예시
└─ AddToCartButton.tsx 상세 페이지의 담기 버튼 ('use client') — Context 예시
context/              여러 페이지가 함께 쓰는 값 (Context 예시)
├─ CartContext.ts     값의 모양(CartContextValue) + useCart 훅
└─ CartProvider.tsx   state 를 가진 Provider ('use client') — app/layout.tsx 에서 {children} 을 감쌈
data/                 화면에 보여 줄 데이터
└─ items.ts           예시 데이터 (export const items: Item[])
types.ts              데이터 한 항목의 모양 (Item) — 다른 파일에서는 import type { Item } from '@/types'
public/images/        직접 넣는 이미지 파일 → 코드·데이터에서는 "/images/파일이름.png" (public 은 빼고 씀)
.github/              PR·이슈 양식 (지우지 않기)
tsconfig.json         TypeScript 설정 (@/ 경로도 여기) — 고치지 않기
next.config.ts        Next.js 설정 — 고치지 않기
```

- **"이 값은 어디에 둘까"** (Day 15·17·22·23): 서버에서 읽는 데이터 → 서버 컴포넌트 / 공유·북마크할 화면 상태(검색·필터) → 주소(`?category=`) / 한 화면 안의 값(모달 열림, 입력칸) → `useState` / **여러 페이지가 함께 쓰는 브라우저 값**(담은 항목, 찜, 테마) → Context. `context/` 의 `CartProvider` 는 Day 17·23과 같은 모양의 예시이고, 전역 값이 필요 없는 팀은 `context/`, `CartCount`, `AddToCartButton` 과 `layout.tsx`·`Header.tsx`·상세 페이지의 해당 줄을 지워도 돼요. (Zustand 같은 라이브러리는 스타터에 넣지 않았어요.)
- **파일 확장자**: 화면 코드(JSX)가 있으면 `.tsx`, 없으면 `.ts` (`data/items.ts`, `types.ts`).
- **컴포넌트 파일**은 컴포넌트 이름과 같게 **PascalCase**(단어 첫 글자 대문자): `Header.tsx`, `PlaceCard.tsx`. `import` 할 때도 대소문자를 똑같이 씁니다.
- **`app/` 안의 폴더·라우트 파일**은 Next 규칙대로 **영어 소문자와 하이픈(-)**: `app/about-us/page.tsx`. 폴더 이름이 곧 주소예요.
- 한 페이지에서만 쓰는 조각은 `components/` 아래에 페이지 이름 폴더를 만들어 둡니다. 예: `components/home/Hero.tsx`
- 예시 페이지 `app/items/` 는 팀 주제에 맞게 **이름을 바꾸거나 지워도 됩니다.** (헤더 메뉴의 주소도 함께 바꾸세요)
- 데이터 모양을 바꿀 때는 `types.ts` 를 먼저 고치세요. 그러면 고쳐야 할 데이터·페이지에 빨간 줄이 생기고, `npm run build` 도 그 파일과 줄을 알려 줘요.
- 컴포넌트 props 는 Day 26처럼 함수 바로 위에 `type 이름Props = { … }` 로 적어요. Figma Variant 값은 유니언(`'primary' | 'secondary'`), Text 속성은 `string`, Boolean 속성은 `boolean`.

## 디자인 토큰

`app/tokens.css` 의 `@theme static` 안에 적습니다. 이름 규칙은 Day 25와 같아요: **Figma 변수의 `/` 를 `-` 로, 앞에 `--`**.

| Figma 변수·스타일 | CSS 토큰 | Tailwind 클래스 |
|---|---|---|
| `color/primary` | `--color-primary` | `bg-primary` `text-primary` `border-primary` |
| `color/text-muted` | `--color-text-muted` | `text-text-muted` |
| `space/md` | `--spacing-md` | `p-md` `gap-md` `px-md` |
| `radius/lg` | `--radius-lg` | `rounded-lg` |
| 텍스트 스타일 Title | `--text-title` (+ `--text-title--line-height`) | `text-title` |
| ____ | ____ | ____ |

색·간격·모서리·글자 크기는 `bg-[#2563eb]`, `gap-[24px]` 처럼 직접 쓰지 말고 **토큰 클래스**를 씁니다.
보조 글자색 `text-text-muted` 는 **흰 바탕(`bg-surface`) 위에서만** 써요. 회색 페이지 배경(`bg-background`) 위에서는 대비가 4.39로 기준 4.5에 모자라요(R02). 페이지 바탕의 글자는 `text-text`.
Figma 값은 **Dev Mode**(`Shift + D`)의 Inspect 패널이나 **디자인 모드 오른쪽 사이드바**에서 읽어요(Day 25).

> ⚠️ 간격 토큰 `xs`·`sm`·`md`·`lg` 때문에 `max-w-xs/sm/md/lg`, `w-md` 같은 너비 클래스도 간격 값(4~24px)이 돼요(`max-w-md` → 16px). 콘텐츠 폭은 `max-w-xl` 이상이나 `max-w-[28rem]` 처럼 쓰세요.

---

## 브랜치 규칙 (Day 27 규칙 그대로)

- `main` = 언제나 **배포해도 되는 상태**. `main` 에는 직접 커밋하지 않고, **PR로만** 합칩니다. (저장소에 `main` 보호 규칙이 켜져 있어요: PR 필수, 승인 1명, 관리자도 건너뛰기 금지 — Do not allow bypassing the above settings)
- 일은 이슈 하나 = 브랜치 하나 = PR 하나.
- 브랜치 이름: `종류/할일-설명` — **영어 소문자와 하이픈(-)** 만

| 종류 | 언제 | 예 |
|---|---|---|
| `feature/` | 새 기능·새 페이지 | `feature/place-list` |
| `fix/` | 버그 고치기 | `fix/card-image` |
| `docs/` | 문서(README 등) | `docs/readme-team` |
| `style/` | 코드 동작은 그대로, 모양(CSS·토큰)만 | `style/color-tokens` |

### 하루 작업 흐름

```bash
# 1. 항상 최신 main 에서 출발
git switch main
git pull

# 2. 브랜치 만들기
git switch -c feature/place-list

# 3. 작업 → 커밋 (여러 번 해도 됨)
git add .
git commit -m "feat: 장소 목록 카드 추가"

# 4. 올리기 전에 최신 main 을 내 브랜치로 합치기 (충돌은 여기서 해결)
git switch main
git pull
git switch feature/place-list
git merge main
npm run build

# 5. 푸시 → GitHub에서 PR 만들기
git push -u origin feature/place-list
```

- PR 제목은 커밋 메시지 규칙과 같게, 본문은 양식이 자동으로 채워져요. `Closes #12` 처럼 이슈 번호를 적으면 머지될 때 이슈가 닫힙니다.
- 오른쪽 **Reviewers** 에 팀원 1명을 지정하고, **Approve** 를 받은 뒤 PR을 올린 사람이 **Merge pull request** → **Confirm merge**. (R06 H절 Vercel 시험에서 팀원 커밋 배포가 막힌 팀은 머지 버튼을 **깃 관리자**가 누릅니다)
- 머지한 뒤 **Delete branch** 로 GitHub 쪽 브랜치를 지우고, 내 컴퓨터에서는 `git switch main` → `git pull` → `git branch -d feature/place-list`.

## 커밋 메시지 규칙 (Day 27 규칙 그대로)

`종류: 무엇을 했는지` — 한국어로, 한 줄로, 콜론(`:`) 뒤에 한 칸 띄우기.

| 종류 | 뜻 | 예 |
|---|---|---|
| `feat:` | 기능·페이지 추가 | `feat: 상세 페이지 영업시간 표시` |
| `fix:` | 버그 수정 | `fix: 모바일에서 카드가 넘치는 문제 수정` |
| `style:` | CSS·꾸밈·토큰 | `style: 버튼 모서리 토큰 적용` |
| `docs:` | 문서 | `docs: README 실행 방법 추가` |

- 한 커밋에는 **한 가지 일**만. "이것저것 수정" 같은 메시지는 쓰지 않아요.
- 예외: `git merge main` 으로 생기는 **합치기 커밋**은 Git이 만든 메시지(`Merge branch 'main' into …`)를 그대로 둡니다(Day 27과 같음). 충돌을 풀고 직접 커밋할 때만 `fix: main 반영하며 헤더 충돌 해결` 처럼 규칙대로 씁니다. 이때 VS Code에 `MERGE_MSG` 탭이 열리면 **수정 없이 탭을 닫으면 진행돼요.**
