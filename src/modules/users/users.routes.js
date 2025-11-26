import { Router } from "express";
import { userController } from "./user.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

/**
 * @openapi
 * tags:
 *   - name: Users
 *     description: User management
 */

/**
 * @openapi
 * /users:
 *   post:
 *     tags: [Users]
 *     summary: Create a new user
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [admin, salesman, client, user]
 *               is_active:
 *                 type: boolean
 *     responses:
 *       '201':
 *         description: User created successfully
 *   get:
 *     tags: [Users]
 *     summary: Get all users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: List of users
 */

/**
 * @openapi
 * /users/clients:
 *   get:
 *     tags: [Users]
 *     summary: Get all client users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: List of client users
 */

/**
 * @openapi
 * /users/salesmen:
 *   get:
 *     tags: [Users]
 *     summary: Get all salesman users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: List of salesman users
 */

/**
 * @openapi
 * /users/stats:
 *   get:
 *     tags: [Users]
 *     summary: Get user statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: User statistics
 */

/**
 * @openapi
 * /users/email/{email}:
 *   get:
 *     tags: [Users]
 *     summary: Get user by email
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: User found
 *       '404':
 *         description: User not found
 */

/**
 * @openapi
 * /users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get user by ID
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
 *         description: User found
 *       '404':
 *         description: User not found
 *   put:
 *     tags: [Users]
 *     summary: Update user by ID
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
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               role:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *     responses:
 *       '200':
 *         description: User updated
 *       '404':
 *         description: User not found
 *   delete:
 *     tags: [Users]
 *     summary: Delete user by ID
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
 *         description: User deleted
 *       '404':
 *         description: User not found
 */

const usersRouter = Router();

usersRouter.post(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin").bind(guardMiddleware),
  userController.create.bind(userController)
);

usersRouter.get(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin").bind(guardMiddleware),
  userController.findAll.bind(userController)
);

usersRouter.get(
  "/clients",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "salesman").bind(guardMiddleware),
  userController.getUserClient.bind(userController)
);

usersRouter.get(
  "/salesmen",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin", "client").bind(guardMiddleware),
  userController.getUserSalesman.bind(userController)
);

usersRouter.get(
  "/stats",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin").bind(guardMiddleware),
  userController.getStats.bind(userController)
);

usersRouter.get(
  "/email/:email",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "salesman", "client", "user")
    .bind(guardMiddleware),
  userController.getByEmail.bind(userController)
);

usersRouter.get(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "salesman", "client", "user")
    .bind(guardMiddleware),
  userController.findOne.bind(userController)
);

usersRouter.put(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "salesman", "client", "user")
    .bind(guardMiddleware),
  userController.update.bind(userController)
);

usersRouter.delete(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware.verifyRole("admin").bind(guardMiddleware),
  userController.delete.bind(userController)
);

export { usersRouter };
