import joi from "joi";

const registerDto = joi.object({
  email: joi.string().email().required(),
  username: joi.string().min(3).required(),
  password: joi.string().min(6).required(),
  phone: joi
    .string()
    .pattern(/^\+998[0-9]{9}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Telefon raqam formati: +998XXXXXXXXX (masalan: +998901234567)",
    }),
  address: joi.string().optional(),
  role: joi.string().valid("user", "admin", "client", "salesman").optional(),
});

export { registerDto };
