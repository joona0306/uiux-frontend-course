// Day 12 도전 과제 정답 — Badge 컴포넌트
// 딱지 글자를 children 으로 받으면 <Badge>리더</Badge> 처럼 HTML 태그 쓰듯 쓸 수 있어요.
function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

export default Badge;
