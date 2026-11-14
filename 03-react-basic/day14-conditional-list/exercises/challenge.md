# Day 14 도전 과제 — 카테고리별로 묶어 보기

이번엔 TODO 가 없어요. 기본 과제를 끝낸 `exercises/` 프로젝트에 이어서 만들어 보세요.
지금 목록 **아래에** `<h2>카테고리별 보기</h2>` 제목과 함께 구역을 하나 더 만듭니다.

## 요구사항
1. 카테고리(`상의`, `하의`, `신발`, `가방`)마다 작은 제목(`<h3>`)이 하나씩 있어요. (구역 제목 `<h2>` 아래라서 한 단계 작은 `<h3>`)
2. 각 제목 아래에는 **그 카테고리 상품만** `ProductCard` 로 보여요.
3. 제목 옆에 그 카테고리의 상품 개수를 `상의 (2)` 처럼 보여 주세요.
4. 콘솔에 key 경고가 하나도 없어야 해요.
5. `npm run build` 와 `npm run lint` 가 오류 없이 끝나야 해요.

## 힌트
- 새 컴포넌트 파일(예: `src/components/CategorySections.tsx`)로 나누면 App 이 깔끔해져요. 그 파일에서도 `import { products } from '../data/products.ts';` 로 데이터를 가져와요.
- 카테고리 배열에는 타입을 붙여 보세요: `const categories: Category[] = ['상의', '하의', '신발', '가방'];` (`import type { Category } from '../types.ts';`). 오타(`'산의'`)를 쓰면 빌드가 알려 줘요.
- 여유가 있으면 Step 8처럼 `Record<Category, string>` 으로 카테고리마다 이모지를 정해 제목 앞에 붙여 보세요. (`Array<Product>` 는 `Product[]` 와 같은 뜻이에요.)
- **map 안에 map** 이 필요해요. 바깥 map 은 카테고리 배열을, 안쪽 map 은 그 카테고리 상품을 돌아요.
- 바깥 map 안에서 `const items = products.filter((product) => product.category === category);` 처럼 먼저 걸러 두면 읽기 쉬워요.
  화살표 함수 몸통이 `{ }` 이면 `return (...)` 을 직접 써야 해요.
- key 는 **형제끼리만** 겹치지 않으면 돼요. 바깥 `<section>` 에는 `key={category}`, 안쪽 `<ProductCard>` 에는 `key={product.id}`.
- 섹션 제목 스타일은 `src/App.css` 에 직접 추가하세요.

정답 예시는 `solutions/src/components/CategorySections.tsx` 에 있어요. **먼저 끝까지 해 본 다음** 비교하세요.
