import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./Checkbox.module.css";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
}

export default function Checkbox({
  label,
  className = "",
  ...props
}: CheckboxProps) {
  const uniqueId = `checkbox-${Math.random().toString(36)}`;

  return (
    <label htmlFor={uniqueId} className={`${styles.wrapper} ${className}`}>
      <input
        type="checkbox"
        id={uniqueId}
        className={styles.input}
        {...props}
      />
      <span className={styles.box} />

      {label && <span>{label}</span>}
    </label>
  );
}
