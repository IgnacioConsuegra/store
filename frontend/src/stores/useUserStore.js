import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

export const useUserStore = create((set, get) => ({
  user: null,
  loading: false,
  checkingAuth: true,
  orders: [],

  signup: async ({ name, email, password, confirmPassword }) => {
    set({ loading: true });

    if (password !== confirmPassword) {
      set({ loading: false });
      return toast.error("Passwords do not match");
    }

    try {
      const res = await axios.post("/auth/signup", { name, email, password });
      set({ user: res.data, loading: false });
      toast.success("Account created successfully");
      return res;
    } catch (error) {
      set({ loading: false });
      toast.error(error.response.data.message || "An error occurred");
      return error;
    }
  },

  login: async (email, password) => {
    set({ loading: true });

    try {
      const res = await axios.post("/auth/login", { email, password });
      set({ user: res.data, loading: false });
      toast.success("Welcome back");
      return res;
    } catch (error) {
      set({ loading: false });
      toast.error(error.response.data.message || "An error occurred");
    }
  },

  logout: async () => {
    try {
      const res = await axios.post("/auth/logout");
      set({ user: null });
      toast.success("Logged out successfully");
      return res;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An error occurred during logout",
      );
    }
  },

  checkAuth: async () => {
    set({ checkingAuth: true });
    try {
      const response = await axios.get("/auth/check");
      set({ user: response.data, checkingAuth: false });
    } catch (error) {
      set({ checkingAuth: false, user: null });
      console.log("User is not authenticated");
    }
  },
  updateProfile: async data => {
    set({ loading: true });
    try {
      const res = await axios.put("/auth/profile", data);
      set({ user: res.data, loading: false });
      toast.success("Profile updated successfully");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Error updating profile");
    }
  },
  getMyOrders: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("/orders/my-orders");
      set({ orders: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Error fetching orders");
    }
  },
}));
