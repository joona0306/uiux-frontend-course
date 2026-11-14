// Day 14 도전 과제 정답 — 카테고리별로 묶어 보기 (map 안에 map)
import products from '../data/products.json';
import ProductCard from './ProductCard.jsx';

const categories = ['상의', '하의', '신발', '가방'];

function CategorySections() {
  return (
    <div className="category-sections">
      <h2 className="category-sections-title">카테고리별 보기</h2>
      {categories.map((category) => {
        // 몸통이 { } 인 화살표 함수 — 먼저 거르고, return 을 직접 써요.
        const items = products.filter((product) => product.category === category);
        return (
          // 바깥 map 의 key: 카테고리 이름 (형제 section 끼리 겹치지 않음)
          <section key={category}>
            <h3 className="category-title">
              {category} ({items.length})
            </h3>
            <ul className="product-list">
              {/* 안쪽 map 의 key: 상품 id — key 는 "같은 목록 안의 형제끼리만" 달라도 돼요 */}
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export default CategorySections;
