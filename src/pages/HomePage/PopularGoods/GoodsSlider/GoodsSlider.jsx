import products from "../../../../data/coffee.json";
import styles from "./GoodsSlider.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const GoodsSlider = () => (
<Swiper
  wrapperTag="ul"
  className={styles["goods__list"]}
  modules={[Navigation, Pagination]}
  navigation
  pagination={{ clickable: true }}
  spaceBetween={20}
  slidesPerView={1}
  slidesPerGroup={1}
  breakpoints={{
    576: {
      slidesPerView: 1,
      slidesPerGroup: 1,
    },
    768: {
      slidesPerView: 2,
      slidesPerGroup: 2,
    },
    1024: {
      slidesPerView: 4,
      slidesPerGroup: 1,
    },
  }}
>
    {products.slice(0, 10).map((product) => (
      <SwiperSlide tag="li" key={product._id} className={styles["goods__item"]}>
        <img
          src={product.image}
          alt={product.title}
          className={styles["goods__img"]}
        />
        <p>{product.rate}</p>
        <h3 className={styles["goods__title"]}>{product.name}</h3>
        <p className={styles["goods__info"]}>{product.info}</p>
        <p className={styles["goods__price"]}>
          {product.price.value} {product.price.currency}
        </p>
        <button className={styles["goods__button"]}>Детальніше</button>
      </SwiperSlide>
    ))}
  </Swiper>
);
