import express from "express";
import validate from "../middlewares/validate.js";
import { loginValidator,registerValidator } from "../validators/auth.validator.js";
import * as authController from "../controllers/auth.controller.js";


const router = express.Router();

router.post("/register", registerValidator, validate, authController.register);
router.post("/login", loginValidator, validate, authController.login);


export default router;