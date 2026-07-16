import express from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./src/routes/index.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/v1", routes);

export default app;


