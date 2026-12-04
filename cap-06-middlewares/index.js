import express from "express";
import productosRouter from "./routes/productos.js";
import { registro } from "./middlewares/registro.js";
import { noEncontrado } from "./middlewares/noEncontrado.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(registro);

app.get("/", (req, res) => {
  res.send("¡Mi primer servidor con Express!");
});

app.use("/productos", productosRouter);

app.use(noEncontrado);

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});
