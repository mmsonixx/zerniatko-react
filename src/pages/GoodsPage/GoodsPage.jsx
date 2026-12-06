import { Container } from "../../components/Container/Container";
import { CategoriesFilter } from "./CategoriesFilter/CategoriesFilter";
import { GoodsList } from "../../components/GoodsList/GoodsList";
import { LoadMoreButton } from "../../components/Button/LoadMoreButton/LoadMoreButton";
import styles from "./GoodsPage.module.scss";

export const GoodsPage = () => (
  <section className={styles.goodsPage}>
    <Container>
      <h2 className={styles["goodsPage__title"]}>Всі товари</h2>

      <div className={styles["goodsPage__container"]}>
        <CategoriesFilter />

        <div className={styles["goodsPage__content"]}>
          <GoodsList />

          <LoadMoreButton className={styles["goodsPage__button"]} />
        </div>
      </div>
    </Container>
  </section>
);
