// Day 11 기본 과제 — 나만의 프로필 카드
// TODO 아래 빈 줄에 직접 쳐서 채우세요. 하나 채울 때마다 저장(Ctrl + S)하고 화면을 확인하세요.
// JSX 안의 TODO 는 {/* */} 모양의 주석이에요. 지우지 말고 그 아래 줄에 쓰세요.

function App() {
  // TODO 1. 아래 다섯 가지를 const 변수로 만드세요. 이름 뒤에 타입(: string / : number)도 적어요.
  //   - myName      : 내 이름 (string)
  //   - myJob       : 희망 직무 (string)
  //   - careerYears : 경력 연수 (number, 따옴표 없이)
  //   - myEmail     : 이메일 주소 (string, 가짜 주소도 괜찮아요)
  //   - photoUrl    : '/images/profile-1.jpg' (string)
  //   예: const myName: string = '김민지';


  return (
    <div className="my-card">
      {/* TODO 2. 사진을 넣으세요. className 은 "card-image", src 는 photoUrl,
          alt 는 템플릿 리터럴로 `${myName} 프로필 사진`. img 는 /> 로 스스로 닫아야 해요. */}

      {/* TODO 3. <h1 className="card-name"> 에 이름을, <p className="card-job"> 에 직무를 넣으세요. */}

      {/* TODO 4. <p className="card-career"> 안에 "경력 2년 차 · 내년이면 3년 차" 처럼 나오게 하세요.
          숫자는 careerYears 와 careerYears + 1 을 {} 안에 써서 만들어요. */}

      {/* TODO 5. <a className="card-email"> 로 이메일 링크를 만드세요.
          href 는 템플릿 리터럴로 `mailto:${myEmail}`, 링크 글자는 {myEmail}. */}

    </div>
    // TODO 6. ⚠️ 먼저 이 주석 네 줄을 모두 지우세요. (<> 로 감싸면 이 // 주석이 화면에 글자로 나와 버려요)
    //   그다음 카드(</div>) 아래, 카드 "밖"에 <p className="card-footer">© 2026 {myName}</p> 를 추가하세요.
    //   그러면 오류가 나요! 오류 메시지를 읽고, return 안 전체를 <> 와 </> 로 감싸 고치세요.
    //   (TODO 6 할 일은 README 실습 과제 6번에도 적혀 있어요)
  );
}

export default App;
