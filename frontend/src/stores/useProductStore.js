import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

export const useProductStore = create(set => ({
  products: [],
  product: null,
  categories: [],
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("/products/");
      set({ products: res.data.products, loading: false });
    } catch (error) {
      set({ error: "Failed to fetch products", loading: false });
      console.log("Error fetching featured products:", error);
    }
  },
  fetchProductById: async productId => {
    set({ loading: true });
    try {
      const res = await axios.get(`/products/getProductById/${productId}`);
      console.log("Product : ", res.data);
      set({ product: res.data, loading: false });
    } catch (error) {
      set({ error: "Failed to fetch product", loading: false });
      toast.error(error.response?.data?.message || "Product not found");
    }
  },
  getCategories: async () => {
    try {
      const res = await axios.get("/categories/");
      set({ categories: res.data });
    } catch (error) {
      console.log("Error loading categories: ", error);
    }
  },
}));
