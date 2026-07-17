import Order from "../models/order.model.js";
import Payment from "../models/payment.model.js";
import Razorpay from "razorpay";
// import validateWebhookSignature from "razorpay";
import { validateWebhookSignature } from "razorpay/dist/utils/razorpay-utils.js";

// Lazy-initialize so env vars are loaded before this runs
let _razorpay;
const getRazorpay = () => {
    if (!_razorpay) {
        _razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_API_KEY,
            key_secret: process.env.RAZORPAY_API_SECRET_KEY,
        });
    }
    return _razorpay;
};

export const createOrder = async (payload) => {
    try {
        const { amount, currency, receipt, user_id } = payload;

        const options = {
            amount: amount * 100, // Convert amount to paise
            currency,
            receipt,
        };

        const order = await getRazorpay().orders.create(options);

        console.log("orderorderorderorder", order);
        

        const createdOrder = await Order.create({
            order_id: order.id,
            amount: order.amount / 100,
            currency: order.currency,
            receipt: order.receipt,
            status: 'created',
            user_id
        })

        return createdOrder;
    } catch (error) {
        console.log(" Order creating error " + error.message);
        throw Error("Error in creating order");
    }
};



export const verifyPayment = async (payload) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = payload;

        console.log("payloadpayloadpayload", payload);
        
        console.log("process.env.RAZORPAY_API_SECRET_KEY", process.env.RAZORPAY_API_SECRET_KEY);

        const secret = process.env.RAZORPAY_API_SECRET_KEY;
        const body = razorpay_order_id + '|' + razorpay_payment_id;
        console.log("secret", secret);
        console.log("body", body);

        const isValidSignature = validateWebhookSignature(body, razorpay_signature, secret);

        // console.log("@@@ payload 1 => ", payload);
        console.log("@@@ isValidSignature 2 => ", isValidSignature);
        

        if (!isValidSignature) {
            throw Error("Invalid payment signature");
        }

        const orderDetails = await Order.findOne({
            order_id: razorpay_order_id,
        })

        console.log("@@@ orderDetails 3 => ", orderDetails);
        

        if (orderDetails.status === "paid") {
            throw Error("Order already paid");
        }

        orderDetails.status = "paid";
        orderDetails.payment_id = razorpay_payment_id;

        await orderDetails.save();

        const createdPayment = await Payment.create({
            order_id: razorpay_order_id,
            payment_id: razorpay_payment_id,
            signature: razorpay_signature,
            // user_id: orderDetails?.user_id,
            // order_id : orderDetails?.order_id
        });

        console.log("###### -> ", createdPayment);

        return orderDetails;

    } catch (error) {
        console.log(" Payment verifying error " + error.message);
        throw Error("Error in verifying payment");
    }
}
