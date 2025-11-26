import joi from "joi";

const createCategoryDto = joi.object({
  name: joi.string().min(2).max(100).required().messages({
    "string.empty": "Kategoriya nomi majburiy",
    "string.min": "Kategoriya nomi kamida 2 ta belgidan iborat bo'lishi kerak",
    "string.max": "Kategoriya nomi 100 ta belgidan oshmasligi kerak",
    "any.required": "Kategoriya nomi majburiy",
  }),

  description: joi.string().max(500).allow("", null).optional().messages({
    "string.max": "Tavsif 500 ta belgidan oshmasligi kerak",
  }),
});

export { createCategoryDto };