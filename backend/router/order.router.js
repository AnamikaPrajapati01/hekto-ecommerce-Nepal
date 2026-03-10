import express from "express";
import { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus } from "../controller/order.controller.js";
import { authenticate, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticate, createOrder);
router.get("/my-orders", authenticate, getMyOrders);
router.get("/", authenticate, isAdmin, getAllOrders);
router.get("/:id", authenticate, getOrderById);
router.patch("/:id/status", authenticate, isAdmin, updateOrderStatus);

export default router;
