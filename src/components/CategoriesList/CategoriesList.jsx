import { categories } from "../../data/categoriesData";

export const CategoriesList = () => (
  <ul className="categories__list">
    {categories.map((category) => (
      <li className="categories__item" key={category.id}>
        <img
          src={category.image}
          alt={category.title}
          className="categories__img"
        />

        <h3 className="categories__title">{category.title}</h3>

        <p className="categories__info">{category.description}</p>
      </li>
    ))}
  </ul>
);