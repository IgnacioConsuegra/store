import express from "express";
import {
  createCheckoutSession,
  stripeWebhook,
} from "../controllers/payment.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create-checkout-session", protectRoute, createCheckoutSession);
router.post("/webhook", stripeWebhook);
export default router;
