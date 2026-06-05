import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getFeaturedProducts,
  getProductsByCategory,
  getRecommendedProducts,
  toggleFeaturedProduct,
  updateProduct,
  getProductById,
  addVariantToProduct,
  getProductVariants,
  deleteProductVariant,
  updateProductVariant,
} from "../controllers/product.controller.js";
import { adminRoute, protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/featured", getFeaturedProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/recommendations", getRecommendedProducts);

router.get("/getProperty", protectRoute, adminRoute, getProductVariants);
router.post("/addProperty", protectRoute, adminRoute, addVariantToProduct);
router.delete(
  "/deleteProperty",
  protectRoute,
  adminRoute,
  deleteProductVariant,
);
router.put("/updateProperty", protectRoute, adminRoute, updateProductVariant);

router.get("/", getAllProducts);
router.post("/", protectRoute, adminRoute, createProduct);
router.get("/getProductById/:id", getProductById);
router.put("/updateProductById/:id", protectRoute, adminRoute, updateProduct);
router.patch(
  "/toggleProductById/:id",
  protectRoute,
  adminRoute,
  toggleFeaturedProduct,
);
router.delete(
  "/deleteProductById/:id",
  protectRoute,
  adminRoute,
  deleteProduct,
);
export default router;
