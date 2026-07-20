import dotenv from "dotenv";
dotenv.config(); // Must be called before any other imports that use env vars

import mongoose from "mongoose";
import app from "./app.js";


const connectMongo = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            console.warn("MONGODB_URI is not configured.");
            return;
        }

        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI);
            console.log("MongoDB Connected");
        }
    } catch (error) {
        console.error("Database connection failed", error);
    }
};

connectMongo();

if (process.env.VERCEL !== "1") {
    const port = process.env.PORT || 3000;

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

export default app;