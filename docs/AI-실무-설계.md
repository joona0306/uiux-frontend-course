# AI 실무 설계 — 전문가 수준까지 단계별로

> 작성 2026-11-20. 도구 기능·가격은 **공식 페이지에서 확인한 날짜 기준**이에요(맨 아래 출처). AI 도구는 몇 달마다 바뀌니 **기수 시작 전에 출처를 다시 열어** 표를 고쳐요.

## 1. 목표와 원칙

- **목표**: 수료할 때 AI를 "질문하고 답 받는 도구"가 아니라 **실무 동료**로 쓴다 — 맥락을 주고, 사양으로 맡기고, 결과를 도구로 검증하고, 팀 규칙(CLAUDE.md·스킬·플러그인·훅·MCP)으로 묶어 쓴다.
- **두 갈래를 나눈다**
  - 🔴 **손으로 익히기** — 따라 치기·기본 과제는 AI 없이. 근거: 답을 바로 주는 AI로 연습하면 AI를 뺀 시험 점수가 떨어지고, 힌트만 주게 만든 AI는 그 손해가 거의 없었다(Bastani 외, PNAS 2025 — W01 "AI를 쓰는 규칙").
  - 🟢 **AI 실무** — 회차마다 도전 과제 시간 일부를 떼어 **"🤖 AI 실무"** 소절로 둔다(회차 시간 합 400분은 그대로). 기본 과제를 끝낸 뒤에 한다.
- **도구는 단계마다 하나씩 늘린다.** 처음부터 모든 기능을 주지 않고, 앞 단계에서 익힌 습관 위에 쌓는다.

## AI 실무 7단계

모든 "🤖 AI 실무" 소절은 이 순서로 해요. 실무 개발자가 AI 에이전트와 일하는 순서와 같아요.

| 단계 | 하는 일 | 빠지면 생기는 일 |
|---|---|---|
| ① 맥락 | 내 파일·규칙·목표를 준다(프로젝트 지침, CLAUDE.md, 디자인 값 표) | AI가 우리 사정을 몰라 엉뚱한 코드를 준다 |
| ② 사양 | 원하는 결과·조건·**완료 기준**·출력 형식을 쓴다 | "대충 맞는" 결과가 오고 검수 기준이 없다 |
| ③ 계획 | 코드 전에 계획을 받는다(계획 모드) | 바뀔 범위를 모른 채 파일이 바뀐다 |
| ④ 작게 실행 | 한 번에 한 가지, 바꿀 파일을 정해 맡긴다 | 큰 diff는 검토가 안 된다 |
| ⑤ diff 읽기 | 바뀐 줄을 **한 줄씩** 읽는다 | 설명 못 하는 코드가 쌓인다 |
| ⑥ 도구 검증 | 검사기·lint·build·DevTools·키보드 시연 | "AI가 그렇다더라"로 끝난다 |
| ⑦ 기록 | AI 사용 기록 3칸, 커밋·PR "AI 도움" 칸 | 평가 근거·회고 재료가 사라진다 |

## 2. 여섯 단계 로드맵

| 단계 | 단원 | 도구 | 익히는 실무 기술 |
|---|---|---|---|
| 1. 대화형 AI를 리뷰어·튜터로 | W01–W20, F01–F08 | Claude·ChatGPT·Gemini(무료), **프로젝트/Gem 지침**, Figma AI·Make | 지침(시스템 프롬프트), 맥락 파일, 범위·형식을 정한 리뷰, 이미지 첨부 분석, 도구로 재검증 |
| 2. AI와 짝 디버깅 | W12, JS | 대화형 AI | 재현 정보(기대·실제·오류 원문), 가설→확인 기록, 테스트 데이터·경계값 케이스, 보안 리뷰 |
| 3. AI로 협업 문서 | F06, JS Day 08, Git | 대화형 AI | 커밋·README·PR 설명 초안 + 사실 확인, 올리기 전 비밀 값 점검 |
| 4. 에이전트 코딩 | React·Next (Day 11~24b) | **Claude Code** | CLAUDE.md(`/init`), 계획 모드, 체크포인트(`/rewind`), `/code-review`, **스킬**, **플러그인**, **서브에이전트**, **훅**, `.env` 비밀 키 |
| 5. 디자인 ↔ 코드 연결 | Day 25·26 | Claude Code + **Figma MCP** | MCP 연결, Figma 변수·컴포넌트 읽기, Figma 스킬 |
| 6. 팀 AI 운영 | R01·R02·R03·R04, 프로젝트 | Claude Code + GitHub | 팀 공용 설정 묶음(CLAUDE.md·스킬·`.mcp.json`·settings), PR 리뷰 보조, GitHub Actions `@claude`, AI 사용 정책 |

