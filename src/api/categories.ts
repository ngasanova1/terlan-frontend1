import type { Category } from "@/types/category";
import { apiClient } from "./client";
import type { Product } from "@/types/product";

export const CategoriesAPI = {
  getAll: (): Promise<Category[]> =>
    apiClient.get("/categories/all").then(({ data }) => data),
  get: (
    id: string,
  ): Promise<{
    category: Category;
    data: Product[];
  }> => apiClient.get(`/categories/${id}`).then(({ data }) => data),
};
