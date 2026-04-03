import Joi from "joi";

export const sendPasswordOtpEmailSchemaValidation = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Valid email is required.",
      "any.required": "Email is required.",
    }),
});

export const verifyPasswordOtpEmailSchemaValidation = Joi.object({
  // email: Joi.string().email().required(),
  otp: Joi.string()
    .length(6)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.empty": "OTP is required",
      "string.length": "OTP must be 6 digits",
    }),
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().required().messages({
    "any.required": "Token is required",
  }),

  newPassword: Joi.string()
    .min(6)
    .max(20)
    .pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]+$/)
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters",
      "string.max": "Password must not exceed 20 characters",
      "string.pattern.base":
        "Password must contain at least one letter and one number",
    }),
});