import type { PropsWithChildren } from "react";
import styles from "./Section.module.css";
import { Link } from "react-router-dom";

interface SectionProps extends PropsWithChildren {
  title?: string;
  link?: string;
  className?: string;
  linkTitle?: string;
}

export default function Section({
  title,
  link,
  linkTitle,
  className,
  children,
}: SectionProps) {
  return (
    <section className={`container ${styles.section} ${className || ""}`}>
      <div className={styles.header}>
        {title && <h2 className={styles.title}>{title}</h2>}
        {link && (
          <Link className={styles.headerLink} to={link}>
            <div className={styles.headerLinkDevider} />

            <div className={styles.headerLinkButton}>{linkTitle}</div>
          </Link>
        )}
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
