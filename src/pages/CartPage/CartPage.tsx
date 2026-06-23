import { Link, useNavigate } from "react-router-dom";
import styles from "./CartPage.module.css";

import { useCart } from "@/context/CartContext";
import CartItem from "@/components/shared/CartItem/CartItem";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";
import ContactBlock from "@/components/shared/ContactBlock/ContactBlock";
import Section from "@/components/layout/Section/Section";
import { useState, type SubmitEvent } from "react";
import SuccessPopup from "@/components/shared/SuccessPopup/SuccessPopup";
import { OrderAPI } from "@/api/order";

export default function CartPage() {
  const { cartItems, getTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const totalPrice = getTotal();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleOrder = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    OrderAPI.order(new FormData(e.target)).then(() => {
      setIsSuccessOpen(true);
      clearCart();
    });
  };

  const handleClosePopup = () => {
    setIsSuccessOpen(false);
    navigate("/");
  };

  if (cartItems.length === 0) {
    return (
      <div className={`container ${styles.page}`}>
        <Section
          title="Shopping cart"
          link="/products"
          linkTitle="Back to the store"
        >
          <div className={styles.emptyCart}>
            <p style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>
              Looks like you have no items in your basket currently.
            </p>
            <Link
              to="/products"
              style={{ color: "var(--color-primary)", fontWeight: "600" }}
            >
              <Button>Continue shopping</Button>
            </Link>
          </div>
        </Section>

        <ContactBlock />
        {isSuccessOpen && <SuccessPopup onClose={handleClosePopup} />}
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <Section
        title="Shopping cart"
        link="/products"
        linkTitle="Back to the store"
      >
        <div className={styles.grid}>
          <div className={styles.productList}>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className={styles.orderSummary}>
            <h2 className={styles.summaryTitle}>Order details</h2>
            <div className={styles.summaryCount}>
              {totalItems} item{totalItems > 1 ? "s" : ""}
            </div>

            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Total</span>
              <span className={styles.totalPrice}>
                ${totalPrice.toFixed(2).replace(".", ",")}
              </span>
            </div>

            <form className={styles.form} onSubmit={handleOrder}>
              <Input variant="white" placeholder="Name" required />
              <Input variant="white" placeholder="Phone number" required />
              <Input
                variant="white"
                type="email"
                placeholder="Email"
                required
              />

              <Button
                type="submit"
                variant="primary"
                className={styles.orderButton}
              >
                Order
              </Button>
            </form>
          </div>
        </div>
      </Section>
      <ContactBlock />
      {isSuccessOpen && <SuccessPopup onClose={handleClosePopup} />}
    </div>
  );
}
