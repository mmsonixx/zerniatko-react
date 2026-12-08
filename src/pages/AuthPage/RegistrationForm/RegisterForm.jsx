import styles from "./RegistrationForm.module.scss";

export const RegistrationForm = () => (
  <section className={styles.registrationForm}>
    <h2 className={styles.registrationForm__title}>Реєстрація</h2>

    <form className={styles.registrationForm__form}>
      <label className={styles.registrationForm__label} htmlFor="registerName">
        Ім'я*
      </label>

      <input
        className={styles.registrationForm__input}
        id="registerName"
        type="text"
        placeholder="Ваше ім'я"
        required
      />

      <label className={styles.registrationForm__label} htmlFor="registerPhone">
        Номер телефону*
      </label>

      <input
        className={styles.registrationForm__input}
        id="registerPhone"
        type="tel"
        placeholder="+38 (0__) ___-__-__"
        required
      />

      <label
        className={styles.registrationForm__label}
        htmlFor="registerPassword"
      >
        Пароль*
      </label>

      <input
        className={styles.registrationForm__input}
        id="registerPassword"
        type="password"
        placeholder="Створіть пароль"
        required
      />

      <button className={styles.registrationForm__button} type="submit">
        Зареєструватися
      </button>
    </form>
  </section>
);