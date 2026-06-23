import { BASE_URL } from "@/const/consts";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});
