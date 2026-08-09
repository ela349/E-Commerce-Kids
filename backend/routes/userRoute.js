import express from "express";
import {
  registerUser,
  loginUser,
  adminLogin,
} from "../controllers/userController.js";

const userRouter = express.Router();

// User Routes
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// Admin Route
userRouter.post("/admin", adminLogin);

export default userRouter;