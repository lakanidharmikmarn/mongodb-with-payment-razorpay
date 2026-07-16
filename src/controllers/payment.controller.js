import * as paymentService from "../services/payment.service.js";

export const createOrder = async (req, res) => {

    const order = await paymentService.createOrder(req.body);

    res.status(201).json({
        success: true,
        data: order,
    });

};

export const verifyPayment = async (req, res) => {
    const payment = await paymentService.verifyPayment(req.body);

    res.status(200).json({
        success: true,
        data: payment,
    });
};

