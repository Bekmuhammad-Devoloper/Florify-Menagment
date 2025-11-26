import { Router } from "express";
import { soldProductController } from "./sold-product.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const soldProductRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: SoldProducts
 *     description: Sold product operations and reports
 */

/**
 * @openapi
 * /sold-products:
 *   post:
 *     tags: [SoldProducts]
 *     summary: Record a sold product
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - client_id
 *               - quantity
 *               - total_price
 *             properties:
 *               product_id:
 *                 type: string
 *               client_id:
 *                 type: string
 *               quantity:
 *                 type: integer
 *               total_price:
 *                 type: number
 *     responses:
 *       '201':
 *         description: Sold product recorded
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get all sold products
 *     responses:
 *       '200':
 *         description: List of sold products
 */

/**
 * @openapi
 * /sold-products/{id}:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get sold product by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Sold product found
 *   put:
 *     tags: [SoldProducts]
 *     summary: Update sold product by ID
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
 *               product_id:
 *                 type: string
 *               client_id:
 *                 type: string
 *               quantity:
 *                 type: integer
 *               total_price:
 *                 type: number
 *     responses:
 *       '200':
 *         description: Sold product updated
 *   delete:
 *     tags: [SoldProducts]
 *     summary: Delete sold product by ID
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
 *         description: Sold product deleted
 */

/**
 * @openapi
 * /sold-products/client/{clientId}:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get sold products by client ID
 *     parameters:
 *       - in: path
 *         name: clientId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Sold products for client
 */

/**
 * @openapi
 * /sold-products/product/{productId}:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get sold products by product ID
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Sold products for product
 */

/**
 * @openapi
 * /sold-products/stats/revenue:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get total revenue statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Revenue stats
 */

/**
 * @openapi
 * /sold-products/stats/salesman/{salesmanId}:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get sales by salesman ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: salesmanId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Salesman sales data
 */

/**
 * @openapi
 * /sold-products/stats/revenue-by-product:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get revenue grouped by product
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Revenue by product
 */

/**
 * @openapi
 * /sold-products/stats/salesman-performance:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get salesman performance statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Salesman performance data
 */

/**
 * @openapi
 * /sold-products/reports/daily-sales:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get daily sales report
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       '200':
 *         description: Daily sales report
 */

/**
 * @openapi
 * /sold-products/reports/monthly-sales:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get monthly sales report
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Monthly sales report
 */

/**
 * @openapi
 * /sold-products/reports/yearly-sales:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get yearly sales report
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Yearly sales report
 */

/**
 * @openapi
 * /sold-products/reports/top-products:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get top selling products
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Top products list
 */

/**
 * @openapi
 * /sold-products/reports/top-clients:
 *   get:
 *     tags: [SoldProducts]
 *     summary: Get top clients by spending
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Top clients list
 */

soldProductRouter.post(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.create.bind(soldProductController)
);

soldProductRouter.get(
  "/",
  soldProductController.findAll.bind(soldProductController)
);

soldProductRouter.get(
  "/:id",
  soldProductController.findOne.bind(soldProductController)
);

soldProductRouter.get(
  "/client/:clientId",
  soldProductController.getByClient.bind(soldProductController)
);

soldProductRouter.get(
  "/product/:productId",
  soldProductController.getByProduct.bind(soldProductController)
);

soldProductRouter.delete(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin").bind(guardMiddleware),
  soldProductController.delete.bind(soldProductController)
);

soldProductRouter.put(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.update.bind(soldProductController)
);

soldProductRouter.get(
  "/stats/revenue",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.statsRevenue.bind(soldProductController)
);

soldProductRouter.get(
  "/stats/salesman/:salesmanId",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.salesmanSales.bind(soldProductController)
);

soldProductRouter.get(
  "/reports/daily-sales",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.reportsDailySales.bind(soldProductController)
);

soldProductRouter.get(
  "/reports/top-products",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.statsTopProducts.bind(soldProductController)
);

soldProductRouter.get(
  "/reports/monthly-sales",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.reportsMonthlySales.bind(soldProductController)
);

soldProductRouter.get(
  "/reports/yearly-sales",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.reportsYearlySales.bind(soldProductController)
);

soldProductRouter.get(
  "/reports/top-clients",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.statsTopClients.bind(soldProductController)
);

soldProductRouter.get(
  "/stats/revenue-by-product",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.statsRevenueByProduct.bind(soldProductController)
);

soldProductRouter.get(
  "/stats/salesman-performance",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  soldProductController.statsSalesmanPerformance.bind(soldProductController)
);

export { soldProductRouter };