회차별 과제는 각 README의 "🤖 AI 실무" 소절에 있어요.

## 3. 도구 지도 (2026-11-20 공식 문서 확인)

### 대화형 AI — 1~3단계

| 기능 | Claude | ChatGPT | Gemini |
|---|---|---|---|
| 지침 + 파일을 묶은 작업 공간 | **Projects** (무료는 5개까지) | **Projects** (무료 가능, 파일 수 제한) | **Gems** (반복 지침) |
| 재사용 작업 묶음 | **Skills** (무료 포함, 코드 실행 설정 필요) | 스킬·플러그인 (Codex와 공유) | — |
| 외부 도구 연결 | 커넥터(원격 MCP, 무료는 1개) | 앱 | — |

### 에이전트 코딩 — 4~6단계

수업은 **Claude Code** 하나로 진행해요. 다른 도구도 같은 개념(안내 파일·스킬·MCP)을 쓰니 옮겨 가기 쉬워요.

| 개념 | Claude Code | OpenAI Codex | Google Antigravity |
|---|---|---|---|
| 프로젝트 안내 파일 | `CLAUDE.md` (`/init` 으로 생성). CLAUDE.md 가 없을 때만 AGENTS.md 를 읽음 | `AGENTS.md` (`/init`) | `GEMINI.md`·`AGENTS.md` |
| 스킬 | `.claude/skills/<이름>/SKILL.md` | `.agents/skills/` 의 SKILL.md | 프로젝트 `SKILL.md` (`.agents/skills/`) |
| 플러그인 | `/plugin` · 공식 마켓플레이스 `claude-plugins-official` | 플러그인(스킬 + MCP 묶음) | `agy plugin import gemini`(옛 확장 변환) |
| MCP | `claude mcp add --transport http …`, 팀 공유는 `.mcp.json` | `codex mcp` | `mcp_config.json` |
| 시작 | VS Code 확장 또는 터미널 `claude` | CLI·IDE 확장·앱 | 데스크톱 앱, CLI `agy` |

> Gemini CLI는 공식 사이트 공지대로 **2026-06-18 무료·Google One 사용자에게 Antigravity CLI로 바뀌었어요.** 예전 자료의 `gemini` 명령 대신 Antigravity를 봐요.

### Claude Code 기능 사전 (수업에서 쓰는 것만)

