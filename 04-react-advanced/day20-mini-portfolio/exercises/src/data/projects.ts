// 포트폴리오 사이트 공통 데이터 — Day 20(React)과 Day 24(Next.js)가 같은 모양을 쓴다.
// slug: 주소에 쓰는 영문 이름 (예: /projects/cafe-app)
import type { Project } from '../types.ts'; // docs/shared 에서는 './types' — src/data/ 로 옮겨서 한 칸 위(../)

export const projects: Project[] = [
  {
    slug: 'cafe-app',
    title: '동네 카페 주문 앱',
    summary: '줄 서지 않고 미리 주문하는 모바일 앱 UI',
    tags: ['모바일', 'UX 리서치'],
    thumbnail: '/images/cafe.jpg',
    description: '카페 대기 시간을 줄이기 위해 사용자 인터뷰 5회를 진행하고, 주문 단계를 4단계에서 2단계로 줄였습니다.',
  },
  {
    slug: 'travel-web',
    title: '여행 일정 웹 서비스',
    summary: '친구와 함께 일정을 짜는 협업형 웹 서비스',
    tags: ['웹', '디자인 시스템'],
    thumbnail: '/images/travel.jpg',
    description: '여러 사람이 동시에 일정을 편집할 수 있도록 카드 기반 레이아웃과 색상 토큰을 설계했습니다.',
  },
  {
    slug: 'fitness-dashboard',
    title: '운동 기록 대시보드',
    summary: '한 주 운동량을 한눈에 보는 대시보드',
    tags: ['대시보드', '데이터 시각화'],
    thumbnail: '/images/fitness.jpg',
    description: '복잡한 운동 데이터를 3개의 핵심 지표 카드와 주간 그래프로 정리했습니다.',
  },
];
