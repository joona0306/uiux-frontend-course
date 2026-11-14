// ===== Step 1. 화면 뼈대와 Summary 컴포넌트 =====
// src/types.ts — 쇼핑 메모 한 줄의 모양(타입). App·ItemRow 가 함께 써요.
export type Item = {
  id: string;
  name: string;
  price: number;
  bought: boolean;
};
