import styles from "./UserInfoForm.module.scss";

export const UserInfoForm = () => (
  <form className={styles.userInfoForm}>
    <label className={styles.userInfoForm__label} htmlFor="profileName">
      Імʼя*
    </label>

    <input
      className={styles.userInfoForm__input}
      id="profileName"
      type="text"
      placeholder="Ваше імʼя"
      required
    />

    <label className={styles.userInfoForm__label} htmlFor="profileSurname">
      Прізвище
    </label>

    <input
      className={styles.userInfoForm__input}
      id="profileSurname"
      type="text"
      placeholder="Ваше прізвище"
    />

    <label className={styles.userInfoForm__label} htmlFor="profilePhone">
      Номер телефону*
    </label>

    <input
      className={styles.userInfoForm__input}
      id="profilePhone"
      type="tel"
      placeholder="+38 (0__) ___-__-__"
      required
    />

    <label className={styles.userInfoForm__label} htmlFor="profileCity">
      Місто доставки*
    </label>

    <input
      className={styles.userInfoForm__input}
      id="profileCity"
      type="text"
      placeholder="Ваше місто"
      required
    />

    <button className={styles.userInfoForm__button} type="submit">
      Зберегти зміни
    </button>
  </form>
);