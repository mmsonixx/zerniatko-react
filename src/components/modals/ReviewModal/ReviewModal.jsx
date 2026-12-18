import styles from "./ReviewModal.module.scss";
export const ReviewsModal = ({ handleCloseModal }) => (
  <div className={styles.backdrop}>
    <div className={styles.reviewsModal}>
      <button
        onClick={handleCloseModal}
        className={styles["reviewsModal__btn-close"]}
      >
        Close
      </button>
      <h2 className={styles["reviewsModal__title"]}>Залишити відгук</h2>
      <form action="" className={styles["reviewsModal__form"]}>
        <label htmlFor="">Ваше імʼя</label>
        <input type="text" placeholder="Ваше імʼя" />
        <label htmlFor="">Відгук</label>
        <input type="text" placeholder="Ваш відгук" />
        <button className={styles["reviewsModal__button"]}>Надіслати</button>
      </form>
    </div>
  </div>
);
