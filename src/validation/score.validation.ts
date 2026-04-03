import Joi from "joi";

export const addScoreSchema = Joi.object({
  score: Joi.number().min(1).max(45).required().messages({
    "number.base": "Score must be a number",
    "number.min": "Score must be at least 1",
    "number.max": "Score must not exceed 45",
    "any.required": "Score is required",
  }),

  date: Joi.date().required().messages({
    "date.base": "Invalid date format",
    "any.required": "Date is required",
  }),
});