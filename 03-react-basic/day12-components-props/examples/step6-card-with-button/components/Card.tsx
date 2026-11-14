// ===== Step 5. children으로 안쪽 내용 받기 =====
// children = <Card> 와 </Card> 사이에 넣은 내용 전부
// ReactNode = JSX 에 넣을 수 있는 모든 것(글자, 태그, 컴포넌트). 타입만 가져오니 import type
// interface = type 과 거의 같은 일. 실무 코드에서 아주 많이 보여서 Card 는 이 모양으로 써 봐요.
import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
}

function Card({ title, children }: CardProps) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default Card;
