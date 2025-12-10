import { body } from "express-validator";

export const loginValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),
  body("password")
    .notEmpty.withMessage("password is required")
    .isLength({ min: 8 })
    .withMessage("password must beat leats 8 characters long"),
];
