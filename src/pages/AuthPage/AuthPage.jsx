import { LoginForm } from "./LoginForm/LoginForm";
import { RegistrationForm } from "./RegistrationForm/RegisterForm";
import LogoIcon from "../../assets/icons/logo.svg";
import styles from "./AuthPage.module.scss";

export const AuthPage = () => {
  return (
    <main className={styles.authPage}>
      <a href="/" className={styles.authPage__logo}>
        <img src={LogoIcon} alt="Зернятко" />
      </a>

      <section className={styles.authPage__container}>
        <div className={styles.authPage__tabs}>
          <input
            className={styles.authPage__radio}
            type="radio"
            name="auth"
            id="login"
            defaultChecked
          />

          <label className={styles.authPage__tab} htmlFor="login">
            Вхід
          </label>

          <input
            className={styles.authPage__radio}
            type="radio"
            name="auth"
            id="register"
          />

          <label className={styles.authPage__tab} htmlFor="register">
            Реєстрація
          </label>
        </div>

        <div className={styles.authPage__forms}>
          <div className={styles.authPage__login}>
            <LoginForm />
          </div>

          <div className={styles.authPage__registration}>
            <RegistrationForm />
          </div>
        </div>
      </section>

      <p className={styles.authPage__copyright}>
        © 2025 Зернятко. Всі права захищені.
      </p>
    </main>
  );
};