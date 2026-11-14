// ===== Step 1. 화면 뼈대와 Summary 컴포넌트 =====
// 요약 문장만 그리는 컴포넌트. 숫자는 부모가 props 로 넘겨줘요. (state 없음)
import { formatPrice } from '../utils.js';

function Summary({ count, total }) {
  return (
    <p className="summary">
      살 것 {count}개 · 남은 금액 {formatPrice(total)}
    </p>
  );
}

export default Summary;
