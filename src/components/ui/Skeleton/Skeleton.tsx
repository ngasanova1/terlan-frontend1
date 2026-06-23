import { type CSSProperties, type PropsWithChildren } from "react";
import styles from "./Skeleton.module.css";

type SkeletonVariant = "text" | "circle" | "rect";

interface SkeletonProps extends PropsWithChildren {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: CSSProperties;
}

const Skeleton = ({
  variant = "rect",
  width,
  height,
  className = "",
  style,
  ...props
}: SkeletonProps) => {
  const inlineStyles: CSSProperties = {
    ...(width && { width: typeof width === "number" ? `${width}px` : width }),
    ...(height && {
      height: typeof height === "number" ? `${height}px` : height,
    }),
    ...style,
  };

  const getVariantClass = () => {
    switch (variant) {
      case "text":
        return styles.text;
      case "circle":
        return styles.circle;
      default:
        return styles.rect;
    }
  };

  return (
    <div
      className={`${styles.skeleton} ${getVariantClass()} ${className}`}
      style={inlineStyles}
      {...props}
    />
  );
};

export default Skeleton;
