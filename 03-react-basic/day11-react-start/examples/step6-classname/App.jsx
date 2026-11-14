// ===== Step 6. className과 닫는 태그 =====
// HTML의 class 대신 className, <img>처럼 닫는 태그가 없는 태그는 <img /> 로 스스로 닫아요.

function App() {
  return (
    <div className="box">
      <h1>안녕, React!</h1>
      <p>오늘은 JSX를 배워요.</p>
      <img src="/images/landscape.jpg" alt="풍경 사진" />
    </div>
  );
}

export default App;
