import bcrypt from "bcryptjs";
import AppError from "../common/AppError.js";
import { createUser, findUserByEmail } from "../dal/repositories/user.repository.js";

export async function register({ name, email, password, phone }) {
    const existing = await findUserByEmail(email);
   if (existing) throw  new AppError("Email already exists",409);
   

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser({ name, email, password:hashedPassword, phone });

  
  const result = user.toObject();
  delete result.password;
  return result;
}