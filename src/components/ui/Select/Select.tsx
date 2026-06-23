import type { ReactNode, SelectHTMLAttributes } from "react";
import styles from "./Select.module.css";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children?: ReactNode;
  options?: Array<{ value: string; label: string }>;
}

export default function Select({
  className = "",
  children,
  options,
  ...props
}: SelectProps) {
  return (
    <div className={styles.selectWrapper}>
      <select className={`${styles.select} ${className}`} {...props}>
        {options &&
          options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}

        {children}
      </select>
    </div>
  );
}
