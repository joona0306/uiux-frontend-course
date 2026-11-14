// src/types.ts — 피드백 보드에서 쓰는 데이터의 모양(타입)

// 피드백 하나
export type Feedback = {
  id: string;
  author: string;
  text: string;
  resolved: boolean;
};

// 거르기 버튼 세 가지 — 이 셋 중 하나만 될 수 있어요 (Day 12 유니언)
export type FeedbackFilter = '전체' | '미해결' | '해결';
