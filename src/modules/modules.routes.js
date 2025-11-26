import { Router } from "express";
import { usersRouter } from "./users/users.routes.js";
import { authRouter } from "./auth/auth.routes.js";
import { categoryRouter } from "./category/category.routes.js";
import { productRouter } from "./product/product.routes.js";
import { soldProductRouter } from "./sold-product/sold-product.routes.js";

const modulesRouter = Router();

modulesRouter.use("/users", usersRouter);
modulesRouter.use("/auth", authRouter);
modulesRouter.use("/categories", categoryRouter);
modulesRouter.use("/products", productRouter);
modulesRouter.use("/sold-products", soldProductRouter);

export { modulesRouter };
