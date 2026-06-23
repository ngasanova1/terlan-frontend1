import React, { useState, type SubmitEvent } from "react";
import styles from "./PromoBanner.module.css";
import promoImg from "@/assets/images/discount.png";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";
import { SaleAPI } from "@/api/sale";

export default function PromoBanner() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    SaleAPI.sale(new FormData(e.target));
    setFormData({ name: "", phone: "", email: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <div className={styles.banner}>
        <div className={styles.header}>
          <h2 className={styles.title}>5% off on the first order</h2>
        </div>
        <div className={styles.content}>
          <img src={promoImg} className={styles.img} />
          <form className={styles.form} onSubmit={handleSubmit}>
            <Input
              variant="transparent"
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              variant="transparent"
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleChange}
            />
            <Input
              variant="transparent"
              type="email"
              name="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
            />
            <Button className={styles.btn} variant="secondary" type="submit">
              Get a discount
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
