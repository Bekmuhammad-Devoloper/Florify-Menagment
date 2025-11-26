import joi from 'joi';


const updateSoldProductDto = joi.object({
    product_id: joi.string().uuid().messages({
        'string.guid': "Mahsulot ID noto'g'ri formatda",
    }),
    client_id: joi.string().uuid().messages({
        'string.guid': "Client ID noto'g'ri formatda",
    }),
    quantity: joi.number().integer().min(1).messages({
        'number.base': "Miqdor raqam bo'lishi kerak",
        'number.integer': "Miqdor butun son bo'lishi kerak",
        'number.min': "Miqdor kamida 1 bo'lishi kerak",
    }),
    total_price: joi.number().positive().precision(2).messages({
        'number.base': "Umumiy narx raqam bo'lishi kerak",
        'number.positive': "Umumiy narx musbat son bo'lishi kerak",
    }),
});

export { updateSoldProductDto };