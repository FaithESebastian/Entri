import { Router } from "express";
import {
  createOrder,
  getMyOrders,
  updateOrderStatus,
} from "../controllers/ordersController.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

router.post("/", authenticate, createOrder);
router.get("/my", authenticate, getMyOrders);
router.put("/:id/status", authenticate, requireAdmin, updateOrderStatus);

export default router;
