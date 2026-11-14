// 데이터 한 항목의 모양 — data/items.ts 의 각 칸이 이렇게 생겼어요.
export type Item = {
  id: number;
  title: string;
  category: string;
  summary: string;
  description: string;
  image: string; // '/images/river.jpg' — public/ 기준 주소
};
