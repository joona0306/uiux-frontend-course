# Day 29. Figma 시안 · 디자인 토큰 · 공통 컴포넌트 정의

> 오늘은 여러분이 가장 잘하는 일을 하는 날이에요. 다만 이번 시안은 **"코드로 옮길 시안"** 입니다.
> 값은 변수(토큰)로, 반복되는 모양은 컴포넌트로 — 그래야 5명이 따로 만들어도 한 사이트처럼 보여요.

## 오늘의 목표
- [ ] 팀 공용 Figma 파일에 페이지별 핵심 화면 시안을 만들 수 있다.
- [ ] 색·간격·모서리·글자를 Figma 변수·텍스트 스타일로 정하고, 같은 이름의 토큰을 `app/tokens.css` 의 `@theme static` 에 옮길 수 있다.
- [ ] 공통 컴포넌트를 Figma 컴포넌트(Variants)와 React props로 짝지어 정의할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 디자인 토큰 (Design token) | 색·간격·글자 크기 같은 디자인 값에 붙인 **이름**. Figma 변수 = CSS 토큰 (Day 25) |
| `@theme static` | Tailwind에서 토큰을 적는 곳. 여기에 적은 이름이 클래스가 된다 (`--color-primary` → `bg-primary`). `static` 은 안 쓴 토큰도 CSS 변수로 남기라는 뜻 (Day 25) |
| 공통 컴포넌트 | 여러 페이지에서 같이 쓰는 조각(헤더, 버튼, 카드). 주인 1명이 관리 |
| Variants ↔ props | Figma 컴포넌트의 변형 속성(Type=Primary)이 React에서는 props(`variant="primary"`)가 된다 (Day 26) |
| 와이어프레임 | 색 없이 회색 상자로 배치만 그린 그림 |
| 시안 (Hi-fi) | 실제 색·글자·이미지가 들어간 완성 화면 |

## 시간표
| 시간 | 할 일 | 산출물 |
|---|---|---|
| 09:00–09:10 | 스탠드업 (첫 기록!) | `standup-log.md` |
| 09:10–09:30 | 1. Figma 파일 구조 맞추기 | 팀 Figma 파일 |
| 09:30–10:30 | 2. 와이어프레임 (각자 맡은 페이지) → 팀 검토 | 와이어프레임 |
| 10:30–12:00 | 3. 디자인 토큰 정하기 (디자인 리드 진행, 모두 참여) | Figma 변수 |
| 13:00–15:00 | 4. 핵심 화면 시안 (각자 맡은 페이지, 토큰만 사용) | 시안 |
| 15:00–16:00 | 5. 공통 컴포넌트 정의 | `docs/design-system.md` |
| 16:00–16:30 | 6. 토큰을 코드로 — 오늘의 PR | 토큰 PR 머지 |
| 16:30–17:00 | 강사 체크포인트 | — |
| 17:00–18:00 | 시안 마무리, 내일 첫 이슈 고르기 | — |

> ⏰ **일정이 밀리면**
> - 시안은 페이지마다 **핵심 화면 1장**만 먼저 끝냅니다. 나머지는 Day 30 이후 담당자가 틈틈이.
> - 토큰 PR이 **16:30까지 머지되지 않으면**, Day 30은 스타터에 들어 있는 토큰 그대로 개발을 시작하고, 디자인 리드가 Day 30 오전에 토큰 PR을 머지해 값을 바꿉니다. 클래스 이름(`bg-primary` 등)은 그대로라 다른 사람 코드는 고칠 필요가 없어요.

## 팀이 할 일 체크리스트
- [ ] 스탠드업을 하고 기록했다
- [ ] Figma 파일에 `Tokens / Components / Screens` 페이지를 만들었다
- [ ] 모든 페이지의 와이어프레임을 팀이 같이 봤다
- [ ] 색·간격·모서리를 Figma 변수(`color/…`, `space/…`, `radius/…`)로, 글자를 텍스트 스타일로 만들었다
- [ ] 핵심 화면 시안이 페이지마다 1개 이상 있다 (PC 폭, 가능하면 모바일 폭도)
- [ ] 시안이 **변수에 연결된 값만** 쓴다 (직접 입력한 색 없음)
- [ ] 각자 맡은 기능 이슈에 Figma 시안 링크를 채웠다
- [ ] 공통 컴포넌트 정의표를 `docs/design-system.md` 로 저장소에 올렸다
- [ ] 디자인 리드가 토큰 PR을 올리고, 리뷰를 받아 머지했다
- [ ] 팀원 모두 `git pull` 후 `npm run dev` 에서 바뀐 색이 보인다
- [ ] README의 Figma 링크 칸을 채웠다

