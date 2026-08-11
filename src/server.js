const app = require("./app");

const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger");

const PORT = 3000;


app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);


app.listen(PORT, () => {

  console.log(`API Biblioteca Digital rodando na porta ${PORT}`);

  console.log(
    `Swagger disponível em http://localhost:${PORT}/api-docs`
  );

});