import joi from "joi";

const createSoldProductDto = joi.object({
  product_id: joi.string().hex().length(24).required().messages({
    "string.hex": "Mahsulot ID noto'g'ri formatda",
    "string.length": "Mahsulot ID 24 belgidan iborat bo'lishi kerak",
    "any.required": "Mahsulot ID majburiy",
  }),

  client_id: joi.string().hex().length(24).required().messages({
    "string.hex": "Client ID noto'g'ri formatda",
    "string.length": "Client ID 24 belgidan iborat bo'lishi kerak",
    "any.required": "Client ID majburiy",
  }),

  quantity: joi.number().integer().min(1).required().messages({
    "number.base": "Miqdor raqam bo'lishi kerak",
    "number.integer": "Miqdor butun son bo'lishi kerak",
    "number.min": "Miqdor kamida 1 bo'lishi kerak",
    "any.required": "Miqdor majburiy",
  }),

  total_price: joi.number().positive().precision(2).required().messages({
    "number.base": "Umumiy narx raqam bo'lishi kerak",
    "number.positive": "Umumiy narx musbat son bo'lishi kerak",
    "any.required": "Umumiy narx majburiy",
  }),
});

export { createSoldProductDto };
