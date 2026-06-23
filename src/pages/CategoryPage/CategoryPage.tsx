import { CategoriesAPI } from "@/api/categories";
import Section from "@/components/layout/Section/Section";
import type { Product } from "@/types/product";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { useParams } from "react-router-dom";
import styles from "./CategoryPage.module.css";
import type { Category } from "@/types/category";
import useSampleArray from "@/lib/useSampleArray";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCard from "@/components/shared/ProductCard/ProductCard";
import Row from "@/components/ui/Row/Row";
import ContactBlock from "@/components/shared/ContactBlock/ContactBlock";
import Input from "@/components/ui/Input/Input";
import Select from "@/components/ui/Select/Select";
import Checkbox from "@/components/ui/Checkbox/Checkbox";

export default function CategoryPage() {
  const { id } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [sort, setSort] = useState("default");
  const [discounted, setDiscounted] = useState(false);

  const productsSkeletons = useSampleArray(4);

  const handleSetPriceFrom = (e: ChangeEvent<HTMLInputElement>) => {
    setPriceFrom(e.target.value);
  };

  const handleSetPriceTo = (e: ChangeEvent<HTMLInputElement>) => {
    setPriceTo(e.target.value);
  };

  const handleSetSort = (e: ChangeEvent<HTMLSelectElement>) => {
    setSort(e.target.value);
  };

  const handleSetDiscounted = (e: ChangeEvent<HTMLInputElement>) => {
    setDiscounted(e.target.checked);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!id) return;

        const { category, data } = await CategoriesAPI.get(id);

        setProducts(data);
        setCategory(category);

        setPriceFrom("");
        setPriceTo("");
        setSort("default");
        setDiscounted(false);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (discounted) {
      result = result.filter((p) => p.discont_price !== null);
    }

    const fromValue = parseFloat(priceFrom);
    const toValue = parseFloat(priceTo);

    if (!isNaN(fromValue)) {
      result = result.filter((p) => p.price >= fromValue);
    }
    if (!isNaN(toValue)) {
      result = result.filter((p) => p.price <= toValue);
    }

    switch (sort) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "default":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;
    }

    return result;
  }, [products, sort, priceFrom, priceTo, discounted]);

  return (
    <div className={styles.categoryPage}>
      <Section title={category?.title}>
        <Row gap={40} cols={3} className={styles.filter}>
          <div className={styles.filterItem}>
            <h2>Price</h2>
            <div style={{ display: "flex", gap: "10px" }}>
              <Input
                size="sm"
                type="number"
                placeholder="From"
                value={priceFrom}
                onChange={handleSetPriceFrom}
              />
              <Input
                size="sm"
                type="number"
                placeholder="To"
                value={priceTo}
                onChange={handleSetPriceTo}
              />
            </div>
          </div>
          <div className={styles.filterItem}>
            <h2>Discounted items</h2>
            <Checkbox checked={discounted} onChange={handleSetDiscounted} />
          </div>
          <div className={styles.filterItem}>
            <h2>Sorted</h2>
            <Select
              value={sort}
              options={[
                { value: "default", label: "by default" },
                { value: "price_asc", label: "Price: Low to High" },
                { value: "price_desc", label: "Price: High to Low" },
              ]}
              onChange={handleSetSort}
            />
          </div>
        </Row>

        <Row gap={32}>
          {loading ? (
            productsSkeletons.map((i) => <Skeleton height={392} key={i} />)
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div
              style={{
                padding: "2rem 0",
                width: "100%",
                textAlign: "center",
                color: "#6b7280",
              }}
            >
              No products found matching your criteria.
            </div>
          )}
        </Row>
      </Section>

      <ContactBlock />
    </div>
  );
}
