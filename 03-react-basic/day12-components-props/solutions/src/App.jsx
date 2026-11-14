// Day 12 정답 — 요금제 화면 (기본 과제) + 팀원 소개 (도전 과제)
// TODO 5. 쓰려는 컴포넌트를 모두 import
import PlanCard from './components/PlanCard.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import Badge from './components/Badge.jsx';

function App() {
  return (
    <div className="page">
      <h1>요금제를 골라 주세요</h1>
      <div className="plan-list">
        {/* TODO 6. 같은 PlanCard 를 props 만 바꿔 3번
            — Figma 에서 인스턴스 3개를 놓고 속성만 바꾸는 것과 같아요 */}
        <PlanCard name="Basic" price={0} buttonLabel="선택" buttonVariant="secondary">
          <li>프로젝트 1개</li>
          <li>기본 템플릿</li>
        </PlanCard>
        {/* buttonVariant 를 안 넘기면 Button 의 기본값 'primary' 가 쓰여요 */}
        <PlanCard name="Pro" price={9900} buttonLabel="시작하기">
          <li>프로젝트 무제한</li>
          <li>모든 템플릿</li>
        </PlanCard>
        <PlanCard name="Team" price={29000} buttonLabel="선택" buttonVariant="secondary">
          <li>팀원 5명</li>
          <li>공동 편집</li>
        </PlanCard>
      </div>

      {/* ===== 도전 과제: 팀원 소개 카드 ===== */}
      <h2 className="team-title">우리 팀</h2>
      <div className="team-list">
        <ProfileCard name="김민지" job="UI/UX 디자이너" photo="profile-1">
          <Badge>리더</Badge>
        </ProfileCard>
        <ProfileCard name="이지수" job="프론트엔드 개발자" photo="profile-2">
          <Badge>NEW</Badge>
        </ProfileCard>
        {/* children 없이 쓰면 딱지 자리에 아무것도 안 나와요 */}
        <ProfileCard name="박현우" job="UX 리서처" photo="profile-3" />
      </div>
    </div>
  );
}

export default App;