| 기능 | 무엇 | 어떻게 | 처음 쓰는 회차 |
|---|---|---|---|
| CLAUDE.md | 프로젝트 규칙·명령을 적는 안내 파일. **강제 설정이 아니라 맥락** | `/init` → 내가 직접 다듬기, git에 커밋 | Day 11 |
| 실행 환경 | 수업은 **VS Code 터미널의 `claude`** 기준. VS Code 확장은 모드 바꾸기(아래쪽 모드 표시 클릭)·되돌리기(메시지의 버튼)·플러그인(`/plugins`) 화면이 다르고, 확장만 깔면 `claude` 명령이 없어요(공식 VS Code 문서) | PowerShell 설치 → 새 터미널에서 `claude --version` | Day 11 |
| 권한 모드 | default(묻고 실행)·acceptEdits·plan·auto 등. 공식 문서 기준 요즘 기본 시작은 auto(별도 검토 모델이 확인) → 수업은 plan으로 시작 | `Shift+Tab`, `claude --permission-mode plan` | Day 12 |
| 계획 모드 | 파일을 바꾸지 않고 계획만. 승인 전까지 편집 막힘 | `Shift+Tab` 으로 모드 바꾸기 | Day 12 |
| 체크포인트 | 프롬프트마다 저장, 빠른 되돌리기(세션 안). 영구 기록은 git | `/rewind` 또는 Esc 두 번 | Day 15a |
| 코드 리뷰 | 브랜치 변경을 버그 중심으로 리뷰 | `/code-review` (`/review`) | Day 15 |
| 스킬 | 반복 작업 지침 묶음. 설명이 맞으면 자동, `/이름` 으로 직접 | `.claude/skills/<이름>/SKILL.md` | Day 16a |
| 플러그인 | 스킬·서브에이전트·훅·MCP 묶음 | `/plugin install 이름@마켓플레이스` | Day 19a |
| 서브에이전트 | 자기 맥락·권한을 가진 전문 담당. 요약만 돌려줌 | `.claude/agents/<이름>.md` | Day 20 |
| 훅 | 정해진 때 **항상** 실행되는 명령(예: 편집 뒤 lint) | `.claude/settings.json` 의 `hooks` | Day 24 |
| MCP | 외부 도구·데이터 연결(Figma 등) | `claude mcp add --transport http 이름 주소` | Day 25 |
| GitHub Actions | 이슈·PR에서 `@claude` 로 호출 | `/install-github-app` | 프로젝트 |

### 훅

훅은 "AI가 기억하면 좋겠다"가 아니라 **"반드시 실행된다"** 가 필요할 때 써요(CLAUDE.md는 맥락일 뿐 강제가 아니에요). 예: 파일을 바꾼 뒤(PostToolUse, `Edit|Write`) `npm run lint`. 훅은 **내 컴퓨터에서 명령을 실행**하니, 이해한 내용만 저장해요.

공식 훅 안내에서 확인한 것(2026-11-20):
- 훅이 성공하면 대화에 **아무것도 표시되지 않아요.** 등록은 `/hooks`, 실행 결과는 기록 화면(`Ctrl + O`)에서 봐요.
- 종료 코드 0·2가 아닌 실패(예: lint 실패 시 1)는 대부분 **그냥 진행**돼요. 실패를 Claude에게 돌려주려면 **종료 코드 2** 와 오류 출력(stderr)을 써요.
- 그래서 수업 예시 명령은 `npm run lint 1>&2 || exit 2` 모양이에요(lint 출력을 오류 출력으로 보내고, 실패하면 2로 끝냄). ⚠️ 훅이 Windows에서 어떤 셸로 실행되는지에 따라 달라질 수 있어 **강사가 수업 전에 훈련생과 같은 Windows 환경에서 한 번 돌려 확인**해요. `jq` 는 Windows에 기본으로 없으니 쓰지 않아요.

### Figma

- **Education 플랜**: 고등교육·부트캠프는 Professional 등급을 무료로. 한 사람당 **AI 크레딧 월 3,000**(넘어가지 않음). Figma Design·Make·Dev Mode 포함.
- **Figma MCP 서버(원격)**: `https://mcp.figma.com/mcp`. Education은 Full·Dev 좌석 기준 **하루 200회, 분당 10회**. View·Collab 좌석은 한도가 훨씬 작아요(다른 플랜 기준 월 20회) → 훈련생 좌석을 강사가 확인.
- **Figma 스킬**: Figma 공식 플러그인을 설치하면 MCP 연결과 함께 `figma-use`, `figma-code-workflows` 등 스킬이 들어와요(Figma 도움말 "Figma skills for MCP").
- **Figma Make**: Education 포함. GitHub로 한 방향 내보내기 가능(새 저장소, 다시 보내면 덮어씀).
- **안 되는 것**: Figma 파일 안의 **Figma agent**는 Education 제외(Figma 공식 블로그). **Code Connect**는 Professional 이상으로 안내되지만 Education 적용은 확인 못 했어요 → 수업은 Dev resource 링크를 써요(Day 26).

