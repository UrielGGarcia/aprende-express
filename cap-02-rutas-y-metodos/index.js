import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("¡Mi primer servidor con Express!");
});

app.get("/productos", (req, res) => {
  res.send("Lista de productos");
});

app.get("/productos/:id", (req, res) => {
  res.send(`Producto número ${req.params.id}`);
});

app.post("/productos", (req, res) => {
  res.status(201).send("Producto creado");
});

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});
