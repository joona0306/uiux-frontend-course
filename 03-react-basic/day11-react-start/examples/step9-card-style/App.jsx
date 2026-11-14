// ===== Step 9. 프로필 카드 꾸미기 =====
// App.jsx 는 Step 8 과 같아요. 이번 Step 에서는 index.css 만 바뀌어요.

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
