const URL = "http://localhost:3000/productos";
const headers = { "Content-Type": "application/json" };

// 1. Crear
let res = await fetch(URL, {
  method: "POST",
  headers,
  body: JSON.stringify({ nombre: "Audífonos", precio: 900 }),
});
const creado = await res.json();
console.log("CREAR ", res.status, creado);

// 2. Editar
res = await fetch(`${URL}/${creado.id}`, {
  method: "PUT",
  headers,
  body: JSON.stringify({ nombre: "Audífonos Pro", precio: 1200 }),
});
console.log("EDITAR", res.status, await res.json());

// 3. Borrar
res = await fetch(`${URL}/${creado.id}`, { method: "DELETE" });
console.log("BORRAR", res.status);
