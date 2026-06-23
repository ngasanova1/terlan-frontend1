import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

import { CategoriesAPI } from "@/api/categories";
import { ProductsAPI } from "@/api/products";
import Section from "@/components/layout/Section/Section";
import CategoryCard from "@/components/shared/CategoryCard/CategoryCard";
import ContactBlock from "@/components/shared/ContactBlock/ContactBlock";
import ProductCard from "@/components/shared/ProductCard/ProductCard";
import PromoBanner from "@/components/shared/PromoBanner/PromoBanner";
import Button from "@/components/ui/Button/Button";
import Row from "@/components/ui/Row/Row";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import useSampleArray from "@/lib/useSampleArray";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);

  const categoriesSkeletons = useSampleArray(4);
  const productsSkeletons = useSampleArray(4);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesData = await CategoriesAPI.getAll();
        const productsData = await ProductsAPI.getAll();
        setCategories(categoriesData.slice(0, 4));
        setProducts(
          productsData
            .filter(({ discont_price }) => !!discont_price)
            .slice(0, 4),
        );
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setCategoriesLoading(false);
        setProductsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className={styles.homePage}>
      <div className={styles.heroBanner}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Amazing Discounts
              <br />
              on Garden Products!
            </h1>
            <Link to="/products">
              <Button className={styles.heroButton}>Check out</Button>
            </Link>
          </div>
        </div>
      </div>

      <Section title="Categories" link="/categories" linkTitle="All categories">
        <Row gap={32}>
          {categoriesLoading
            ? categoriesSkeletons.map((i) => <Skeleton height={392} key={i} />)
            : categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
        </Row>
      </Section>

      <PromoBanner />

      <Section title="Sale" link="/products" linkTitle="All products">
        <Row gap={32}>
          {productsLoading
            ? productsSkeletons.map((i) => <Skeleton height={392} key={i} />)
            : products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </Row>
      </Section>

      <ContactBlock />
    </div>
  );
}
