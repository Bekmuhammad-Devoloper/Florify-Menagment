import express from "express";
import cors from "cors";
import path from "path";
import { modulesRouter } from "./modules/modules.routes.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.config.js";
import { config } from "./common/config/index.js";
import { configSchema } from "./common/schema/config.schema.js";
import { dbConnection } from "./lib/mongodbConnection.js";
import { errorHandler } from "./lib/error.handler.js";
import { CustomError } from "./lib/customError.js";

const app = express();
const PORT = config.PORT || 3000;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:5500",
      "http://127.0.0.1:5500",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.use(
  "/messages-client",
  express.static(
    path.join(process.cwd(), "src", "modules", "message", "client")
  )
);
(async () => {
  try {
    await dbConnection();
    console.log("DB successfully connected");
  } catch (error) {
    throw new CustomError(500, error.message);
  }
})();
app.use("/api", modulesRouter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use((req, res, next) => {
  try {
    const url = req.url;
    const method = req.method;

    const statusCode = 404;
    const message = `This ${method} to ${url} is not implemented!`;

    throw new CustomError(statusCode, message);
  } catch (error) {
    next(error);
  }
});
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
  console.log(`Swagger is running on port http://localhost:${PORT}/api-docs`);
});
