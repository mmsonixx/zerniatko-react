import { Container } from "../../../components/Container/Container";
import { GoodsSlider } from "./GoodsSlider/GoodsSlider";
import styles from "./PopularGoods.module.scss";
export const PopularGoods = () => (<section className={styles["popularGoods"]}>
<Container>
    <div className={styles["popularGoods__container"]}>
    <h2 className={styles["popularGoods__title"]}>Популярні товари</h2>
    <button className={styles["popularGoods__button"]}>Всі товари</button>
    </div>
<GoodsSlider/>
</Container>
</section>);