
import { Container } from "../../../components/Container/Container";
import { ReviewsList } from "../../../components/ReviewsList/ReviewsList";
import styles from "./GoodReviews.module.scss";

export const GoodReviews = () => (
  <section className={styles.goodReviews}>
    <Container>
      <div className={styles.goodReviews__container}>
        <div className={styles.goodReviews__header}>
          <h2 className={styles.goodReviews__title}>
            Відгуки клієнтів
          </h2>

          <button
            type="button"
            className={styles.goodReviews__button}
          >
            Залишити відгук
          </button>
        </div>

        <ReviewsList />
      </div>
    </Container>
  </section>
);
