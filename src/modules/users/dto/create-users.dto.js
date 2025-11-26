import joi from "joi";

const createUsersDto = joi.object({
  username: joi.string().alphanum().min(3).max(30).required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
  phone: joi
    .string()
    .pattern(/^\+998[0-9]{9}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Telefon raqam formati: +998XXXXXXXXX (masalan: +998901234567)",
    }),
  address: joi.string().max(255).optional(),
  role: joi
    .string()
    .valid("user", "admin", "client", "salesman")
    .default("user"),
  is_active: joi.boolean().default(true),
});

export { createUsersDto };