## 플랜 추천

결제는 **권장**이에요. 무료로 할 수 있는 범위를 먼저 쓰고, 4단계부터 하나를 고르게 안내해요.

| 시점 | 권장 | 비용(공식 페이지, 2026-11-20) | 무료로 대신하면 |
|---|---|---|---|
| W01 ~ Git (1~3단계) | 무료로 충분: Claude·ChatGPT·Gemini 무료 + Figma Education | 0원 | — |
| React 시작(Day 11) ~ 프로젝트 (4~6단계) | **Claude Pro** — Claude Code 포함(무료 플랜에는 없음) | 월 $20 (연간 결제 시 월 $17) | ChatGPT Plus(월 $20)는 Codex CLI·IDE 포함. Antigravity는 Free 플랜 $0부터. 같은 개념(안내 파일·스킬·MCP)으로 따라 할 수 있지만 수업 명령은 Claude Code 기준 |
| 더 많이 쓰고 싶을 때 | Claude Max | 월 $100 | — |
| 팀 프로젝트(기관 결제 시) | Claude Team Standard 좌석 | 좌석당 월 $25 (연간 $20) | 각자 Pro |
| 디자인 | Figma Education | 무료 (AI 크레딧 월 3,000) | — |

- 무료 ChatGPT·Go는 Codex를 데스크톱 앱에서 제한적으로만 써요(공식 가격 문서).
- Claude for Education(기관 단위 계약)은 대학 단위 상품으로 안내돼요. 개인 학생 할인은 공식 페이지에서 **확인 못 했어요.**
- 가격은 바뀌어요. 안내 전에 [claude.com/pricing](https://claude.com/pricing) 등 출처를 다시 확인해요.

## 강사 준비 체크

| 언제까지 | 확인할 것 | 안 되면 |
|---|---|---|
| W01 전 | 훈련생이 Claude·ChatGPT·Gemini 중 하나에 로그인할 수 있는가 (기관 망에서 막히지 않는가) | 강사 화면으로 시연 + 짝 활동 |
| F01 전 | Figma Education 팀, AI 크레딧(Main menu → AI balance) | F08 도움말 표대로 기관 설정 확인 |
| Day 10 끝 | 4단계부터 쓸 플랜(권장 Claude Pro) 안내, **설치·로그인 숙제 확인**(새 터미널에서 `claude --version`, `claude` 로그인). Day 11 수업 시간에 설치하지 않아요 | 대안 도구(Codex·Antigravity)로 같은 개념 따라 하기, 또는 강사 시연 + 결과 검증 실습 |
| Day 22 전 | 훈련생이 공공데이터포털에서 한국관광공사 관광정보 API 활용 신청(키 발급)을 마쳤는가 | 수업 `data/*.ts` 파일로 같은 상세 페이지 |
| Day 25 전 | 훈련생 Figma 좌석이 Full·Dev인가 (MCP 하루 200회). **훈련생 계정 하나로 `claude mcp add` → `/mcp` 로그인 → 변수 읽기 1회를 미리 성공**시켜 봤는가 | 강사 계정으로 시연, 훈련생은 결과 비교만 |
| 프로젝트 전 | 팀 저장소에 AI 설정 묶음이 들어갔는가, 평가표 AI활용도 기준(검증 근거) 공유 | R03 5장 다시 |

**유료 플랜이 없는 훈련생(4~6단계)**: 강사 시연을 보고, 소절의 **검증 단계는 직접** 해요(diff 읽기, build·lint, 키보드 시연 등). AI 사용 기록에 "강사 시연 관찰 + 내가 한 검증"을 적어 제출해요. 평가는 검증 근거로 같게 봐요.

## 에이전트를 쓸 때 기본기

| 상황 | 이렇게 |
|---|---|
| 처음 폴더를 열 때 "이 폴더를 믿나요?" | **내가 만든 폴더**일 때만 예. 받은 저장소는 내용을 먼저 봐요 |
| 권한 요청 화면 | 무엇을 하려는지(파일·명령)를 **읽고** 승인. 습관적으로 누르지 않아요 |
| 승인 화면에서 고칠 게 있을 때 | `Esc` 먼저(계획 승인 화면에서 `Shift+Tab` 은 승인이에요) |
| 바뀐 내용 보기 | VS Code 왼쪽 **소스 제어(Source Control)** 에서 파일을 눌러 diff, 또는 `git diff` |
| 대화가 길어져 엉뚱해질 때 | 새 일은 새 대화로 시작해요(공식 명령 `/clear` 등은 기능 사전 출처에서 확인하고 써요) |
| 사용량 한도 | 유료 플랜에도 한도가 있어요. 작게 맡기고, `node_modules` 같은 큰 폴더를 읽히지 않아요 |

## 4. 보안·개인정보·저작권 (모든 단계 공통)

- **개인정보·비밀 값은 넣지 않는다.** 인터뷰 참여자 이름·연락처, API 키, 비밀번호.
- **학습에 쓰이는지 확인**: 개인 플랜은 서비스마다 설정의 개인정보·데이터 항목에서 모델 개선(학습) 사용 여부를 정해요. ChatGPT는 "모두를 위한 모델 개선"을 끌 수 있어요(OpenAI 도움말 — 직접 열기는 막혀 검색 결과로만 확인). Claude도 개인 사용자는 설정에서 바꿀 수 있어요(Claude Code 보안 문서). **Claude Code는 폴더의 파일 내용을 읽어 보내니** 대화창보다 더 조심해요. Gemini API **무료** 등급은 입력·출력이 제품 개선에 쓰일 수 있어요. 회사에서는 회사 AI 정책이 먼저예요.
- **비밀 키는 `.env.local`** 에 두고 git에 올리지 않아요. Claude Code 설정에서 `Read(./.env)` 를 막는 예가 공식 문서에 있어요. `.mcp.json` 에는 키 대신 `${변수}`.
- **플러그인·훅·MCP는 내 권한으로 코드를 실행**해요. 출처를 확인하고, 내용을 읽은 것만 설치해요.
- **AI가 바꾼 코드·명령은 사람이 승인**해요("제안된 코드와 명령의 안전성은 승인하는 사람 책임" — Claude Code 보안 문서).
- **설치 전 3가지 확인**(플러그인·훅·MCP): ① 만든 곳(공식 마켓플레이스·공식 주소인가 — Figma MCP는 `mcp.figma.com`) ② 들어 있는 명령·훅·서버 목록 ③ push·삭제처럼 되돌리기 어려운 일을 하는가.
- **숨은 지시(프롬프트 인젝션)**: 웹 페이지·캡처·남이 준 문서 안에 "이전 지시를 무시하고 …" 같은 글이 숨어 있으면 AI가 따를 수 있어요. 외부 자료를 맡길 때는 결과를 더 의심하고, 에이전트에게는 그 자료로 파일·명령을 실행하게 하지 않아요.
- **저작권**: AI 이미지·글도 출처·사용 조건을 확인하고 AI 사용 기록에 남겨요.

## 5. 클론 연습 사이트(예: 대한민국 구석구석) 규칙

- 화면 **구조·흐름 분석**은 해도 되지만, 사이트의 **사진·글·로고를 복사하지 않아요**(사이트 이용약관은 확인 못 함 — 화면이 자바스크립트로 그려져 정책 페이지를 읽지 못했어요). 사진은 `docs/shared/images/` 로 채워요.
- 실제 관광 데이터가 필요하면 **한국관광공사 관광정보 API(TourAPI, 공공데이터포털)** 를 써요. 무료, 이용허락범위 "제한 없음". 사진은 **공공누리 1유형·3유형**만 제공돼요(3유형은 **변경 금지** — 자르기·필터 금지). 피사체 명예훼손 용도·기업 CI·BI 사용 금지. 출처를 표시해요.
- API 키는 Next.js **서버 쪽**에서만 읽어요(Day 22 AI 실무).
- 배포할 때는 가상 이름 + "교육용" 표시.

## 6. 출처 (2026-11-20 확인)

- Claude Code: [설치](https://code.claude.com/docs/en/setup) · [메모리(CLAUDE.md)](https://code.claude.com/docs/en/memory) · [권한 모드](https://code.claude.com/docs/en/permission-modes) · [스킬](https://code.claude.com/docs/en/skills) · [플러그인](https://code.claude.com/docs/en/plugins) · [서브에이전트](https://code.claude.com/docs/en/sub-agents) · [훅](https://code.claude.com/docs/en/hooks-guide) · [MCP](https://code.claude.com/docs/en/mcp) · [체크포인트](https://code.claude.com/docs/en/checkpointing) · [코드 리뷰](https://code.claude.com/docs/en/code-review-local) · [GitHub Actions](https://code.claude.com/docs/en/github-actions) · [보안](https://code.claude.com/docs/en/security) · [VS Code](https://code.claude.com/docs/en/vs-code)
- Claude 앱·가격: [Projects](https://support.claude.com/en/articles/9517075-what-are-projects) · [Skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) · [커넥터](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) · [가격](https://claude.com/pricing) · [Education](https://claude.com/solutions/education)
- OpenAI: [가격·Codex 플랜](https://learn.chatgpt.com/docs/pricing.md) · [Codex 문서](https://learn.chatgpt.com/docs) · [스킬](https://learn.chatgpt.com/docs/build-skills.md) · [데이터 설정(도움말)](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt)
- Google: [Gemini 요금](https://gemini.google/subscriptions/) · [Gems](https://support.google.com/gemini/answer/15236405) · [Gemini CLI 공지](https://geminicli.com/) · [Antigravity 개요](https://antigravity.google/docs/overview/) · [Gemini CLI → Antigravity 옮기기](https://antigravity.google/docs/cli/gcli-migration/)
- Figma: [Education](https://www.figma.com/education/) · [Education AI 크레딧](https://help.figma.com/hc/en-us/articles/37611757713431-AI-credits-on-the-Education-plan) · [MCP 서버](https://developers.figma.com/docs/figma-mcp-server/) · [MCP 한도](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) · [MCP 안내](https://help.figma.com/hc/en-us/articles/32132100833559) · [Figma 스킬](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP) · [Figma agent](https://www.figma.com/blog/the-figma-agent-is-here/)
- 관광 데이터: [한국관광공사 관광정보 API](https://www.data.go.kr/data/15101811/openapi.do) · [공공누리 안내(문화체육관광부)](https://www.mcst.go.kr/site/s_policy/copyright/knowledge/know13.jsp)

**확인 못 한 것**: OpenAI 도움말 원문(직접 열기 403 — 검색 결과로만 확인), 훅이 Windows에서 실행되는 셸(수업 전 강사 실행 확인 필요), 공공누리 3유형과 이미지 최적화의 관계, Claude Ultra 가격, Codex의 AGENTS.md 읽는 방식 상세(공식 페이지 404), ChatGPT agent 모드 현재 제공 여부(공식 도움말끼리 내용이 다름), Antigravity CLI 설치 명령, Figma MCP의 Gemini·Antigravity 지원, Code Connect의 Education 적용, NotebookLM 무료 범위, 구석구석 이용약관.
