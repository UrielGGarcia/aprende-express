export function registro(req, res, next) {
  const hora = new Date().toLocaleTimeString("es-MX", { hour12: false });
  console.log(`[${hora}] ${req.method} ${req.url}`);
  next();
}
