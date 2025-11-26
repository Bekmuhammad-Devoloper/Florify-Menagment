import { Router } from "express";
import { productController } from "./product.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const productRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Products
 *     description: Product management
 */

/**
 * @openapi
 * /products:
 *   post:
 *     tags: [Products]
 *     summary: Create a product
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
 *               - price
 *               - quantity
 *               - category_id
 *               - salesman_id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Kamera"
 *               description:
 *                 type: string
 *                 example: "3koz"
 *               price:
 *                 type: number
 *                 example: 10
 *               quantity:
 *                 type: integer
 *                 example: 10
 *               color:
 *                 type: string
 *                 example: "qora"
 *               category_id:
 *                 type: string
 *                 example: "6926ccf931387950e9f316cf"
 *               salesman_id:
 *                 type: string
 *                 example: "6926cb0d90a55e9a59e2c820"
 *     responses:
 *       '201':
 *         description: Product created
 *       '400':
 *         description: Validation error
 *   get:
 *     tags: [Products]
 *     summary: Get all products
 *     responses:
 *       '200':
 *         description: List of products
 */

/**
 * @openapi
 * /products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get product by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Product found
 *       '404':
 *         description: Product not found
 *   put:
 *     tags: [Products]
 *     summary: Update product by ID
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
 *               price:
 *                 type: number
 *               quantity:
 *                 type: integer
 *               category_id:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Product updated
 *       '404':
 *         description: Product not found
 *   delete:
 *     tags: [Products]
 *     summary: Delete product by ID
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
 *         description: Product deleted
 *       '404':
 *         description: Product not found
 */

/**
 * @openapi
 * /products/category/{categoryId}:
 *   get:
 *     tags: [Products]
 *     summary: Get products by category ID
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Products in category
 */

/**
 * @openapi
 * /products/stats:
 *   get:
 *     tags: [Products]
 *     summary: Get product statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Product stats
 */

/**
 * @openapi
 * /products/low-stock:
 *   get:
 *     tags: [Products]
 *     summary: Get low stock products
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Low stock products
 */

/**
 * @openapi
 * /products/search/{query}:
 *   get:
 *     tags: [Products]
 *     summary: Search products by keyword
 *     parameters:
 *       - in: path
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Search results
 */

/**
 * @openapi
 * /products/salesman/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get products by salesman ID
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
 *         description: Products by salesman
 */

productRouter.post(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  productController.create.bind(productController)
);

productRouter.get("/", productController.findAll.bind(productController));

productRouter.get(
  "/stats",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  productController.getProductStats.bind(productController)
);

productRouter.get(
  "/low-stock",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  productController.getProductLowStock.bind(productController)
);

productRouter.get(
  "/category/:categoryId",
  productController.findByCategory.bind(productController)
);

productRouter.get(
  "/search/:query",
  productController.getProductSearch.bind(productController)
);

productRouter.get(
  "/salesman/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  productController.getProductSalesman.bind(productController)
);

productRouter.get("/:id", productController.findOne.bind(productController));

productRouter.put(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  productController.update.bind(productController)
);

productRouter.delete(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin").bind(guardMiddleware),
  productController.delete.bind(productController)
);

export { productRouter };
