const mysql = require("mysql2");

// conexão com banco
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  port: 3303, // Verificar a porta no MySQL
  password: "alunolab",
  database: "auth_db"
});

connection.connect(err => {
  if (err) {
    console.error("Erro ao conectar:", err);
  } else {
    console.log("Conectado ao MySQL");
  }
});

module.exports = connection;