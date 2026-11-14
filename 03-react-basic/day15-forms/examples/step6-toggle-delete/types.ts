// ===== Step 4. 할 일 배열 state 만들기 =====
// src/types.ts — 할 일 하나의 모양(타입). 여러 파일이 함께 쓰니 따로 두고 export 해요.
export type Todo = {
  id: string;
  text: string;
  done: boolean;
};
