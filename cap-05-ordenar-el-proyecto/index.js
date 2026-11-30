import express from "express";
import productosRouter from "./routes/productos.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("¡Mi primer servidor con Express!");
});

app.use("/productos", productosRouter);

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});
