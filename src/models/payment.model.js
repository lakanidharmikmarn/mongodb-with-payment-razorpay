import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        order_id: {
            type: String,
            required: true,
        },

        payment_id: {
            type: String,
            required: true,
        },

        signature: {
            type: String,
            required: true,
        },

        status: {
            type: String,
            required: true,
            trim: true,
        },

        user_id: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Payment", paymentSchema);