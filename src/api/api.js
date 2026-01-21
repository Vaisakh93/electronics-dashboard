import axios from "axios";

const api = axios.create({
  baseURL: "https://worksheet-product.mashupstack.com",
});

export default api;
