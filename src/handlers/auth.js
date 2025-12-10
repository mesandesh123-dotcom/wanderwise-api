import useValidator from "../middlewares/useValidator.js";
import { register, login } from "../services/auth.js";
import { Router } from "express";
import { createUserValidator } from "../validators/user.js";
import { loginValidator } from "../validators/auth.js";
import { body } from "express-validator";

const AUTH_ROUTER = Router();

AUTH_ROUTER.post(
  "/register",
  useValidator(createUserValidator),
  async (req, res, next) => {
    try {
      const result = await register(req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
);

AUTH_ROUTER.post(
  "/login",
  useValidator(loginValidator),
  async (req, res, next) => {
    try {
      const result = await login(req.body);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
);

export default AUTH_ROUTER;
