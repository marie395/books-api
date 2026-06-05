//Author: Tsamo Rooswell

/*
1. Le middleware d'erreur doit avoir
4 paramètres (err, req, res, next)
sinon Express ne le reconnait pas.

2. /stats doit être déclaré avant /:id
sinon Express considère "stats"
comme un id.

3. PUT remplace totalement une ressource.
PATCH modifie seulement certains champs.
*/

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const swaggerUi =
require("swagger-ui-express");

const swaggerSpec =
require("./docs/swagger");

const bookRoutes =
require("./routes/bookRoutes");

const errorHandler =
require("./middleware/errorHandler");

const notFound =
require("./middleware/notFound");

const app = express();

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.use(
 "/api-docs",
 swaggerUi.serve,
 swaggerUi.setup(swaggerSpec)
);

app.use("/api/books", bookRoutes);

app.use(notFound);

app.use(errorHandler);

const PORT =
process.env.PORT || 3000;

app.listen(PORT, ()=>{
 console.log(
  `Server running on ${PORT}`
 );
});