---

## 1. Figma 파일 구조 맞추기 (20분)

디자인 리드가 어제 만든 파일에 아래처럼 페이지를 나눕니다.

| Figma 페이지 | 들어갈 것 |
|---|---|
| `Tokens` | 색·간격·모서리·글자 견본 (변수를 눈으로 보는 판) |
| `Components` | 헤더, 버튼, 카드 등 공통 컴포넌트 |
| `Screens` | 페이지별 프레임. 프레임 이름 = 주소 (`/`, `/places`, `/places/[id]`) |
| `Wireframes` | 오전 와이어프레임 (나중에 지워도 됨) |

- 프레임 크기: PC `1440`, 모바일 `375` 폭. 콘텐츠 최대 너비는 스타터와 같은 **1024px**(`max-w-5xl`)로 맞추면 코드로 옮기기 쉬워요.
- 각 프레임 이름 옆에 담당자 이름을 적어 두면 Figma 댓글로 소통하기 편해요.

## 2. 와이어프레임 (60분)

각자 맡은 페이지를 회색 상자로 빠르게 그립니다. 30분 그리고, 30분 팀 검토.

검토 질문
- 헤더·푸터·카드처럼 **두 페이지 이상에 나오는 모양**은 무엇인가? → 공통 컴포넌트 후보
- 기능 명세의 필수 기능이 화면에 모두 있는가?
- 목록 → 상세로 가는 길(무엇을 누르는가)이 분명한가?

## 3. 디자인 토큰 정하기 (90분)

디자인 리드가 진행하고 모두 의견을 냅니다. 이름 규칙은 **Day 25와 똑같아요**: Figma 변수 이름의 `/` 를 `-` 로 바꾸고 앞에 `--` 를 붙입니다(예외: `space/` 는 Tailwind 이름에 맞춰 `--spacing-`, 텍스트 스타일은 `--text-` 로 시작). 스타터 `app/tokens.css` 에는 Day 25 실습의 이름과 값이 이미 들어 있으니, **이름은 그대로 두고 값만 바꾸는 것**을 권해요. 이름을 바꾸면 스타터의 공통 컴포넌트도 같이 고쳐야 하기 때문이에요.

| Figma 변수·스타일 | 스타터 CSS 토큰 (`app/tokens.css`) | 만들어지는 클래스 | 우리 팀 값 |
|---|---|---|---|
| `color/primary` | `--color-primary` | `bg-primary` `text-primary` `border-primary` | |
| `color/primary-strong` | `--color-primary-strong` | `hover:bg-primary-strong` (버튼 hover) | |
| `color/primary-subtle` | `--color-primary-subtle` | `bg-primary-subtle` (태그 배경) | |
| `color/on-primary` | `--color-on-primary` | `text-on-primary` (버튼 글자) | |
| `color/text` | `--color-text` | `text-text` (본문 글자) | |
| `color/text-muted` | `--color-text-muted` | `text-text-muted` (보조 글자) | |
| `color/surface` | `--color-surface` | `bg-surface` (카드 배경) | |
| `color/background` | `--color-background` | `bg-background` (페이지 배경) | |
| `color/border` | `--color-border` | `border-border` | |
| `space/xs` · `sm` · `md` · `lg` | `--spacing-xs` … `--spacing-lg` | `p-md` `gap-lg` `px-sm` … | 4 · 8 · 16 · 24 |
| `radius/md` · `lg` · `full` | `--radius-md` · `--radius-lg` · `--radius-full` | `rounded-md` `rounded-lg` `rounded-full` | 8 · 16 · 9999 |
| 텍스트 스타일 Heading | `--text-heading` (+ `--text-heading--line-height`) | `text-heading` (페이지 제목) | 32 / 40 |
| 텍스트 스타일 Title · Body · Label · Caption | `--text-title` · `--text-body` · `--text-label` · `--text-caption` | `text-title` `text-body` … | 20/28 · 14/20 · 14/20 · 12/16 |

