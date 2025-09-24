const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Rutas
const productosRoutes = require("./Controllers/productosController");
app.use("/productos", productosRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.redirect("/productos");
});

// Servidor
app.listen(port, () => {
  console.log(` Servidor corriendo en http://localhost:${port}`);
});
