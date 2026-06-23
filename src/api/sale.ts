import { apiClient } from "./client";

export const SaleAPI = {
  sale: (data: FormData) =>
    apiClient.post("/sale/send", {
      data,
    }),
};
