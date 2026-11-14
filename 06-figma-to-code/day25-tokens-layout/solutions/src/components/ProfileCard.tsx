import styles from './ProfileCard.module.css';

// 이 파일은 고치지 않아도 돼요. 스타일은 ProfileCard.module.css 에서 채워요.
function ProfileCard() {
  return (
    <article className={styles.card}>
      <div className={styles.avatar}>민</div>
      <div className={styles.info}>
        <h2 className={styles.name}>김민지</h2>
        <p className={styles.job}>UI 디자이너</p>
      </div>
      <button type="button" className={styles.button}>
        팔로우
      </button>
    </article>
  );
}

export default ProfileCard;
