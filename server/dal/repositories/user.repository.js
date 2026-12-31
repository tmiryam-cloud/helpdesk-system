import User from "../models/user.model.js";

export function createUser(data) {
  return User.create(data);
}

export function findUserById(id) {
  return User.findById(id);
}

export function findUserByEmail(email) {
  return User.findOne({email}).select("+password");
}
