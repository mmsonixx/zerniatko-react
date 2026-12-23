import { Component } from "react";
import styles from "./CategoriesFilter.module.scss";

export class CategoriesFilter extends Component {
  state = {
    activeCategory: "Усі",
    selectedBrands: [],
  };
  handleCategoryChange = (category) => {
    this.setState({
      activeCategory: category,
    });
  };

  handleBrandChange = (brand) => {
    this.setState((prevState) => {
      const isSelected = prevState.selectedBrands.includes(brand);

      return {
        selectedBrands: isSelected
          ? prevState.selectedBrands.filter((item) => item !== brand)
          : [...prevState.selectedBrands, brand],
      };
    });
  };

  resetBrands = () => {
    this.setState({
      selectedBrands: [],
    });
  };

  resetAll = () => {
    this.setState({
      activeCategory: "Усі",
      selectedBrands: [],
    });
  };
  render() {
    return (
      <section className={styles.categoriesFilter}>
        <div className={styles.categoriesFilter__top}>
          <h3>Фільтри</h3>

          <button
            type="button"
            className={styles["categoriesFilter__reset-btn"]}
            onClick={this.resetAll}
          >
            Очистити всі
          </button>
        </div>

        <details className={styles["categoriesFilter__dropdown"]} open>
          <summary className={styles["categoriesFilter__summary"]}>
            Фільтри
          </summary>

          <div className={styles["categoriesFilter__dropdown-content"]}>
            <nav>
              <ul className={styles["categoriesFilter__category-list"]}>
                {[
                  "Усі",
                  "Кава в зернах",
                  "Мелена кава",
                  "Кавоварки та аксесуари",
                  "Гаджети для бариста",
                  "Чашки та термоси",
                  "Фільтри та витратні матеріали",
                  "Капсульна кава",
                  "Розчинна кава",
                  "Сиропи та добавки",
                  "Подарункові набори",
                  "Зберігання кави",
                  "Печиво та солодощі до кави",
                ].map((category) => (
                  <li
                    className={styles["categoriesFilter__category-item"]}
                    key={category}
                  >
                    <a
                      href="#"
                      onClick={(event) => {
                        event.preventDefault();
                        this.handleCategoryChange(category);
                      }}
                      className={
                        this.state.activeCategory === category
                          ? `${styles["categoriesFilter__category-link"]} ${styles["categoriesFilter__category-link--active"]}`
                          : styles["categoriesFilter__category-link"]
                      }
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <hr className={styles["categoriesFilter__divider"]} />

            <div className={styles["categoriesFilter__section"]}>
              <div className={styles["categoriesFilter__section-header"]}>
                <h3>Бренд/Виробник</h3>

                <button
                  type="button"
                  className={styles["categoriesFilter__reset-btn"]}
                  onClick={this.resetBrands}
                >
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
                  <label
                    className={styles["categoriesFilter__checkbox-item"]}
                    key={value}
                  >
                    <input
                      type="checkbox"
                      name="brand"
                      value={value}
                      checked={this.state.selectedBrands.includes(value)}
                      onChange={() => this.handleBrandChange(value)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className={styles["categoriesFilter__divider"]} />

            <div className={styles["categoriesFilter__section"]}>
              <div className={styles["categoriesFilter__section-header"]}>
                <h3>Ціна</h3>

                <button
                  type="button"
                  className={styles["categoriesFilter__reset-btn"]}
                >
                  Очистити
                </button>
              </div>

              <div className={styles["categoriesFilter__price-slider-wrapper"]}>
                <div className={styles["categoriesFilter__slider-track"]}>
                  <div className={styles["categoriesFilter__slider-range"]} />

                  <div
                    className={`${styles["categoriesFilter__slider-thumb"]} ${styles["categoriesFilter__slider-thumb--min"]}`}
                  />

                  <div
                    className={`${styles["categoriesFilter__slider-thumb"]} ${styles["categoriesFilter__slider-thumb--max"]}`}
                  />
                </div>

                <div className={styles["categoriesFilter__price-values"]}>
                  <span>0 ₴</span>
                  <span>5000 ₴</span>
                </div>
              </div>
            </div>
          </div>
        </details>
      </section>
    );
  }
}
