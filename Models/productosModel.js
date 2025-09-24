const db = require("../Config/db");

/* ====== GRUPO NUEVO DE PROCEDIMIENTOS ====== */

// Listar productos (nuevo)
exports.listar = (callback) => {
  db.query("CALL sp_listaproductos()", callback);
};

// Insertar producto (nuevo)
exports.insertar = (datos, callback) => {
  db.query(
    "CALL sp_ingpro(?, ?, ?, ?, ?, ?, ?)",
    [
      datos.nom_pro,
      datos.pre_pro,
      datos.id_uni,
      datos.id_marca,
      datos.id_cat,
      datos.stk_pro,
      datos.estado
    ],
    callback
  );
};

// Buscar producto por ID (nuevo)
exports.buscarPorId = (id, callback) => {
  db.query("CALL sp_busidproductos(?)", [id], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0][0]);
  });
};

// Modificar producto (nuevo)
exports.actualizar = (id, datos, callback) => {
  db.query(
    "CALL sp_modpro(?, ?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      datos.nom_pro,
      datos.pre_pro,
      datos.id_uni,
      datos.id_marca,
      datos.id_cat,
      datos.stk_pro,
      datos.estado
    ],
    callback
  );
};

// Eliminar producto (nuevo)
exports.eliminar = (id, callback) => {
  db.query("CALL sp_elipro(?)", [id], callback);
};


/* ====== GRUPO ANTIGUO DE PROCEDIMIENTOS ====== */

// Listar productos (antiguo)
exports.listarAntiguo = (callback) => {
  db.query("CALL sp_listarproductos()", callback);
};

// Insertar producto (antiguo)
exports.insertarAntiguo = (datos, callback) => {
  db.query(
    "CALL sp_ingproductos(?, ?, ?, ?, ?, ?, ?)",
    [
      datos.nom_pro,
      datos.pre_pro,
      datos.id_uni,
      datos.id_marca,
      datos.id_cat,
      datos.stk_pro,
      datos.estado
    ],
    callback
  );
};

// Buscar producto por nombre (antiguo)
exports.buscarPorNombre = (nombre, callback) => {
  db.query("CALL sp_busnomproductos(?)", [nombre], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0]);
  });
};

// Modificar producto (antiguo)
exports.actualizarAntiguo = (id, datos, callback) => {
  db.query(
    "CALL sp_modproductos(?, ?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      datos.nom_pro,
      datos.pre_pro,
      datos.id_uni,
      datos.id_marca,
      datos.id_cat,
      datos.stk_pro,
      datos.estado
    ],
    callback
  );
};

// Eliminar producto (antiguo)
exports.eliminarAntiguo = (id, callback) => {
  db.query("CALL sp_eliproductos(?)", [id], callback);
};
