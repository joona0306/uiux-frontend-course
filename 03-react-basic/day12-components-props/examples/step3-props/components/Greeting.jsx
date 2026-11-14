// ===== Step 3. props로 내용 바꾸기 =====
// { name } — 부모가 넘겨준 props 객체에서 name 만 꺼내기(구조 분해)

function Greeting({ name }) {
  return <p className="greeting">안녕하세요, {name}님! 반가워요.</p>;
}

export default Greeting;
