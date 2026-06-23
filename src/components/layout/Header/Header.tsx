import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/vectors/logo.svg";
import bag from "@/assets/icons/bag.svg";
import styles from "./Header.module.css";
import { ReactSVG } from "react-svg";

export default function Header() {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <ReactSVG src={logo} />
        </Link>

        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Main Page
          </Link>
          <Link to="/categories" className={styles.navLink}>
            Categories
          </Link>
          <Link to="/products" className={styles.navLink}>
            All products
          </Link>
          <Link to="/products?discount=true" className={styles.navLink}>
            All sales
          </Link>
        </nav>

        <Link to="/cart" className={styles.cartButton}>
          <ReactSVG src={bag} />
          {totalItems > 0 && (
            <span className={styles.cartBadge}>{totalItems}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
