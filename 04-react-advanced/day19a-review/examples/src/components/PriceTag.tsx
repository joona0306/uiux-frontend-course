// ===== Step 5. CSS Module 가격표 — 조건부 class =====
// Tailwind 프로젝트에서도 CSS Module 을 함께 쓸 수 있어요. (Day 19 AboutPage 처럼)
import styles from './PriceTag.module.css';
import { formatPrice } from '../utils.ts';

type PriceTagProps = {
  price: number;
};

function PriceTag({ price }: PriceTagProps) {
  // 5만 원 이상이면 class 두 개(price + premium), 아니면 하나
  const className = price >= 50000 ? `${styles.price} ${styles.premium}` : styles.price;

  return <p className={className}>{formatPrice(price)}</p>;
}

export default PriceTag;
