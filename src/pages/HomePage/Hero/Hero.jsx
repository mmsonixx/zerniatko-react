import { Container } from "../../../components/Container/Container";
import HeroImage from "../../../assets/img/hero-coffee.webp";
import styles from "./Hero.module.scss";
export const Hero = () => (
  <section className={styles["hero"]}>
    <Container>
      <div className={styles["hero__container"]}>
        <div className={styles["hero__wrapper"]}>
      <h1 className={styles["hero__title"]}>
        Зернятко — твій шлях до справжньої кави
      </h1>
      <p className={styles["hero__description"]}>
        Ми створили місце, де кожен знайде все для свого кавового ритуалу: від
        зерен преміум-якості до стильних аксесуарів для приготування. Почни день
        із натхнення та бадьорих вражень, що розкривають унікальний смак твоєї
        кави.
      </p>
      <div className={styles["hero__actions"]}>
        <a href="/" className={styles["hero__button"]}>
          До товарів
        </a>

        <a href="/" className={styles["hero__button-secondary"]}>
          Дослідити категорії
        </a>
      </div>
      </div>
      <div className={styles["hero__image"]}>
        <img src={HeroImage} alt="Кавові зерна, кавомолка та турка" />
      </div>
      </div>
    </Container>
  </section>
);
