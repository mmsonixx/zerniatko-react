import { Container } from "../../components/Container/Container";
import { GoodsOrderList } from "../../components/GoodsOrderList/GoodsOrderList";
import { CreateOrderForm } from "./CreateOrderForm/CreateOrderForm";
import styles from "./CreateOrder.module.scss";

export const CreateOrder = () => (
  <section className={styles.createOrder}>
    <Container>
      <h1 className={styles.createOrder__title}>
        Оформити замовлення
      </h1>

      <div className={styles.createOrder__content}>
        <div className={styles.createOrder__goods}>
          <GoodsOrderList />
        </div>

        <div className={styles.createOrder__form}>
          <CreateOrderForm />
        </div>
      </div>
    </Container>
  </section>
);