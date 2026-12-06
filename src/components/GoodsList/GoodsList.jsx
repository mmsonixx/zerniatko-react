import goodsData from "../../data/coffee.json";
import { GoodInfo } from "./GoodInfo/GoodInfo";
import styles from "./GoodsList.module.scss";

export const GoodsList = () => (
  <ul className={styles["goods__list"]}>
    {goodsData.map((good) => (
      <GoodInfo key={good._id.$oid} good={good} />
    ))}
  </ul>
);
