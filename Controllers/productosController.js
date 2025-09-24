const express = require("express");
const router = express.Router();
const productosModel = require("../Models/productosModel");

/* ====== CRUD CON PROCEDIMIENTOS NUEVOS ====== */

// Listar productos
router.get("/", (req, res) => {
  productosModel.listar((err, resultados) => {
    if (err) throw err;
    res.render("listar", { productos: resultados[0], modo: "nuevo" });
  });
});

// Formulario nuevo
router.get("/nuevo", (req, res) => {
  res.render("editar", { producto: null, modo: "nuevo" });
});

// Guardar
router.post("/guardar", (req, res) => {
  productosModel.insertar(req.body, (err) => {
    if (err) throw err;
    res.redirect("/productos");
  });
});

// Editar
router.get("/editar/:id", (req, res) => {
  productosModel.buscarPorId(req.params.id, (err, producto) => {
    if (err) throw err;
    res.render("editar", { producto, modo: "nuevo" });
  });
});

// Actualizar
router.post("/actualizar/:id", (req, res) => {
  productosModel.actualizar(req.params.id, req.body, (err) => {
    if (err) throw err;
    res.redirect("/productos");
  });
});

// Eliminar
router.get("/eliminar/:id", (req, res) => {
  productosModel.eliminar(req.params.id, (err) => {
    if (err) throw err;
    res.redirect("/productos");
  });
});


/* ====== CRUD CON PROCEDIMIENTOS ANTIGUOS ====== */

// Listar con sp_listarproductos
router.get("/antiguo", (req, res) => {
  productosModel.listarAntiguo((err, resultados) => {
    if (err) throw err;
    res.render("listar", { productos: resultados[0], modo: "antiguo" });
  });
});

// Buscar por nombre con sp_busnomproductos
router.get("/buscar", (req, res) => {
  const nombre = req.query.q;
  productosModel.buscarPorNombre(nombre, (err, resultados) => {
    if (err) throw err;
    res.render("listar", { productos: resultados, modo: "antiguo" });
  });
});
