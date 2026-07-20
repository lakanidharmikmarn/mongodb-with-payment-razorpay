import dotenv from "dotenv";
dotenv.config(); // Must be called before any other imports that use env vars

import mongoose from "mongoose";
import app from "./app.js";


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {

        console.log("MongoDB Connected");

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        })
    }).catch((error) => {
        console.error("Database connection failed", error);
    })