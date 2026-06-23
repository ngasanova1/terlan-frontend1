import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import styles from "./ProductCard.module.css";
import type { Product } from "@/types/product";
import Button from "@/components/ui/Button/Button";
import { BASE_URL } from "@/const/consts";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, cartItems } = useCart();

  const isInCart = cartItems.some((item) => item.id === product.id);
  const [isAdded, setIsAdded] = useState(isInCart);

  const buttonText = isAdded ? "Added" : "Add to cart";
  const buttonVariant = isAdded ? "secondary" : "primary";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdded) {
      addToCart(product);
      setIsAdded(true);
    }
  };

  return (
    <div className={styles.card}>
      {product.discont_price && product.discont_price > 0 && (
        <div className={styles.badge}>-{product.discont_price}%</div>
      )}

      <Link to={`/product/${product.id}`} className={styles.linkWrapper}>
        <div className={styles.imageContainer}>
          <img
            src={BASE_URL + product.image}
            alt={product.title}
            className={styles.image}
          />

          <div className={styles.addToCartWrapper} onClick={handleAddToCart}>
            <Button variant={buttonVariant} style={{ width: "100%" }}>
              {buttonText}
            </Button>
          </div>
        </div>

        <div className={styles.info}>
          <div className={styles.name}>{product.title}</div>
          <div className={styles.prices}>
            <span className={styles.currentPrice}>
              ${product.discont_price ?? product.price}
            </span>
            {product.discont_price && (
              <span className={styles.oldPrice}>${product.price}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