- 더 필요하면 **같은 규칙**으로 `@theme static { }` 안에 추가합니다: 색 `--color-이름`, 간격 `--spacing-이름`, 모서리 `--radius-이름`, 글자 `--text-이름`(줄 높이는 `--text-이름--line-height`).
- `color/text` 는 클래스가 `text-text` 처럼 두 번 겹쳐 보이지만 Day 25와 같은 이름이라 그대로 씁니다.
- ⚠️ **간격 토큰 이름은 너비 클래스와 겹쳐요.** `--spacing-xs`·`sm`·`md`·`lg` 를 만들었기 때문에 `max-w-xs`·`max-w-sm`·`max-w-md`·`max-w-lg`, `w-md` 같은 클래스도 **간격 값(4·8·16·24px)** 이 돼 버려요(빌드해서 확인: `max-w-md` → 16px). 콘텐츠 폭을 정할 때는 `max-w-xl` 이상(`max-w-xl`, `max-w-2xl` … `max-w-5xl`)이나 `max-w-[28rem]` 처럼 값을 직접 쓰세요.
- 간격 토큰을 더 만들 때도 `xl`, `2xl` 같은 이름을 붙이면 `max-w-xl` 등이 같은 방식으로 바뀌니 피하세요. Figma Auto Layout 간격은 이 네 값(4·8·16·24) 중에서 고르면 코드로 옮기기 쉬워요.
- `heading`, `primary-strong` 은 Day 25 표에 없던 것을 스타터에서 추가한 예시예요.

### Figma 값 읽기 — Dev Mode로
- 우리 수업은 **Figma Education 플랜**이라 Dev Mode를 쓸 수 있어요. 개발 담당은 팀 파일에서 `Shift + D` → 레이어 클릭 → **Inspect** 패널에서 값과 연결된 변수 이름(`space/md`, `color/primary` …)을 읽어요(Day 25 4절 방법 ①).
- 디자인 모드의 오른쪽 사이드바에서도 같은 이름이 보여요(방법 ②). Dev Mode로 안 바뀌거나 업그레이드 안내가 나오면 강사에게 알리고, 그동안 사이드바로 읽으세요.
- 변수 이름 대신 숫자만 보이면 "토큰을 안 쓴 값"이에요. 디자이너(담당자)에게 확인해 변수로 연결하거나 토큰 표에 추가합니다.
- 팀 파일은 **Education 플랜 팀 안에** 하나만 만들어 같이 씁니다. 그 Education 팀에 팀원 모두가 **편집 권한(can edit)** 으로 들어가 있어야 해요. Figma 공식 도움말에 따르면 Education 팀에 편집 권한으로 초대받은 사람은 **7일 안에** 교육 인증이 끝나야 하니, 교육 인증은 기관이 명단을 제출해 처리해요. 팀 구성은 강사 안내를 따르고 문제가 있으면 바로 강사에게 알리세요.

> ⚠️ 토큰은 **오늘 정하고 되도록 바꾸지 않아요.** Day 30 이후 토큰을 바꾸면 모든 화면이 함께 바뀌어, 다른 사람의 화면이 의도치 않게 달라질 수 있어요. 바꿔야 하면 디자인 리드가 별도 PR로, 팀에 알린 뒤 바꿉니다.

## 4. 핵심 화면 시안 (120분)

- 페이지마다 **가장 중요한 화면 1개**를 먼저 완성합니다(예: 목록 페이지의 PC 화면). 모바일 폭은 시간이 되면.
- 색·간격·모서리는 **반드시 변수에 연결**합니다. 직접 입력한 값이 보이면 토큰 표에 추가하거나 기존 토큰으로 바꿔요.
- 공통 컴포넌트는 `Components` 페이지의 것을 **인스턴스로** 가져다 씁니다. 페이지마다 따로 그린 카드가 생기면 코드도 따로 생겨요.
- 이미지 자리는 실제 사진 대신 데이터에 넣을 이미지와 같은 비율(예: 4:3, 16:9)의 상자로 둬도 됩니다.
- 🔗 시안을 끝냈으면 **내 기능 이슈를 고쳐 Figma 시안 링크 칸을 채웁니다.** Figma에서 그 프레임을 선택한 채로 **Share → Copy link** → GitHub 이슈 오른쪽 위 **…** → **Edit** 로 본문의 "Figma 시안 링크" 아래에 붙여 넣고 저장(Day 27). (버튼 이름은 화면에 따라 조금 다를 수 있어요.)

