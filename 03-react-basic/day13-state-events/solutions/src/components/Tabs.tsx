// Day 13 도전 과제 정답 — 포트폴리오 탭 메뉴 (Day 06 Step 7~8 을 React 로)
// 화면 구조·클래스 이름·문구는 Day 06 과 같아요: .tabs > .tab-btn, .tab-panel
import { useState } from 'react';

// 고를 수 있는 탭 이름 세 개 — Day 12 의 유니언. 이 셋 말고 다른 글자는 못 들어와요.
type Tab = '작업' | '소개' | '연락처';

// 탭 내용은 바뀌지 않는 데이터라 컴포넌트 밖에 한 번만 만들어 둬요.
const contents = {
  작업: '모바일 쇼핑 앱 리디자인, 카페 브랜딩',
  소개: '사용자를 먼저 생각하는 UI 디자이너 민지입니다.',
  연락처: 'minji@example.com',
};

function Tabs() {
  // 고른 탭 "이름"을 state 로 — 참/거짓이 아니라 문자열 state 예요. 처음은 Day 06 처럼 '작업'.
  // useState('작업') 만 쓰면 TS 는 그냥 string 으로 추론해서 contents[activeTab] 에서 오류가 나요.
  // <Tab> 으로 "세 이름 중 하나"라고 알려 주면 contents 에서 안전하게 꺼낼 수 있어요.
  const [activeTab, setActiveTab] = useState<Tab>('작업');

  return (
    <section className="tabs-section">
      <div className="tabs">
        {/* Day 06 은 "① 전부 끄기 → ② 누른 것만 켜기"를 직접 했죠.
            여기서는 "지금 고른 탭이면 is-active" 규칙만 쓰면 나머지 버튼은 저절로 꺼져요. */}
        <button
          className={activeTab === '작업' ? 'tab-btn is-active' : 'tab-btn'}
          type="button"
          onClick={() => setActiveTab('작업')}
        >
          작업
        </button>
        <button
          className={activeTab === '소개' ? 'tab-btn is-active' : 'tab-btn'}
          type="button"
          onClick={() => setActiveTab('소개')}
        >
          소개
        </button>
        <button
          className={activeTab === '연락처' ? 'tab-btn is-active' : 'tab-btn'}
          type="button"
          onClick={() => setActiveTab('연락처')}
        >
          연락처
        </button>
      </div>
      {/* Day 06 은 내용 3개를 모두 두고 hidden 으로 숨겼어요.
          React 에서는 고른 탭의 내용 하나만 그려요. 객체[이름표] — activeTab 이 '소개' 면 contents['소개'] */}
      <div className="tab-panel">
        <p>{contents[activeTab]}</p>
      </div>
    </section>
  );
}

export default Tabs;
