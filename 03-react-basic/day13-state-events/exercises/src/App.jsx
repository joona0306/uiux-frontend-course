// Day 13 기본 과제 — 수량 선택기 + 공지 접기/펼치기
import QuantityPicker from './components/QuantityPicker.jsx';

// TODO 6. 공지 접기/펼치기를 만드세요. (이 TODO 는 이 파일 안 세 군데를 고쳐요)
//   ① 이 파일 맨 위에 useState 를 import 하고, App 안에 isOpen / setIsOpen state 를 만드세요. (처음 값 false)
//   ② 아래 "공지 열기" 버튼을 누르면 isOpen 이 반대로 바뀌게 onClick 을 붙이고,
//      버튼 글자는 isOpen 이면 '공지 닫기', 아니면 '공지 열기' 가 되게 하세요. (삼항 연산자)
//   ③ <p className="notice-body"> 의 className 을 isOpen 이면 'notice-body is-open', 아니면 'notice-body' 로.
//      (CSS 에서 .notice-body 는 숨겨져 있고, .is-open 이 붙으면 보여요)

function App() {
  return (
    <div className="page">
      <h1>장바구니</h1>
      <QuantityPicker productName="린넨 셔츠" price={39000} />
      <QuantityPicker productName="캔버스 스니커즈" price={59000} />

      <div className="notice">
        <button className="notice-toggle" type="button">
          공지 열기
        </button>
        <p className="notice-body">5만 원 이상 구매하면 배송비가 무료예요!</p>
      </div>
    </div>
  );
}

export default App;
