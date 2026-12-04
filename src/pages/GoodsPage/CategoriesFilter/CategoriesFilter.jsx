
import styles from "./CategoriesFilter.module.scss";

export const CategoriesFilter = () => (
  <section className={styles["categoriesFilter"]}>
   

    <div className={styles["categoriesFilter__top"]}>
      <h3>Фільтри</h3>
      <button type="button" className={styles["categoriesFilter__reset-btn"]}>
        Очистити всі
      </button>
    </div>

    <nav>
      <ul className={styles["categoriesFilter__category-list"]}>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link--active"]}>
            Усі
          </a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Кава в зернах</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Мелена кава</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Кавоварки та аксесуари</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Гаджети для бариста</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Чашки та термоси</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Фільтри та витратні матеріали</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Капсульна кава</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Розчинна кава</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Сиропи та добавки</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Подарункові набори</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Зберігання кави</a>
        </li>
        <li className={styles["categoriesFilter__category-item"]}>
          <a href="#" className={styles["categoriesFilter__category-link"]}>Печиво та солодощі до кави</a>
        </li>
      </ul>
    </nav>

    <hr className={styles["categoriesFilter__divider"]} />

    <div className={styles["categoriesFilter__section"]}>
      <div className={styles["categoriesFilter__section-header"]}>
        <h3>Бренд/Виробник</h3>
        <button type="button" className={styles["categoriesFilter__reset-btn"]}>
          Очистити
        </button>
      </div>

      <div className={styles["categoriesFilter__brand-list"]}>
        {[
          ["lavazza", "Lavazza"],
          ["illy", "Illy"],
          ["bialetti", "Bialetti"],
          ["hario", "Hario"],
          ["timemore", "Timemore"],
          ["svit-kavy", "Svit Kavy"],
          ["foundation", "Foundation Coffee Roasters"],
          ["rocket-espresso", "Rocket Espresso"],
        ].map(([value, label]) => (
          <label className={styles["categoriesFilter__checkbox-item"]} key={value}>
            <input type="checkbox" name="brand" value={value} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </div>

    <hr className={styles["categoriesFilter__divider"]} />

    <div className={styles["categoriesFilter__section"]}>
      <div className={styles["categoriesFilter__section-header"]}>
        <h3>Ціна</h3>
        <button type="button" className={styles["categoriesFilter__reset-btn"]}>
          Очистити
        </button>
      </div>

      <div className={styles["categoriesFilter__price-slider-wrapper"]}>
        <div className={styles["categoriesFilter__slider-track"]}>
          <div className={styles["categoriesFilter__slider-range"]} />

          <div
            className={`${styles["categoriesFilter__slider-thumb"]} ${styles["categoriesFilter__slider-thumb--min"]}`}
            role="slider"
            aria-label="Мінімальна ціна"
            aria-valuemin="0"
            aria-valuemax="5000"
            aria-valuenow="0"
          />

          <div
            className={`${styles["categoriesFilter__slider-thumb"]} ${styles["categoriesFilter__slider-thumb--max"]}`}
            role="slider"
            aria-label="Максимальна ціна"
            aria-valuemin="0"
            aria-valuemax="5000"
            aria-valuenow="1400"
          />
        </div>

        <div className={styles["categoriesFilter__price-values"]}>
          <span>0 ₴</span>
          <span>5000 ₴</span>
        </div>
      </div>
    </div>
  </section>
);
