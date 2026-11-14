// 팀 공통 타입 — 데이터 한 항목이 "어떻게 생겼는지" 적어 둔 설명서예요.
// 다른 파일에서는 import type { Item } from '@/types'; 로 가져와요.
// TODO(팀): 팀 주제에 맞게 이름과 필드를 바꾸세요. (예: Place, Product) 바꾸면 data/ 와 페이지의 빨간 줄이 고칠 곳을 알려 줘요.

/** 목록·상세 페이지에 보여 줄 항목 하나 (data/items.ts 의 한 항목) */
export type Item = {
  id: number; // 주소에 쓰는 번호 (/items/1)
  title: string;
  category: string;
  summary: string; // 목록 카드에 보이는 한 줄 설명
  description: string; // 상세 페이지에 보이는 긴 설명
  image: string; // '/images/river.jpg' — public/ 기준 주소
};
