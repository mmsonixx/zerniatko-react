
import goodsData from "../../../data/coffee.json";
import { MessageNoInfo } from "../../../components/MessageNoInfo/MessageNoInfo";
import styles from "./GoodForPurchase.module.scss";

export const GoodForPurchase = ({ goodId }) => {
  const good = goodsData.find((item) => item._id.$oid === goodId);

  if (!good) {
    return (
      <section className={styles.product}>
        <MessageNoInfo />
      </section>
    );
  }

  return (
    <section className={styles.product}>
      <div className={styles.product__container}>
        <div className={styles["product__image-wrapper"]}>
          <img
            src={good.image}
            alt={good.name}
            className={styles.product__image}
          />
        </div>

        <div className={styles.product__details}>
          <nav className={styles.product__breadcrumbs} aria-label="Хлібні крихти">
            <span className={styles.product__breadcrumb}>Всі товари</span>
            <span className={styles.product__separator}>›</span>
            <span className={styles.product__breadcrumb}>
              {good.category?.$title}
            </span>
            <span className={styles.product__separator}>›</span>
            <span
              className={`${styles.product__breadcrumb} ${styles["product__breadcrumb--active"]}`}
            >
              {good.name}
            </span>
          </nav>

          <h2 className={styles.product__title}>{good.name}</h2>

          <div className={styles["product__price-rating"]}>
            <span className={styles.product__price}>
              {good.price?.prefix} {good.price?.value}{" "}
              {good.price?.currency}
            </span>

            <div className={styles.product__rating}>
              <span className={styles.product__stars}>★★★★★</span>
              <span className={styles["product__rating-value"]}>
                ({good.rate})
              </span>
            </div>
          </div>

          <div className={styles.product__description}>
            <p className={styles.product__info}>{good.info}</p>
            <p className={styles.product__text}>{good.description}</p>
          </div>

          <div className={styles.product__actions}>
            <div className={styles["product__cart-row"]}>
              <button
                type="button"
                className={`${styles.product__button} ${styles["product__button--primary"]}`}
              >
                Додати в кошик
              </button>

              <input
                type="number"
                className={styles.product__quantity}
                defaultValue={1}
                min={1}
                aria-label="Кількість"
              />
            </div>

            <button
              type="button"
              className={`${styles.product__button} ${styles["product__button--secondary"]}`}
            >
              Купити зараз
            </button>
          </div>

          <p className={styles.product__shipping}>
            Безкоштовна доставка для замовлень від 1000 грн
          </p>
        </div>
      </div>
    </section>
  );
};
