import express from "express";

import healthRoutes from "./health.route.js";
import productRoutes from "./product.route.js";

const router = express.Router();

router.use("/health", healthRoutes);
router.use("/products", productRoutes);
router.use("/api/health", healthRoutes);
router.use("/api/products", productRoutes);

export default router;