## 5. 공통 컴포넌트 정의 (60분)

저장소에 `docs/design-system.md` 파일을 만들고 아래 표를 채웁니다. 이 표가 **디자인과 코드의 약속**이에요.

```markdown
# 공통 컴포넌트 정의

| Figma 컴포넌트 | Variants / 속성 | React 컴포넌트 | props | 파일 | 주인 | 상태 |
|---|---|---|---|---|---|---|
| Header | — | Header | (없음) | components/Header.js | 민지 | 스타터에 있음 → 메뉴만 수정 |
| Button | Type=Primary/Secondary | Button | variant, href, children | components/Button.js | 민지 | 스타터에 있음 → 토큰만 반영 |
| Card | Tag=On/Off | Card | href, image, title, description, tag | components/Card.js | 민지 | 스타터에 있음 → 모양 수정 |
| Footer | — | Footer | (없음) | components/Footer.js | 민지 | 새로 만들기 (이슈 #__) |
| CategoryButton | State=Default/Selected | CategoryButton | label, selected, onClick | components/CategoryButton.js | 지수 | 새로 만들기 (이슈 #__) |
```

- 스타터의 `Button.js`, `Card.js`, `Header.js` 를 열어 props를 확인하고 Figma 컴포넌트 속성 이름과 맞춥니다.
- "새로 만들기" 컴포넌트는 기능 이슈와 별도로 **이슈를 만들어** 주인에게 배정합니다. Day 30 오전에 가장 먼저 만들어요.
- 클릭으로 모양이 바뀌는 컴포넌트(선택 상태, 토글)는 `'use client'` 가 필요해요(Day 23). 표의 "상태" 칸에 적어 두세요.
- 🔗 **Figma ↔ GitHub 연결 규칙**: 공통 컴포넌트 PR이 `main` 에 머지되면, 그 컴포넌트의 **주인**이 팀 Figma 파일의 컴포넌트에 **Dev resource**로 GitHub 파일 링크(`components/Button.js` 등)를 붙입니다(Day 26 "Figma ↔ GitHub 연결하기"). 메인 컴포넌트에 붙이면 시안 속 인스턴스에서도 같은 링크가 보여서, 누구든 시안에서 바로 코드로 갈 수 있어요. (인스턴스에서 안 보이면 Day 26처럼 세트 안의 변형에 붙이세요.)

## 6. 토큰을 코드로 — 오늘의 PR (디자인 리드)

오늘이 프로젝트의 **첫 코드 PR**입니다(어제 문서 PR 다음). 팀원들은 옆에서 같이 보세요. 흐름이 Day 30부터 매일 반복됩니다.

1. 토큰 이슈를 하나 만듭니다. 예: `[기능] 디자인 토큰을 tokens.css에 반영` → 이슈 번호가 `#2` 라고 할게요.
2. 브랜치를 만들고 `app/tokens.css` 의 `@theme static` 안 **값**을 바꿉니다.

```bash
git switch main
git pull
git switch -c style/design-tokens
```

3. `npm run dev` 로 화면 색이 바뀌는지 보고, 커밋·푸시합니다.

```bash
git add app/tokens.css
git commit -m "style: 팀 디자인 토큰 반영"
git push -u origin style/design-tokens
```

4. GitHub에 뜬 **Compare & pull request** 를 눌러 PR을 만듭니다. 본문 양식이 자동으로 채워져 있어요. `Closes #2` 를 적고, 바뀐 화면 캡처를 붙입니다.
5. 팀원 한 명이 [코드 리뷰 체크리스트](../templates/code-review-checklist.md)를 보며 리뷰하고 **Approve** → 디자인 리드가 **Merge pull request**.
6. 팀원 모두:

```bash
git switch main
git pull
```

`npm run dev` 화면의 버튼 색이 팀 토큰 색으로 바뀌었으면 성공!

