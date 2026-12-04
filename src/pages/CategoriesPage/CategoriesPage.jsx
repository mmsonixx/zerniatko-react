import { Container } from "../../components/Container/Container";
import { CategoriesList } from "../../components/CategoriesList/CategoriesList";
import { LoadMoreButton } from "../../components/Button/LoadMoreButton/LoadMoreButton";
import styles from "./CategoriesPage.module.scss";
export const CategoriesPage = () => (<section className={styles["categoriesPage"]}>
<Container>
    <div className={styles["categoriesPage__container"]}>
    <h2 className={styles["categoriesPage__title"]}>Категорії</h2>
<CategoriesList/>
<LoadMoreButton className={styles["categoriesPage__button"]}/>
</div>
</Container>
</section>);