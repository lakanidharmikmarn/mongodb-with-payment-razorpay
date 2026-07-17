import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Types.ObjectId,
            required: true,
        },

        order_id: {
            type: String,
            required: true,
        },
        
        payment_id: {
            type: String,
        },


        amount: {
            type: Number,
            required: true,
        },

        currency: {
            type: String,
            required: true,
            trim: true,
        },

        receipt: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        status: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Order", orderSchema);