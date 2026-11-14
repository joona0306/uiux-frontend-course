// ===== Step 1. 화면 뼈대와 Summary 컴포넌트 =====
// 요약 문장만 그리는 컴포넌트. 숫자는 부모가 props 로 넘겨줘요. (state 없음)
import { formatPrice } from '../utils.ts';

// interface — type 과 거의 같은 일을 하는 다른 표기. 실무 코드에서 아주 자주 봐요.
// label?: 은 선택 props, 아래 label = '살 것' 은 안 넘겼을 때의 기본값이에요.
interface SummaryProps {
  count: number;
  total: number;
  label?: string;
}

function Summary({ count, total, label = '살 것' }: SummaryProps) {
  return (
    <p className="summary">
      {label} {count}개 · 남은 금액 {formatPrice(total)}
    </p>
  );
}

export default Summary;
