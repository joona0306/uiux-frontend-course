import ProductCard from './components/ProductCard.jsx';
import TailwindCard from './components/TailwindCard.jsx';

// ===== Step 3. 카드 바깥 틀 — Auto Layout을 flex로 =====
// ===== Step 8. 같은 카드를 Tailwind로 =====
// 두 번째 <section>(TailwindCard)은 Step 8에서 추가했어요.
function App() {
  return (
    <main className="page">
      <section>
        <h1 className="page-title">CSS Modules + CSS 변수</h1>
        <ProductCard />
      </section>
      <section>
        <h1 className="page-title">Tailwind + @theme</h1>
        <TailwindCard />
      </section>
    </main>
  );
}

export default App;
