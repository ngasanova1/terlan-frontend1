import type { Category } from "@/types/category";
import { useEffect, useState } from "react";
import styles from "./CategoriesPage.module.css";
import { CategoriesAPI } from "@/api/categories";
import Section from "@/components/layout/Section/Section";
import Row from "@/components/ui/Row/Row";
import useSampleArray from "@/lib/useSampleArray";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import CategoryCard from "@/components/shared/CategoryCard/CategoryCard";
import ContactBlock from "@/components/shared/ContactBlock/ContactBlock";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const categoriesSkeletons = useSampleArray(4);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesData = await CategoriesAPI.getAll();
        setCategories(categoriesData);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className={styles.categoriesPage}>
      <Section title="Categories" link="/categories" linkTitle="All categories">
        <Row gap={32}>
          {categoriesLoading
            ? categoriesSkeletons.map((i) => <Skeleton height={392} key={i} />)
            : categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
        </Row>
      </Section>

      <ContactBlock />
    </div>
  );
}
