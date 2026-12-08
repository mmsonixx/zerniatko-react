import styles from "./CreateOrderForm.module.scss";

export const CreateOrderForm = () => (
  <section className={styles.createOrderForm}>
    <h2 className={styles.createOrderForm__title}>
      Особиста інформація
    </h2>

    <form className={styles.createOrderForm__form}>
      <label className={styles.createOrderForm__label} htmlFor="firstName">
        Імʼя*
      </label>

      <input
        className={styles.createOrderForm__input}
        id="firstName"
        type="text"
        placeholder="Ваше імʼя"
        required
      />

      <label className={styles.createOrderForm__label} htmlFor="lastName">
        Прізвище
      </label>

      <input
        className={styles.createOrderForm__input}
        id="lastName"
        type="text"
        placeholder="Ваше прізвище"
      />

      <label className={styles.createOrderForm__label} htmlFor="phone">
        Номер телефону*
      </label>

      <input
        className={styles.createOrderForm__input}
        id="phone"
        type="tel"
        placeholder="+38 (0__) ___-__-__"
        required
      />

      <label className={styles.createOrderForm__label} htmlFor="city">
        Місто доставки*
      </label>

      <input
        className={styles.createOrderForm__input}
        id="city"
        type="text"
        placeholder="Ваше місто"
        required
      />

      <label className={styles.createOrderForm__label} htmlFor="branch">
        Номер відділення Нової Пошти*
      </label>

      <input
        className={styles.createOrderForm__input}
        id="branch"
        type="text"
        placeholder="1"
        required
      />

      <label className={styles.createOrderForm__label} htmlFor="comment">
        Коментар
      </label>

      <textarea
        className={styles.createOrderForm__textarea}
        id="comment"
        placeholder="Введіть ваш коментар"
        rows={4}
      />

      <button className={styles.createOrderForm__button} type="submit">
        Оформити замовлення
      </button>
    </form>
  </section>
);