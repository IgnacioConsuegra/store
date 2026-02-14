import express from "express";
import {
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protectRoute, adminRoute, getAllOrders);
router.get("/my-orders", protectRoute, getUserOrders);
router.put("/:id", protectRoute, adminRoute, updateOrderStatus);

export default router;
