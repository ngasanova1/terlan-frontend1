import type { CSSProperties, PropsWithChildren } from "react";
import styles from "./Row.module.css";

type ColsCount = 2 | 3 | 4 | 5;

interface RowProps extends PropsWithChildren {
  cols?: ColsCount;
  gap?: string | number;
  className?: string;
  style?: CSSProperties;
}

export default function Row({
  children,
  cols = 4,
  gap,
  className = "",
  style,
  ...props
}: RowProps) {
  const getColsClass = () => {
    switch (cols) {
      case 2:
        return styles["cols-2"];
      case 3:
        return styles["cols-3"];
      case 4:
        return styles["cols-4"];
      case 5:
        return styles["cols-5"];
      default:
        return styles["cols-4"];
    }
  };

  const inlineStyles: CSSProperties = {
    ...style,
    ...(gap && { gap: typeof gap === "number" ? `${gap}px` : gap }),
  };

  return (
    <div
      className={`${styles.row} ${getColsClass()} ${className}`}
      style={inlineStyles}
      {...props}
    >
      {children}
    </div>
  );
}
