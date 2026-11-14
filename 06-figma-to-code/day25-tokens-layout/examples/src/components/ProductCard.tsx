import styles from './ProductCard.module.css';

// Figma 메인 컴포넌트 "ProductCard"(my-shop-design · Components 페이지)를 그대로 옮긴 컴포넌트
function ProductCard() {
  return (
    // ===== Step 3. 카드 바깥 틀 — Auto Layout을 flex로 =====
    <article className={styles.card}>
      <img
        className={styles.image}
        src="/images/shirt.jpg"
        alt="린넨 셔츠 사진"
      />

      {/* ===== Step 4. 카드 안쪽 글자 — 텍스트 스타일 옮기기 ===== */}
      <span className={styles.tag}>상의</span>
      <h2 className={styles.title}>린넨 셔츠</h2>
      <p className={styles.description}>가볍고 시원한 여름용 셔츠예요.</p>

      {/* ===== Step 5. 가격 줄 — Fill과 Hug 옮기기 ===== */}
      <div className={styles.footer}>
        <strong className={styles.price}>39,000원</strong>
        {/* Figma 에서는 Button 인스턴스(primary · sm) — 오늘은 sm 값만 옮기고, 컴포넌트로 옮기는 건 Day 26 */}
        <button type="button" className={styles.button}>
          담기
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
