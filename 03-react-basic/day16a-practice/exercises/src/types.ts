// 공통 타입 — React(Day 11~)·Next.js(Day 21~) 단원이 같은 모양을 쓴다.
// 데이터 파일(products.json, projects.ts)의 "한 항목이 어떻게 생겼는지"를 적어 둔 설명서예요.

/** 상품 카테고리 — products.json 의 category 값은 이 넷 중 하나 */
export type Category = '상의' | '하의' | '신발' | '가방';

/** 상품 하나 (docs/shared/products.json 의 한 항목) */
export type Product = {
  id: number;
  name: string;
  category: Category;
  price: number; // 원 단위 숫자 (39000)
  image: string; // '/images/shirt.jpg' — public/ 기준 주소
  liked: boolean;
};

/** 포트폴리오 프로젝트 하나 (docs/shared/projects.ts 의 한 항목) */
export type Project = {
  slug: string; // 주소에 쓰는 영문 이름 (/projects/cafe-app)
  title: string;
  summary: string;
  tags: string[];
  thumbnail: string; // '/images/cafe.jpg'
  description: string;
};
