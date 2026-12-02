import { Container } from "../../../components/Container/Container";
import { FiSun } from "react-icons/fi";
import styles from "./Benefits.module.scss";
import { MdOutlineCoffee, MdOutlineCalendarToday  } from "react-icons/md";
export const Benefits = () => (<section className={styles["benefits"]}>
    <Container>
<h2 className={styles["benefits__title"]}>Чому варто обрати Зернятко?</h2>
<ul className={styles["benefits__list"]}>
    <li className={styles["benefits__item"]}>
        <FiSun className={styles["benefits__icon"]} />
        <h3 className={styles["benefits__item-title"]}>Смак і якість</h3>
        <p className={styles["benefits__info"]}>Лише відібрані кавові зерна та товари від перевірених виробників.</p>
    </li>
    <li className={styles["benefits__item"]}>
    <MdOutlineCoffee className={styles["benefits__icon"]} />
        <h3 className={styles["benefits__item-title"]}>Усе для кавового ритуалу</h3>
        <p className={styles["benefits__info"]}>Від турки до кавомолки — ми зібрали повний набір для ідеальної чашки.</p>
    </li>
    <li className={styles["benefits__item"]}>
        <MdOutlineCalendarToday className={styles["benefits__icon"]} />
        <h3 className={styles["benefits__item-title"]}>Натхнення щодня</h3>
        <p className={styles["benefits__info"]}>Кава, яка підкреслить твій настрій та стане головною частиною ранкової звички.</p>
    </li>
</ul>
    </Container>
</section>);