import { categories } from "../../data/categoriesData";
import styles from "./CategoriesList.module.scss";
export const CategoriesList = () => (
  <ul className={styles["categories__list"]}>
    {categories.map((category) => (
      <li className={styles["categories__item"]} key={category.id}>
        <img
          src={category.image}
          alt={category.title}
          className={styles["categories__img"]}
        />
        <div className={styles["categories__container"]}>
          <button className={styles["categories__title"]}>{category.title}</button>

          <p className={styles["categories__info"]}>{category.description}</p>
        </div>
      </li>
    ))}
  </ul>
);
