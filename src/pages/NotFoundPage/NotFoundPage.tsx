import cactus from "@/assets/images/cactus.png";
import ContactBlock from "@/components/shared/ContactBlock/ContactBlock";
import Button from "@/components/ui/Button/Button";
import styles from "./NotFoundPage.module.css";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className={styles.page}>
      <div className={`${styles.error} container`}>
        <div className={styles.numberContainer}>
          <span className={styles.number}>4</span>

          <div className={styles.imageWrapper}>
            <img src={cactus} alt="Cactus" className={styles.image} />
          </div>

          <span className={styles.number}>4</span>
        </div>

        <h1 className={styles.title}>Page Not Found</h1>

        <p className={styles.subtitle}>
          We're sorry, the page you requested could not be found.
          <br />
          Please go back to the homepage.
        </p>

        <Link to="/">
          <Button variant="primary">Go Home</Button>
        </Link>
      </div>
      <ContactBlock />
    </div>
  );
}
