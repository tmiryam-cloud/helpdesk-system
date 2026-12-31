import * as authService from "../../bl/auth.service.js";

export async function register(req, res) {
  const newUser = await authService.register(req.body);
  res.status(201).json({ success: true, data: newUser });
}
export async function login(req, res) {
  const result = await authService.login(req.body);
  res.status(200).json({ success: true, data: result });
}