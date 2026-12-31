import express from "express";
import cors from "cors";
import AppError from "./common/AppError.js";
import errorHandler from "./api/middlewares/errorHandler.js";
import authRoutes from "./api/routes/auth.routes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use((req, res, next) => {
 next(new AppError("Route not found", 404));

});

app.use(errorHandler);

export default app;