// ===== Step 3. props로 내용 바꾸기 =====
// { name } — 부모가 넘겨준 props 객체에서 name 만 꺼내기(구조 분해)
// GreetingProps — "Greeting 은 name 이라는 글자(string)를 받아요"라는 props 설명서

type GreetingProps = {
  name: string;
};

function Greeting({ name }: GreetingProps) {
  return <p className="greeting">안녕하세요, {name}님! 반가워요.</p>;
}

export default Greeting;
