interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

import styles from "./QuantitySelector.module.css";

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) {
  return (
    <div className={styles.selector}>
      <button
        className={styles.button}
        onClick={onDecrease}
        disabled={quantity <= 1}
      >
        −
      </button>
      <span className={styles.value}>{quantity}</span>
      <button className={styles.button} onClick={onIncrease}>
        +
      </button>
    </div>
  );
}
