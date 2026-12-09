
import { Container } from "../../../components/Container/Container";
import { ReviewsList } from "../../../components/ReviewsList/ReviewsList";
import styles from "./LastReviews.module.scss";

export const LastReviews = () => (
  <section className={styles.lastReviews}>
    <Container>
      <h2 className={styles.lastReviews__title}>
        Останні відгуки
      </h2>

      <ReviewsList />
    </Container>
  </section>
);
