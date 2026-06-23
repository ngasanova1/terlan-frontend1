export interface Product {
  id: number;
  title: string;
  price: number;
  discont_price: number | null;
  image: string;
  createdAt: string;
  updatedAt: string;
  description?: string;
  categoryId?: number;
}
