import { Router } from "express";

const router = Router();

const productos = [
  { id: 1, nombre: "Teclado", precio: 450 },
  { id: 2, nombre: "Mouse", precio: 250 },
  { id: 3, nombre: "Monitor", precio: 3200 },
];
let siguienteId = 4;

router.get("/", (req, res) => {
  res.json(productos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  res.json(producto);
});

router.post("/", (req, res) => {
  const nuevo = {
    id: siguienteId++,
    nombre: req.body.nombre,
    precio: req.body.precio,
  };

  productos.push(nuevo);
  res.status(201).json(nuevo);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  producto.nombre = req.body.nombre;
  producto.precio = req.body.precio;
  res.json(producto);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = productos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  productos.splice(indice, 1);
  res.status(204).end();
});

export default router;
