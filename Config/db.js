const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "enterbeam.proxy.rlwy.net",
  user: "root",      
  password: "QShDSYdKTPjLCsvAWWLDLNsbOxxFENgN",
  database: "tienda" 
});

connection.connect((err) => {
  if (err) {
    console.error("Error al conectar a MySQL:", err);
    return;
  }
  console.log("✅ Conectado a la BD MySQL");
});

module.exports = connection;

