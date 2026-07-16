import express from "express";

import * as paymentController from "../controllers/payment.controller.js";
const router = express.Router();

router.post("/createOrder", paymentController.createOrder);
router.post("/verifyPayment", paymentController.verifyPayment);


export default router;