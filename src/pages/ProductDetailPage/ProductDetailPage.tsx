import { ProductsAPI } from "@/api/products";
import Section from "@/components/layout/Section/Section";
import type { Product } from "@/types/product";
import { useEffect, useState } from "react";
import styles from "./ProductDetailPage.module.css";

import ContactBlock from "@/components/shared/ContactBlock/ContactBlock";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button/Button";
import QuantitySelector from "@/components/shared/QuantitySelector/QuantitySelectort";
import { BASE_URL } from "@/const/consts";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState<Product | null>();
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!id) return;

        const [data] = await ProductsAPI.getById(id);

        if (!data) {
          navigate("/404");
          return;
        }

        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const isInCart = product
    ? cartItems.some((item) => item.id === product.id)
    : false;

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
    }
  };

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));

  if (!product) return null;

  return (
    <div className={styles.productsPage}>
      <Section title={product?.title}>
        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <img
              src={BASE_URL + product.image}
              alt={product.title}
              className={styles.image}
            />
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.prices}>
              <span className={styles.currentPrice}>${product.price}</span>

              {product.discont_price && (
                <>
                  <span className={styles.oldPrice}>
                    ${product.discont_price}
                  </span>
                  <span className={styles.discountBadge}>
                    {Math.round(
                      (1 - product.price / product.discont_price) * 100,
                    )}
                    %
                  </span>
                </>
              )}
            </div>

            <div className={styles.actions}>
              <QuantitySelector
                quantity={quantity}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
              />

              <Button
                variant={isInCart ? "secondary" : "primary"}
                onClick={handleAddToCart}
                style={{ width: "200px", height: "48px" }}
              >
                {isInCart ? "Added to cart" : "Add to cart"}
              </Button>
            </div>

            {product.description && (
              <div>
                <h3 className={styles.descriptionTitle}>Description</h3>
                <p className={styles.descriptionText}>{product.description}</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      <ContactBlock />
    </div>
  );
}