---

## 산출물
- Figma 파일: Tokens / Components / Screens, 페이지별 핵심 시안
- `app/tokens.css` 토큰 (머지 완료)
- `docs/design-system.md` 공통 컴포넌트 정의표
- 새 공통 컴포넌트 이슈
- 스탠드업 기록 (Day 29)

## 강사 체크포인트
- **12:00** 모든 페이지 와이어프레임이 있는가? 공통 컴포넌트 후보가 뽑혔는가?
- **16:30**
  - 토큰 PR이 머지되었고 리뷰가 1개 이상 달렸는가? (첫 코드 PR이므로 흐름을 직접 확인)
  - 시안에 변수와 연결되지 않은 색이 남아 있지 않은가? (Figma에서 아무 요소나 골라 오른쪽 패널 확인)
  - 공통 컴포넌트 정의표에 **주인**이 모두 있는가?
  - 시안이 너무 많은 팀(페이지당 3장 이상)은 "핵심 1장 먼저"로 줄이게 한다.

## 자주 생기는 문제와 해결
| 증상 | 원인 | 해결 |
|---|---|---|
| 시안 회의가 길어져 오후 시안 시간이 없음 | 세부 디자인까지 합의하려 함 | 토큰과 공통 컴포넌트만 합의, 페이지 세부는 담당자 재량 |
| `bg-primary` 를 썼는데 색이 안 나옴 (오류 없음) | `@theme static` 안 이름 오타, 또는 `@theme` 밖에 적음 | `--color-primary` 철자 확인, `@theme static { }` 중괄호 안인지 확인 |
| `max-w-md` 를 썼는데 폭이 16px처럼 아주 좁아짐 | 간격 토큰 `--spacing-md` 와 이름이 겹침 (`max-w-xs/sm/md/lg`, `w-md` 모두) | `max-w-xl` 이상 또는 `max-w-[28rem]` |
| `p-md` 가 안 먹음 | `--spacing-md: 16;` 처럼 `px` 를 빠뜨림 | `16px` 로 (Day 25 오류표) |
| Figma에서 `Shift + D` 를 눌러도 Dev Mode로 안 바뀌거나 업그레이드 안내가 나옴 | 팀 파일이 Education 팀이 아닌 곳(Starter)에 있거나, 내 교육 인증이 안 끝났거나 기간이 지남 | 강사에게 알리기. 그동안 디자인 모드 오른쪽 사이드바에서 읽기 (Day 25 4절 방법 ②) |
| 토큰 값을 바꿨는데 화면이 그대로 | 저장 안 함, 또는 개발 서버가 멈춤 | `Ctrl + S` 후 터미널 확인. 안 되면 `Ctrl + C` 로 끄고 `npm run dev` 다시 |
| Figma에서 같은 카드를 페이지마다 따로 그림 | 컴포넌트로 만들지 않음 | `Components` 페이지에 카드 컴포넌트를 만들고 인스턴스로 교체 |
| PR 만들기 버튼(Compare & pull request)이 안 보임 | 푸시한 지 오래되었거나 새로고침 안 함 | **Pull requests** 탭 → **New pull request** → base `main`, compare 내 브랜치 |

## 오늘 작업 커밋하기
토큰은 PR로 머지했지요. 공통 컴포넌트 정의표와 스탠드업 기록은 작은 문서 PR로 올립니다.

```bash
git switch main
git pull
git switch -c docs/design-system
git add docs
git commit -m "docs: 공통 컴포넌트 정의표와 Day 29 스탠드업 기록"
git push -u origin docs/design-system
```
PR을 만들고 팀원 한 명의 Approve를 받아 머지하세요. (`main` 보호 규칙 때문에 문서도 PR로만 합칠 수 있어요.)

## 다음 시간 예고
내일부터 4일 동안 **개발**입니다. 매일 아침 스탠드업 → 이슈 하나 고르기 → 브랜치 → PR → 리뷰 → 머지를 반복해요. 첫날 오전에는 **공통 컴포넌트와 레이아웃**을 먼저 머지해야 다른 사람이 그 위에서 일할 수 있으니, 주인은 아침에 바로 시작할 수 있게 시안을 확인해 두세요.
