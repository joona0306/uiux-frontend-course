// 예시 데이터 — 자리 표시용이에요. 팀 주제에 맞게 바꾸세요.
// 항목의 모양은 types.ts 의 Item 과 같아야 해요. 필드가 빠지거나 철자가 다르면 npm run build 가 알려 줘요.
import type { Item } from '@/types';

export const items: Item[] = [
  {
    id: 1,
    title: '아침 산책 코스',
    category: '산책',
    summary: '강변을 따라 걷는 40분 코스',
    description: '출근 전에 가볍게 걷기 좋은 강변 코스입니다. 자리 표시용 예시 데이터이니 팀 주제에 맞게 바꾸세요.',
    image: '/images/river.jpg',
  },
  {
    id: 2,
    title: '동네 북카페',
    category: '카페',
    summary: '조용히 책 읽기 좋은 2층 카페',
    description: '창가 자리가 넓고 콘센트가 많은 카페입니다. 자리 표시용 예시 데이터이니 팀 주제에 맞게 바꾸세요.',
    image: '/images/bookcafe.jpg',
  },
  {
    id: 3,
    title: '주말 플리마켓',
    category: '행사',
    summary: '매주 토요일 공원에서 열리는 시장',
    description: '직접 만든 소품과 먹거리를 파는 작은 시장입니다. 자리 표시용 예시 데이터이니 팀 주제에 맞게 바꾸세요.',
    image: '/images/market.jpg',
  },
  {
    id: 4,
    title: '작은 미술관',
    category: '전시',
    summary: '입장료 없는 동네 갤러리',
    description: '한 달마다 전시가 바뀌는 작은 갤러리입니다. 자리 표시용 예시 데이터이니 팀 주제에 맞게 바꾸세요.',
    image: '/images/gallery.jpg',
  },
  {
    id: 5,
    title: '야경 전망대',
    category: '산책',
    summary: '해 질 무렵 가기 좋은 언덕',
    description: '도시 야경이 한눈에 보이는 언덕입니다. 자리 표시용 예시 데이터이니 팀 주제에 맞게 바꾸세요.',
    image: '/images/nightview.jpg',
  },
  {
    id: 6,
    title: '브런치 식당',
    category: '카페',
    summary: '주말 오전에만 여는 브런치 가게',
    description: '에그 베네딕트가 대표 메뉴인 가게입니다. 자리 표시용 예시 데이터이니 팀 주제에 맞게 바꾸세요.',
    image: '/images/brunch.jpg',
  },
];
