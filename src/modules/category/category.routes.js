import { Router } from "express";
import { categoryController } from "./category.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const categoryRouter = Router();
/**
 * @openapi
 * tags:
 *   - name: Categories
 *     description: Category management
 */

/**
 * @openapi
 * /categories:
 *   post:
 *     tags: [Categories]
 *     summary: Create a category
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *               description:
 *                 type: string
 *                 maxLength: 500
 *     responses:
 *       '201':
 *         description: Category created
 *   get:
 *     tags: [Categories]
 *     summary: Get all categories
 *     responses:
 *       '200':
 *         description: List of categories
 */

/**
 * @openapi
 * /categories/{id}:
 *   get:
 *     tags: [Categories]
 *     summary: Get category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Category found
 *       '404':
 *         description: Category not found
 *   put:
 *     tags: [Categories]
 *     summary: Update category by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Category updated
 *       '404':
 *         description: Category not found
 *   delete:
 *     tags: [Categories]
 *     summary: Delete category by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Category deleted
 *       '404':
 *         description: Category not found
 */

/**
 * @openapi
 * /categories/{id}/products:
 *   get:
 *     tags: [Categories]
 *     summary: Get products by category ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Products in category
 *       '404':
 *         description: Category not found
 */

/**
 * @openapi
 * /categories/stats:
 *   get:
 *     tags: [Categories]
 *     summary: Get category statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Category stats
 */
categoryRouter.post(
  "/",
  authMiddleware.verifyToken,
  guardMiddleware.verifyRole("admin", "salesman"),
  categoryController.create.bind(categoryController)
);
categoryRouter.get("/", categoryController.findAll.bind(categoryController));

categoryRouter.get(
  "/stats",
  authMiddleware.verifyToken,
  guardMiddleware.verifyRole("admin", "salesman"),
  categoryController.getAllStats.bind(categoryController)
);

categoryRouter.get("/:id", categoryController.findOne.bind(categoryController));
categoryRouter.put(
  "/:id",
  authMiddleware.verifyToken,
  guardMiddleware.verifyRole("admin", "salesman"),
  categoryController.update.bind(categoryController)
);
categoryRouter.delete(
  "/:id",
  authMiddleware.verifyToken,
  guardMiddleware.verifyRole("admin"),
  categoryController.delete.bind(categoryController)
);
categoryRouter.get(
  "/:id/products",
  categoryController.getCategoryProducts.bind(categoryController)
);

export { categoryRouter };
