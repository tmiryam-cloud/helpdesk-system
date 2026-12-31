import bcrypt from "bcryptjs";
import AppError from "../common/AppError.js";
import { createUser, findUserByEmail } from "../dal/repositories/user.repository.js";
import jwt from "jsonwebtoken";

export async function register({ name, email, password, phone }) {
    const existing = await findUserByEmail(email);
   if (existing) throw  new AppError("Email already exists",409);
   

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser({ name, email, password:hashedPassword, phone });

  
  const result = user.toObject();
  delete result.password;
  return result;
}

export async function login({ email, password }) {
    const user = await findUserByEmail(email);
    if (!user) throw new AppError("Invalid email or password",401);

  const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) throw new AppError("Invalid email or password",401);
      if (!user.isActive) throw new AppError("User is inactive",403);
 
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  const result = user.toObject();
  delete result.password;
  return { token, user: result };
}