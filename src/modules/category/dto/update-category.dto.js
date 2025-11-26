import joi from 'joi';



const updateCategoryDto = joi.object({
  name: joi.string()
    .min(2)
    .max(100)
    .optional()
    .messages({
      'string.min': 'Kategoriya nomi kamida 2 ta belgidan iborat bo\'lishi kerak',
      'string.max': 'Kategoriya nomi 100 ta belgidan oshmasligi kerak',
    }),

  description: joi.string()
    .max(500)
    .allow('', null)
    .optional()
    .messages({
      'string.max': 'Tavsif 500 ta belgidan oshmasligi kerak',
    }),
}).min(1).messages({
  'object.min': 'Kamida bitta maydon yangilanishi kerak',
});


export { updateCategoryDto };