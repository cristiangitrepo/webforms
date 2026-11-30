// almacen.js — las respuestas se guardan como JSON en localStorage

const CLAVE = "ifcd0110.ejercicios";
const ID_VALIDO = /^ej-(0[1-9]|10)$/;

function vacio() {
  return { curso: "IFCD0110", version: 1, alumno: "", actualizado: null, respuestas: {} };
}

// Convierte cualquier objeto (guardado o importado) a un formato seguro
function normalizar(datos) {
  if (!datos || typeof datos.respuestas !== "object" || datos.respuestas === null) {
    throw new Error("El JSON no tiene el formato esperado.");
  }
  const limpio = vacio();
  limpio.alumno = String(datos.alumno ?? "").slice(0, 80);
  limpio.actualizado = datos.actualizado ?? null;
  for (const [id, r] of Object.entries(datos.respuestas)) {
    if (ID_VALIDO.test(id) && r && /^[a-d]$/.test(r.opcion)) {
      limpio.respuestas[id] = { opcion: r.opcion, valor: String(r.valor ?? ""), fecha: String(r.fecha ?? "") };
    }
  }
  return limpio;
}

export function cargar() {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? normalizar(JSON.parse(texto)) : vacio();
  } catch {
    return vacio();
  }
}

// Devuelve false si el navegador no permite guardar
function guardar(datos) {
  datos.actualizado = new Date().toISOString();
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
    return true;
  } catch {
    return false;
  }
}

export function guardarRespuesta(id, opcion, valor) {
  const datos = cargar();
  datos.respuestas[id] = { opcion, valor, fecha: new Date().toISOString() };
  return guardar(datos);
}

export function guardarAlumno(nombre) {
  const datos = cargar();
  datos.alumno = nombre;
  return guardar(datos);
}

export function importar(texto) {
  return guardar(normalizar(JSON.parse(texto)));
}

export function borrar() {
  try { localStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ }
}
