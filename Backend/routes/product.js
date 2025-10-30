import express from "express";
import productController from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/products", authMiddleware, productController.show_products);
export default router;