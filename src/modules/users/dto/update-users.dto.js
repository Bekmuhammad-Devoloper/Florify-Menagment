import joi from "joi";

const updateUsersDto = joi.object({
  username: joi.string().alphanum().min(3).max(30).optional(),
  email: joi.string().email().optional(),
  password: joi.string().min(6).optional(),
  phone: joi
    .string()
    .pattern(/^[0-9]{10,15}$/)
    .optional(),
  address: joi.string().max(255).optional(),
  role: joi
    .string()
    .valid("user", "admin", "client", "salesman")
    .default("user"),
  is_active: joi.boolean().default(true),
  }).min(1);

export { updateUsersDto };