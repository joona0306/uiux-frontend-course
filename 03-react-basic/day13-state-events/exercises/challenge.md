# Day 13 도전 과제 — 포트폴리오 탭 메뉴 (Day 06 을 React 로)

이번엔 TODO 가 없어요. Day 06 Step 7~8 에서 JS 로 만든 **탭 메뉴**를 React 로 다시 만들어 보세요. **화면과 클래스 이름은 Day 06 과 똑같이** 씁니다.
기본 과제를 끝낸 `exercises/` 프로젝트에 `src/components/Tabs.tsx` 를 새로 만들고, App 맨 아래(공지 아래)에 `<Tabs />` 를 넣으면 됩니다.

## 요구사항 (Day 06 과 같은 사양)
1. 탭 버튼 3개를 `.tabs` 안에 둡니다: `작업`, `소개`, `연락처` (모두 `className="tab-btn"`)
2. 누른 탭 버튼에만 `is-active` 클래스가 붙어요. **처음에는 `작업` 탭**이 골라져 있어요.
3. 버튼 아래 `<div className="tab-panel"><p>...</p></div>` 에 **지금 고른 탭의 내용만** 보여요. 내용 문구도 Day 06 과 같아요.
   - 작업: `모바일 쇼핑 앱 리디자인, 카페 브랜딩`
   - 소개: `사용자를 먼저 생각하는 UI 디자이너 민지입니다.`
   - 연락처: `minji@example.com`
4. 스타일은 Day 06 `style.css` 의 탭 부분(`.tabs`, `.tab-btn`, `.tab-btn.is-active`, `.tab-panel p`)을 `src/index.css` 맨 아래에 옮겨 오세요.

## 힌트
- 이번 state 는 참/거짓이 아니라 **문자열**이에요. 그런데 아무 글자나가 아니라 **세 이름 중 하나**죠? Day 12의 유니언으로 타입을 만들고 꺾쇠에 넣어요.
  `type Tab = '작업' | '소개' | '연락처';` → `const [activeTab, setActiveTab] = useState<Tab>('작업');`
- `<Tab>` 을 빼고 `useState('작업')` 만 쓰면 activeTab 이 그냥 `string` 으로 추론돼서, 아래 `contents[activeTab]` 에서
  `error TS7053: Element implicitly has an 'any' type because expression of type 'string' can't be used to index type ...` 오류가 나요.
  ("아무 글자로는 contents 에서 꺼낼 수 없어요. 어떤 이름표인지 확실해야 해요")
- 버튼마다 `onClick={() => setActiveTab('소개')}` 처럼 **자기 이름**을 넣어요.
- 클래스: `className={activeTab === '소개' ? 'tab-btn is-active' : 'tab-btn'}`
- Day 06 에서는 내용 3개를 **모두 HTML 에 두고** `hidden` 으로 숨겼다 보였다 했죠? React 에서는 `hidden` 대신 **고른 탭의 내용만 그려요.**
  내용은 객체에 담아 두고 꺼내 쓰면 편해요. `const contents = { 작업: '...', 소개: '...', 연락처: '...' };` → `{contents[activeTab]}`
  (객체 이름표가 한글이어도 `contents['소개']` 처럼 대괄호로 꺼낼 수 있어요.)
- 다 만들면 `npm run build` 로 타입 검사까지 통과하는지 확인하세요.
- Day 06 에서는 "① 전부 끄기 → ② 누른 것만 켜기"를 `classList.remove` / `classList.add` 로 직접 했죠. React 에서는 **state 만 바꾸면** 클래스와 내용이 따라 바뀌어요.

정답 예시는 `solutions/src/components/Tabs.tsx` 와 `solutions/src/index.css` 아래쪽에 있어요. **먼저 끝까지 해 본 다음** 비교하세요.
