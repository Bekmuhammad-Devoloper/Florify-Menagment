import Joi from "joi";

const updateProductDto = Joi.object({
  name: Joi.string().min(2).max(200).optional().messages({
    "string.min": "Mahsulot nomi kamida 2 ta belgidan iborat bo'lishi kerak",
    "string.max": "Mahsulot nomi 200 ta belgidan oshmasligi kerak",
  }),

  description: Joi.string().max(1000).allow("", null).optional().messages({
    "string.max": "Tavsif 1000 ta belgidan oshmasligi kerak",
  }),

  price: Joi.number().positive().precision(2).optional().messages({
    "number.positive": "Narx musbat son bo'lishi kerak",
  }),

  quantity: Joi.number().integer().min(0).optional().messages({
    "number.integer": "Miqdor butun son bo'lishi kerak",
    "number.min": "Miqdor 0 dan kichik bo'lmasligi kerak",
  }),

  color: Joi.string().max(50).allow("", null).optional().messages({
    "string.max": "Rang nomi 50 ta belgidan oshmasligi kerak",
  }),

  category_id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .optional()
    .messages({
      "string.pattern.base": "Kategoriya ID noto'g'ri formatda",
    }),
})
  .min(1)
  .messages({
    "object.min": "Kamida bitta maydon yangilanishi kerak",
  });

export { updateProductDto };
