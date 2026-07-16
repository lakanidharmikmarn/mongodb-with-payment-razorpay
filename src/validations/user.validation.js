import { body } from "express-validator";

export const createUserValidation = [
    body("firstName")
        .notEmpty()
        .withMessage("First name is required"),

    body("lastName")
        .notEmpty()
        .withMessage("Last name is required"),

    body("email")
        .isEmail()
        .withMessage("Invalid Email"),

    body("mobileNumber")
        .isLength({ min: 10, max: 10 })
        .withMessage("Invalid Mobile Number"),
];