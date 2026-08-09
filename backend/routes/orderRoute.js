import express from "express";
import {
  placeOrder,
  placeOrderStripe,
  verifyStripe,
  allOrders,
  userOrders,
  updateStatus,
} from "../controllers/orderController.js";

import authUser from "../middleware/authUser.js";
import authAdmin from "../middleware/authAdmin.js";

const orderRouter = express.Router();

// Admin Routes
orderRouter.post("/list", authAdmin, allOrders);
orderRouter.post("/status", authAdmin, updateStatus);

// User Routes
orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/stripe", authUser, placeOrderStripe);
orderRouter.post("/verifyStripe", authUser, verifyStripe);
orderRouter.post("/userorders", authUser, userOrders);

export default orderRouter;