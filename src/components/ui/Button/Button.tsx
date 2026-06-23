import { type ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "dark" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const Button = ({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) => {
  const getVariantClass = () => {
    switch (variant) {
      case "dark":
        return styles.dark;
      case "secondary":
        return styles.secondary;
      default:
        return styles.primary;
    }
  };

  return (
    <button
      className={`${styles.button} ${getVariantClass()} ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
