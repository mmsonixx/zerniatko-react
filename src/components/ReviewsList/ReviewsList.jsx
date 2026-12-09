
import styles from "./ReviewsList.module.scss";

export const ReviewsList = () => (
  <ul className={styles.reviews__list}>
    <li className={styles.reviews__item}>
      <p className={styles.reviews__text}>
        Дуже сподобалася ця кава! Смак насичений, з легкою гірчинкою й
        ароматом шоколаду. Ідеально підходить для ранкового еспресо.
      </p>
      <h3 className={styles.reviews__name}>Олена Коваль</h3>
      <a href="" className={styles.reviews__oreder}>
        Еспресо Класік
      </a>
    </li>

    <li className={styles.reviews__item}>
      <p className={styles.reviews__text}>
        Френч-прес якісний і зручний у використанні. Скло міцне, фільтр добре
        працює, кава виходить ароматною й чистою. Точно вартий своєї ціни.
      </p>
      <h3 className={styles.reviews__name}>Ігор Петров</h3>
      <a href="" className={styles.reviews__oreder}>
        Френч-прес Classic 600 мл
      </a>
    </li>

    <li className={styles.reviews__item}>
      <p className={styles.reviews__text}>
        Купив для роботи — тримає тепло кілька годин, дизайн мінімалістичний і
        стильний. Дуже зручно брати з собою каву в дорогу.
      </p>
      <h3 className={styles.reviews__name}>Ігор Шевченко</h3>
      <a href="" className={styles.reviews__oreder}>
        Термочашка Зернятко 350 мл
      </a>
    </li>

    <li className={styles.reviews__item}>
      <p className={styles.reviews__text}>
        Дуже задоволена покупкою! Кавоварка компактна, зручна й стильна. Кава
        виходить насичена, з кремовою пінкою — майже як у кав’ярні.
      </p>
      <h3 className={styles.reviews__name}>Анна Коваленко</h3>
      <a href="" className={styles.reviews__oreder}>
        Автоматична кавомашина DeLonghi Magnifica S
      </a>
    </li>

    <li className={styles.reviews__item}>
      <p className={styles.reviews__text}>
        Користуюсь щодня вже місяць. Дуже просто готувати, а смак дійсно
        відрізняється від кави у френч-пресі. Єдине — шкода, що не підходить
        для індукційних плит.
      </p>
      <h3 className={styles.reviews__name}>Олег Сидоренко</h3>
      <a href="" className={styles.reviews__oreder}>
        Мока-пот Bialetti (3 порції)
      </a>
    </li>

    <li className={styles.reviews__item}>
      <p className={styles.reviews__text}>
        Справжня італійська класика! Брала як подарунок чоловіку, тепер
        готуємо каву разом щоранку. Легко мити й займає мало місця.
      </p>
      <h3 className={styles.reviews__name}>Марія Петренко</h3>
      <a href="" className={styles.reviews__oreder}>
        Кавоварка Bialetti Moka Express
      </a>
    </li>
  </ul>
);
