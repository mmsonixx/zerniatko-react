import styles from "./LoginForm.module.scss";

export const LoginForm = () => (
  <section className={styles.loginForm}>
    <h2 className={styles.loginForm__title}>Вхід</h2>

    <form className={styles.loginForm__form}>
      <label className={styles.loginForm__label} htmlFor="loginPhone">
        Номер телефону*
      </label>

      <input
        className={styles.loginForm__input}
        id="loginPhone"
        type="tel"
        placeholder="+38 (0__) ___-__-__"
        required
      />

      <label className={styles.loginForm__label} htmlFor="loginPassword">
        Пароль*
      </label>

      <input
        className={styles.loginForm__input}
        id="loginPassword"
        type="password"
        placeholder="Введіть пароль"
        required
      />

      <button className={styles.loginForm__button} type="submit">
        Увійти
      </button>
    </form>
  </section>
);