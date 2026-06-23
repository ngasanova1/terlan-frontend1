import type { InputHTMLAttributes } from "react";
import styles from "./Input.module.css";

type InputVariant = "white" | "transparent";
type InputSize = "sm" | "lg";

interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  variant?: InputVariant;
  size?: InputSize;
}

export default function Input({
  variant = "white",
  size = "lg",
  className = "",
  ...props
}: InputProps) {
  const getVariantClass = () => {
    switch (variant) {
      case "transparent":
        return styles.transparent;
      default:
        return styles.white;
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case "sm":
        return styles.sm;
      default:
        return styles.lg;
    }
  };

  return (
    <input
      className={`${styles.input} ${getVariantClass()} ${getSizeClass()} ${className}`}
      {...props}
    />
  );
}
