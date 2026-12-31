import jwt from "jsonwebtoken";
import AppError from "../../common/AppError.js";

export default function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) throw new AppError("Authentication required", 401);

  const token = header.split(" ")[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError("Invalid or expired token",401);
  }
  next();
}