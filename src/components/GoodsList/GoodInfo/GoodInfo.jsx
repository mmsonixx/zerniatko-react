
import styles from "./GoodInfo.module.scss";

export const GoodInfo = ({ good }) => {
  return (
    <li className={styles["good__item"]}>
      <div className={styles["good__item-image-wrapper"]}>
        <img
          className={styles["good__item-image"]}
          src={good.image}
          alt={good.name}
        />
      </div>

      <div className={styles["good__item-content"]}>
        <p className={styles["good__item-rating"]}>
          ★★★★★
          <span>{good.rate}</span>
        </p>

        <h3 className={styles["good__item-title"]}>
          {good.name}
        </h3>

        <p className={styles["good__item-description"]}>
          {good.info}
        </p>

        <p className={styles["good__item-price"]}>
          {good.price.value} {good.price.currency}
        </p>

        <button className={styles["good__item-button"]}>
          Детальніше
        </button>
      </div>
    </li>
  );
};
