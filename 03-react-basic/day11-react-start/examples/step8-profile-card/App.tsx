// ===== Step 8. 프로필 카드 만들기 =====
// 데이터(변수)는 return 위에, 화면 모양(JSX)은 return 안에.
// 타입을 적지 않아도 TypeScript 가 처음값을 보고 알아서 정해요(추론). career 는 숫자, 나머지는 글자.

function App() {
  const name = '김민지';
  const job = 'UI/UX 디자이너';
  const career = 2;
  const email = 'minji@example.com';
  const imageUrl = '/images/profile-1.jpg';

  return (
    <div className="profile-card">
      <img className="profile-image" src={imageUrl} alt={`${name} 프로필 사진`} />
      <h1 className="profile-name">{name}</h1>
      <p className="profile-job">{job}</p>
      <p className="profile-career">
        경력 {career}년 차 · 내년이면 {career + 1}년 차
      </p>
      <a className="profile-email" href={`mailto:${email}`}>
        {email}
      </a>
    </div>
  );
}

export default App;
