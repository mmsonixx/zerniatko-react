import { Container } from "../../components/Container/Container";
import { MessageNoOrders } from "./MessageNoOrders/MessageNoOrders";
import { UserInfoForm } from "./UserInfoForm/UserInfoForm";
import styles from "./ProfilePage.module.scss";

export const ProfilePage = () => {
  const orders = [];

  return (
    <section className={styles.profilePage}>
      <Container>
        <h1 className={styles.profilePage__title}>Кабінет</h1>

        <div className={styles.profilePage__content}>
          <section className={styles.profilePage__orders}>
            <h2 className={styles.profilePage__heading}>Мої замовлення</h2>

            {orders.length === 0 ? (
              <MessageNoOrders />
            ) : (
              <ul className={styles.profilePage__ordersList}>
                {orders.map((order) => (
                  <li
                    className={styles.profilePage__ordersItem}
                    key={order.id}
                  >
                    <span>{order.date}</span>
                    <span>{order.number}</span>
                    <span>{order.amount}</span>
                    <span>{order.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={styles.profilePage__information}>
            <h2 className={styles.profilePage__heading}>
              Особиста інформація
            </h2>

            <UserInfoForm />
          </section>

          <button className={styles.profilePage__logout} type="button">
            Вийти з кабінету
          </button>
        </div>
      </Container>
    </section>
  );
};