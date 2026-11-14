// Day 11 정답 예시 (기본 과제 + 도전 과제)
// 이름·직무 같은 값은 여러분 것으로 달라도 정답이에요.

function App() {
  // TODO 1. 데이터는 return 위에 변수로 — 화면(JSX)과 데이터가 섞이지 않아 고치기 쉬워요.
  //   : string, : number 는 "이 상자에 들어갈 값의 종류"(타입). 다른 종류를 넣으면 npm run build 가 알려 줘요.
  const myName: string = '김민지';
  const myJob: string = 'UI/UX 디자이너';
  const careerYears: number = 2; // 계산에 쓸 숫자라 따옴표 없이
  const myEmail: string = 'minji@example.com';
  const photoUrl: string = '/images/profile-1.jpg';

  // 도전 과제 1. 관련된 정보는 객체 하나로 묶으면 한눈에 보여요.
  //   타입을 안 적어도 TypeScript 가 { title: string; subtitle: string; year: number } 모양으로 추론해요.
  const cover = {
    title: 'PORTFOLIO',
    subtitle: '사용자를 먼저 생각하는 UI 디자인',
    year: 2026,
  };

  return (
    // TODO 6. 카드와 footer 두 개를 돌려주려면 하나로 감싸야 해요. <> </> 는 화면에 흔적을 남기지 않아요.
    <>
      <div className="my-card">
        {/* TODO 2. img 는 닫는 태그가 없으니 /> 로 스스로 닫아요. alt 도 {} 안에 템플릿 리터럴로 */}
        <img className="card-image" src={photoUrl} alt={`${myName} 프로필 사진`} />

        {/* TODO 3. {} 안에 변수 이름을 쓰면 값이 들어가요. */}
        <h1 className="card-name">{myName}</h1>
        <p className="card-job">{myJob}</p>

        {/* TODO 4. {} 안에서는 계산도 돼요. */}
        <p className="card-career">
          경력 {careerYears}년 차 · 내년이면 {careerYears + 1}년 차
        </p>

        {/* TODO 5. 속성값에 변수를 섞을 때는 따옴표 대신 {} + 템플릿 리터럴 */}
        <a className="card-email" href={`mailto:${myEmail}`}>
          {myEmail}
        </a>
      </div>
      <p className="card-footer">© 2026 {myName}</p>

      {/* ===== 도전 과제: 포트폴리오 표지 카드 ===== */}
      <section className="cover">
        <p className="cover-year">{cover.year}</p>
        <h2 className="cover-title">{cover.title}</h2>
        <p className="cover-subtitle">{cover.subtitle}</p>
        <div className="cover-links">
          <a className="cover-link" href="#works">
            작업물 보기
          </a>
          <a className="cover-link" href={`mailto:${myEmail}`}>
            연락하기
          </a>
        </div>
      </section>
    </>
  );
}

export default App;
