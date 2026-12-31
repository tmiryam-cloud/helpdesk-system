import AppError from "../../common/AppError.js";

export default function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) throw new AppError("Access denied", 403);
    next();
  };
}