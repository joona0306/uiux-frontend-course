// Day 13 정답 — 수량 선택기 + 공지 접기/펼치기 (기본 과제) + 탭 메뉴 (도전 과제)
// TODO 6-①. App 에서도 state 를 쓰니 useState 를 import
import { useState } from 'react';
import QuantityPicker from './components/QuantityPicker.jsx';
import Tabs from './components/Tabs.jsx';

function App() {
  // TODO 6-①. 열림/닫힘처럼 두 가지 상태는 참/거짓(불리언) state 로
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="page">
      <h1>장바구니</h1>
      {/* 같은 컴포넌트 두 개 — 수량 state 는 각자 따로예요 */}
      <QuantityPicker productName="린넨 셔츠" price={39000} />
      <QuantityPicker productName="캔버스 스니커즈" price={59000} />

      <div className="notice">
        {/* TODO 6-②. !isOpen = 지금과 반대 값. 누를 때마다 true ↔ false */}
        <button className="notice-toggle" type="button" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '공지 닫기' : '공지 열기'}
        </button>
        {/* TODO 6-③. Day 06 의 classList.toggle 대신, state 에 따라 className 을 "계산"해요 */}
        <p className={isOpen ? 'notice-body is-open' : 'notice-body'}>
          5만 원 이상 구매하면 배송비가 무료예요!
        </p>
      </div>

      {/* ===== 도전 과제: 탭 메뉴 ===== */}
      <Tabs />
    </div>
  );
}

export default App;
