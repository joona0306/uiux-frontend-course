// ===== Step 6. ProductCard 컴포넌트로 나누기 =====
// key 는 map 안의 "바깥 태그" — 이제는 <ProductCard> 에 붙여요.
import { products } from './data/products.ts';
import ProductCard from './components/ProductCard.tsx';

function App() {
  const categories = ['상의', '하의', '신발', '가방'];

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>

      <nav className="filters">
        {categories.map((category) => (
          <button key={category} className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>

      <ul className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}

export default App;
