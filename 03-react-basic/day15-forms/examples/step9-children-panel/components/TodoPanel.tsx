// ===== Step 9. 층이 깊어지면 children으로 넘겨 층 줄이기 =====
// TodoPanel 은 "흰 카드 + 제목" 껍데기만 맡아요. 안에 무엇이 들어갈지는 부모(App)가 children 으로 정해요.
// 그래서 todos, onToggle, onDelete 를 받아서 아래로 전달만 하는 일이 없어졌어요.
import type { ReactNode } from 'react';

type TodoPanelProps = {
  title: string;
  children: ReactNode;
};

function TodoPanel({ title, children }: TodoPanelProps) {
  return (
    <section className="panel">
      <h2 className="panel-title">{title}</h2>
      {children}
    </section>
  );
}

export default TodoPanel;
