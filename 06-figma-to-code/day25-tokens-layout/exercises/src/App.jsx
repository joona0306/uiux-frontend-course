import ProfileCard from './components/ProfileCard.jsx';
import TailwindProfileCard from './components/TailwindProfileCard.jsx';

// 이 파일은 고치지 않아도 돼요. 두 카드를 나란히 보여 줘요.
function App() {
  return (
    <main className="page">
      <section>
        <h1 className="page-title">CSS Modules + CSS 변수</h1>
        <ProfileCard />
      </section>
      <section>
        <h1 className="page-title">Tailwind + @theme</h1>
        <TailwindProfileCard />
      </section>
    </main>
  );
}

export default App;
