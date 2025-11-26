import Joi from "joi";

const createProductDto = Joi.object({
  name: Joi.string().min(2).max(200).required().messages({
    "string.empty": "Mahsulot nomi majburiy",
    "string.min": "Mahsulot nomi kamida 2 ta belgidan iborat bo'lishi kerak",
    "string.max": "Mahsulot nomi 200 ta belgidan oshmasligi kerak",
    "any.required": "Mahsulot nomi majburiy",
  }),

  description: Joi.string().max(1000).allow("", null).optional().messages({
    "string.max": "Tavsif 1000 ta belgidan oshmasligi kerak",
  }),

  price: Joi.number().positive().precision(2).required().messages({
    "number.base": "Narx raqam bo'lishi kerak",
    "number.positive": "Narx musbat son bo'lishi kerak",
    "any.required": "Narx majburiy",
  }),

  quantity: Joi.number().integer().min(0).required().messages({
    "number.base": "Miqdor raqam bo'lishi kerak",
    "number.integer": "Miqdor butun son bo'lishi kerak",
    "number.min": "Miqdor 0 dan kichik bo'lmasligi kerak",
    "any.required": "Miqdor majburiy",
  }),

  color: Joi.string().max(50).allow("", null).optional().messages({
    "string.max": "Rang nomi 50 ta belgidan oshmasligi kerak",
  }),

  category_id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      "string.pattern.base": "Kategoriya ID noto'g'ri formatda",
      "any.required": "Kategoriya ID majburiy",
    }),

  salesman_id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .optional()
    .messages({
      "string.pattern.base": "Salesman ID noto'g'ri formatda",
    }),
});

export { createProductDto };
