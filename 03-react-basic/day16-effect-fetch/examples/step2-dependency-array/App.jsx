// ===== Step 2. 의존성 배열로 실행 시점 정하기 =====
// [searchText] — 처음 한 번 + searchText 가 바뀔 때마다 실행해요.
// 브라우저 탭 제목(document.title)은 React 밖의 세상이라 useEffect 로 맞춰 줘요.
import { useEffect, useState } from 'react';

function App() {
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    console.log('App 이 화면에 나타났어요!');
  }, []);

  useEffect(() => {
    document.title = searchText === '' ? 'MY SHOP' : `"${searchText}" 검색 중 — MY SHOP`;
  }, [searchText]);

  return (
    <header className="header">
      <h1>MY SHOP</h1>
      <input
        className="search"
        type="text"
        placeholder="상품 이름 검색"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
    </header>
  );
}

export default App;
