import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Florify API",
      version: "1.0.0",
      description: "API documentation for the Florify project",
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Local server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token",
        },
      },
    },
  },
  apis: ["./src/modules/**/*.js", "./src/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export { swaggerSpec };
