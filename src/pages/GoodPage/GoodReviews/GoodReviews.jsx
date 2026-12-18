import { Component } from "react";
import { Container } from "../../../components/Container/Container";
import { ReviewsList } from "../../../components/ReviewsList/ReviewsList";
import { ReviewsModal } from "../../../components/modals/ReviewModal/ReviewModal";
import styles from "./GoodReviews.module.scss";

export class GoodReviews extends Component {
  state = { isOpen: true };

  handleOpenModal = () => {
    this.setState({ isOpen: true });
    const body = document.querySelector("body");
    body.classList.add(styles.noScroll);
  };

  handleCloseModal = () => {
    this.setState({ isOpen: false });
    const body = document.querySelector("body");
    body.classList.remove(styles.noScroll);
  };

  render() {
    return (
      <section className={styles.goodReviews}>
        <Container>
          <div className={styles.goodReviews__container}>
            <div className={styles.goodReviews__header}>
              <h2 className={styles.goodReviews__title}>Відгуки клієнтів</h2>
              <button
                type="button"
                className={styles.goodReviews__button}
                onClick={this.handleOpenModal}
              >
                Залишити відгук
              </button>
            </div>
            <ReviewsList />
            {this.state.isOpen && (
              <ReviewsModal handleCloseModal={this.handleCloseModal} />
            )}
          </div>
        </Container>
      </section>
    );
  }
}
