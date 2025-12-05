const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

//  MIDDLEWARES OBLIGATORIOS
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

console.log(" Servidor iniciando...");

//  CONEXIÓN A MYSQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Lucasriver123",
  database: "gimnasio"
});

db.connect(err => {
  if (err) {
    console.log("❌ Error MySQL:", err);
    return;
  }
  console.log(" Conectado a MySQL");
});

//  REGISTRO
app.post("/register", (req, res) => {
  const { email, password, rol } = req.body;

  console.log("📥 Datos recibidos:", req.body);

  db.query(
    "INSERT INTO usuarios (email, password, rol) VALUES (?, ?, ?)",
    [email, password, rol],
    (err) => {
      if (err) {
        console.log("❌ Error MySQL:", err);
        return res.status(500).json({ error: "Error al registrar" });
      }

      console.log(" Usuario creado correctamente");
      res.status(201).json({ message: "Usuario creado" });
    }
  );
});

//  LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM usuarios WHERE email = ? AND password = ?",
    [email, password],
    (err, result) => {
      if (err) {
        console.log("❌ Error MySQL:", err);
        return res.status(500).send("Error");
      }

      if (result.length > 0) {
        res.json(result[0]); // Devuelve usuario completo
      } else {
        res.status(401).send("Datos incorrectos");
      }
    }
  );
});

//  CRUD SUPLEMENTOS
app.get("/suplementos", (req, res) => {
  db.query("SELECT * FROM suplementos", (err, result) => {
    if (err) return res.status(500).send("Error");
    res.json(result);
  });
});

app.post("/suplementos", (req, res) => {
  const { nombre, precio, stock } = req.body;

  db.query(
    "INSERT INTO suplementos (nombre, precio, stock) VALUES (?, ?, ?)",
    [nombre, precio, stock],
    () => res.send("Suplemento agregado")
  );
});

app.put("/suplementos/:id", (req, res) => {
  const { nombre, precio, stock } = req.body;

  db.query(
    "UPDATE suplementos SET nombre=?, precio=?, stock=? WHERE id=?",
    [nombre, precio, stock, req.params.id],
    () => res.send("Suplemento actualizado")
  );
});

app.delete("/suplementos/:id", (req, res) => {
  db.query(
    "DELETE FROM suplementos WHERE id=?",
    [req.params.id],
    () => res.send("Suplemento eliminado")
  );
});

//  SERVIDOR
app.listen(4000, () => {
  console.log(" Servidor corriendo en http://localhost:4000");
});
