import { validationResult } from "express-validator";
import AppError from "../../common/AppError.js";

//מידל וור לבדיקה שהקלטים תקינים
export default function validate(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  next(new AppError(errors.array()[0].msg, 400));
}