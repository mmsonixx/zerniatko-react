import { categories } from "../../../../data/categoriesData";
import styles from "./CategoriesSlider.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const CategoriesSlider = () => (
  <Swiper
    wrapperTag="ul"
    className={styles["categories__list"]}
    modules={[Navigation, Pagination]}
    navigation
    pagination={{ clickable: true }}
    spaceBetween={20}
    slidesPerView={1}
    breakpoints={{
      576: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    }}
  >
    {categories.map((category) => (
      <SwiperSlide
        tag="li"
        key={category.id}
        className={styles["categories__item"]}
      >
        <img
          src={category.image}
          alt={category.title}
          className={styles["categories__img"]}
        />

        <h3 className={styles["categories__title"]}>{category.title}</h3>

        <p className={styles["categories__info"]}>{category.description}</p>
      </SwiperSlide>
    ))}
  </Swiper>
);
