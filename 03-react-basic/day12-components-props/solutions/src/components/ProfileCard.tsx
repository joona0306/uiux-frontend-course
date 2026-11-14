// Day 12 도전 과제 정답 — ProfileCard 컴포넌트 (Day 11 프로필 카드를 부품으로)
import type { ReactNode } from 'react';

// 사람마다 다른 값(이름·직무·사진)만 props 로 받아요.
// photo 는 파일 이름에서 .jpg 를 뺀 부분 — 템플릿 리터럴로 public/images/ 안의 사진 주소를 만들어요.
// children 에는 Badge 처럼 "있을 수도, 없을 수도 있는" 내용이 들어와요 → ? 를 붙여 선택으로.
type ProfileCardProps = {
  name: string;
  job: string;
  photo: string;
  children?: ReactNode;
};

function ProfileCard({ name, job, photo, children }: ProfileCardProps) {
  return (
    <div className="profile-card">
      <img
        className="profile-image"
        src={`/images/${photo}.jpg`}
        alt={`${name} 프로필 사진`}
      />
      <h3 className="profile-name">{name}</h3>
      {children}
      <p className="profile-job">{job}</p>
    </div>
  );
}

export default ProfileCard;
