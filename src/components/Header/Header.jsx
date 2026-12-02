import { Container } from "../Container/Container";
import LogoIcon from "../../assets/icons/logo.svg";
import { RiShoppingCartLine } from "react-icons/ri";
import styles from "./Header.module.scss";

export const Header = () => (
  <header className={styles.header}>
    <Container>
      <div className={styles["header__container"]}>
        <input
          type="checkbox"
          id="toggle"
          className={styles["header__toggle"]}
        />

        <div className={styles["header__top"]}>
          <a href="/" className={styles["header__logo"]}>
            <img
              src={LogoIcon}
              alt="Зернятко"
              className={styles["header__logo-icon"]}
            />
          </a>

          <label htmlFor="toggle" className={styles["header__menu-btn"]}>
            <span></span>
            <span></span>
            <span></span>
          </label>

          <a
            href="/cart"
            className={`${styles["header__cart"]} ${styles["header__cart--mobile"]}`}
            aria-label="Кошик"
          >
            <RiShoppingCartLine className={styles["header__cart-icon"]} />
          </a>
        </div>

        <div className={styles["header__menu"]}>
          <nav className={styles["header__nav"]}>
            <ul className={styles["header__nav-list"]}>
              <li className={styles["header__nav-item"]}>
                <a href="#" className={styles["header__nav-link"]}>
                  Головна
                </a>
              </li>

              <li className={styles["header__nav-item"]}>
                <a href="#" className={styles["header__nav-link"]}>
                  Товари
                </a>
              </li>

              <li className={styles["header__nav-item"]}>
                <a href="#" className={styles["header__nav-link"]}>
                  Категорії
                </a>
              </li>
            </ul>
          </nav>

          <div className={styles["header__actions"]}>
            <a href="/login" className={styles["header__login"]}>
              Вхід
            </a>

            <a href="/register" className={styles["header__register"]}>
              Реєстрація
            </a>
            <a
              href="/cart"
              className={`${styles["header__cart"]} ${styles["header__cart--desktop"]}`}
              aria-label="Кошик"
            >
              <RiShoppingCartLine className={styles["header__cart-icon"]} />
            </a>
          </div>
        </div>
      </div>
    </Container>
  </header>
);
