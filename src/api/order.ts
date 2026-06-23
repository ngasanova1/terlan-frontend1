import { apiClient } from "./client";

export const OrderAPI = {
  order: (data: FormData) =>
    apiClient.post("/order/send", {
      data,
    }),
};
