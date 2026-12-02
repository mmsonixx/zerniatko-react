import { Container } from "../../../components/Container/Container";
import { CategoriesSlider } from "./CategoriesSlider/CategoriesSlider";
import styles from "./PopularCategories.module.scss";
export const PopularCategories = () => (
  <section className={styles["popularCategories"]}>
    <Container>
      <div className={styles["popularCategories__container"]}>
        <h2 className={styles["popularCategories__title"]}>
          Популярні категорії
        </h2>
        <button className={styles["popularCategories__button"]}>
          Всі категорії
        </button>
      </div>
      <CategoriesSlider />
    </Container>
  </section>
);
