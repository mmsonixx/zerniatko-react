
import { useState } from "react";
import { Container } from "../Container/Container";
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import LogoIcon from "../../assets/icons/logo.svg";
import styles from "./Footer.module.scss";
import { Button } from "../Button/Button/Button";

export const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footer__container}>
          <a href="/" className={styles.footer__logo}>
            <img
              src={LogoIcon}
              alt="Coffee"
              className={styles["footer__logo-icon"]}
            />
          </a>

          <div className={styles.footer__navigation}>
            <h3 className={styles.footer__heading}>Меню</h3>

            <ul className={styles.footer__list}>
              <li className={styles.footer__item}>
                <a href="/">Головна</a>
              </li>
              <li className={styles.footer__item}>
                <a href="#products">Товари</a>
              </li>
              <li className={styles.footer__item}>
                <a href="#categories">Категорії</a>
              </li>
            </ul>
          </div>

          <div className={styles.footer__subscribe}>
            <h3 className={styles["footer__heading-form"]}>
              Підписатися
            </h3>

            <p className={styles.footer__description}>
              Приєднуйтесь до нашої розсилки, щоб бути в курсі новинок та акцій.
            </p>

            <form className={styles.footer__form}>
              <input
                className={styles.footer__input}
                type="email"
                placeholder="Введіть ваш email"
                aria-label="Ваш email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button
                className={styles.footer__button}
                type="submit"
                variant="footer"
                disabled={!email.trim()}
              >
                Підписатися
              </Button>
            </form>
          </div>
        </div>

        <hr className={styles.footer__divider} />

        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            © 2025 Зернятко. Всі права захищені.
          </p>

          <div className={styles.footer__socials}>
            <ul className={styles.footer__links}>
              <li className={styles.footer__link}>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                  <FaFacebook className={styles.footer__icon} />
                </a>
              </li>
              <li className={styles.footer__link}>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                  <FaInstagram className={styles.footer__icon} />
                </a>
              </li>
              <li className={styles.footer__link}>
                <a href="https://x.com/" target="_blank" rel="noreferrer">
                  <FaXTwitter className={styles.footer__icon} />
                </a>
              </li>
              <li className={styles.footer__link}>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                  <FaYoutube className={styles.footer__icon} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
};
