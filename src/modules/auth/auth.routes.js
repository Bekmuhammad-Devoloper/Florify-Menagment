import { Router } from "express";
import { authController } from "./auth.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const authRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Auth
 *     description: Authentication
 */

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                 refreshToken:
 *                   type: string
 *       '401':
 *         description: Invalid credentials
 */

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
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
 *                 format: email
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [admin, salesman, client, user]
 *     responses:
 *       '201':
 *         description: User registered successfully
 *       '409':
 *         description: User already exists
 */

/**
 * @openapi
 * /auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get current user info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Current user data
 *       '401':
 *         description: Unauthorized
 */

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Logout user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Logged out successfully
 */

/**
 * @openapi
 * /auth/refresh-token:
 *   post:
 *     tags: [Auth]
 *     summary: Refresh access token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Token refreshed
 *       '401':
 *         description: Invalid refresh token
 */

/**
 * @openapi
 * /auth/changed-password:
 *   post:
 *     tags: [Auth]
 *     summary: Change user password
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *               - confirmPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Password changed successfully
 *       '400':
 *         description: Password mismatch or invalid old password
 */

authRouter.post("/login", authController.login.bind(authController));

authRouter.post("/register", authController.register.bind(authController));

authRouter.get(
  "/me",
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.me.bind(authController)
);

authRouter.post(
  "/logout",
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.logout.bind(authController)
);

authRouter.post(
  "/refresh-token",
  authController.refresh.bind(authController),
  guardMiddleware.verifyRole("admin", "salesman", "client", "user"),
  authMiddleware.verifyToken.bind(authMiddleware)
);

authRouter.post(
  "/changed-password",
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.changePassword.bind(authController),
  guardMiddleware.verifyRole("admin", "salesman", "client", "user")
);

export { authRouter };