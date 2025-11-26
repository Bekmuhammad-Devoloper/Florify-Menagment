import { jwtInstance } from "../lib/generateToken.js";
import { usersService } from "../modules/users/users.service.js";
import { CustomError } from "../lib/customError.js";

class AuthMiddlewares {
  #jwtInstance;
  #userService;
  constructor(jwtInstance, userService) {
    this.#jwtInstance = jwtInstance;
    this.#userService = userService;
  }
  verifyToken = async (req, res, next) => {
    try {
      let tokenValue = null;
      const authHeader = req.headers.authorization;
      if (authHeader) {
        const [type, token] = authHeader.split(" ");
        if (type === "Bearer" && token) {
          tokenValue = token;
        }
      }
      if (!tokenValue) {
        const cookieHeader = req.headers.cookie || "";
        const cookies = cookieHeader
          .split(";")
          .map((c) => c.trim())
          .reduce((acc, cur) => {
            const [k, v] = cur.split("=");
            if (k) acc[k] = decodeURIComponent(v || "");
            return acc;
          }, {});
        if (cookies["accessToken"]) tokenValue = cookies["accessToken"];
      }
      if (!tokenValue) {
        throw new CustomError(401, "No token provided");
      }
      const payload = this.#jwtInstance.verifyAccessToken(tokenValue);
      console.log("Auth middleware - payload:", payload);
      const { data } = await this.#userService.getById(payload.id);
      console.log("Auth middleware - user data:", data);
      req.user = data;
      next();
    } catch (error) {
      console.log("Auth middleware - error:", error.message);
      error.statusCode = 401;
      next(error);
    }
  };
}

const authMiddleware = new AuthMiddlewares(jwtInstance, usersService);
export { authMiddleware };
