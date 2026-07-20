import express from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./src/routes/index.js";


const app = express();

app.use(cors({
    origin: 'https://razorpay-front.vercel.app',
    optionsSuccessStatus: 200,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));


app.get("/", (req, res) => {
    res.send("API Working");
});

app.use("/api/v1", routes);

export default app;


