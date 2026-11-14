// ===== Step 5. children으로 안쪽 내용 받기 =====
// children = <Card> 와 </Card> 사이에 넣은 내용 전부

function Card({ title, children }) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default Card;
