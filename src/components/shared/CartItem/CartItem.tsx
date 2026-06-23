import { useCart } from "@/context/CartContext";
import { type CartItem } from "@/types/cart";
import { X } from "lucide-react";
import styles from "./CartItem.module.css";
import QuantitySelector from "../QuantitySelector/QuantitySelectort";
import { BASE_URL } from "@/const/consts";

interface CartItemProps {
  item: CartItem;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrease = () => updateQuantity(item.id, 1);
  const handleDecrease = () => updateQuantity(item.id, -1);

  return (
    <div className={styles.item}>
      <div className={styles.imageWrapper}>
        <img
          src={BASE_URL + item.image}
          alt={item.title}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <span className={styles.title}>{item.title}</span>

        <div className={styles.controls}>
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />

          <div className={styles.price}>
            ${item.price * item.quantity}
            {item.discont_price && (
              <span className={styles.oldPrice}>
                ${item.discont_price * item.quantity}
              </span>
            )}
          </div>
        </div>
      </div>
      <button
        className={styles.deleteButton}
        onClick={() => removeFromCart(item.id)}
        aria-label="Remove item"
      >
        <X size={20} />
      </button>
    </div>
  );
}
