import type { Product } from "@/types/product";
import { apiClient } from "./client";

export const ProductsAPI = {
  getAll: (): Promise<Product[]> =>
    apiClient.get("/products/all").then(({ data }) => data),

  getById: (id: string): Promise<Product[]> =>
    apiClient.get(`/products/${id}`).then(({ data }) => data),
};
