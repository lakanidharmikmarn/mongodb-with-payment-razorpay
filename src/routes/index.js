import express from "express";
const router = express.Router();

import userRoutes from "./user.routes.js";
import paymentRoutes from "./payment.routes.js";

// User Routes
router.use("/users", userRoutes);
router.use("/payment", paymentRoutes);


export default router;
