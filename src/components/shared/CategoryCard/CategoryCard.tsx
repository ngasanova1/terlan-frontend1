import type { Category } from "@/types/category";
import styles from "./CategoryCard.module.css";
import { BASE_URL } from "@/const/consts";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={BASE_URL + category.image}
          alt={category.title}
          className={styles.image}
        />
      </div>
      <span className={styles.name}>{category.title}</span>
    </Link>
  );
}
