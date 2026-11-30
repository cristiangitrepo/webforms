// resultados.js — muestra la corrección y gestiona el archivo JSON
import { cargar, guardarAlumno, importar, borrar } from "./almacen.js";
import { corregir } from "./corrector.js";
import { marcarRespondidos } from "./navegacion.js";

const $ = (selector) => document.querySelector(selector);
let soluciones = [];

function crear(etiqueta, texto = "") {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
}

function crearFicha(d) {
  const li = crear("li");
  const enlace = crear("a", `${d.id.slice(3)}. ${d.titulo}`);
  enlace.href = `${d.id}.html`;
  li.append(enlace);
  if (d.respuesta) {
    li.append(crear("p", `Tu respuesta: ${d.respuesta.opcion}) ${d.respuesta.valor}`));
    const detalles = crear("details");
    detalles.append(
      crear("summary", "Ver solución"),
      crear("p", `Correcta: ${d.correcta}) ${d.valor}`),
      crear("p", d.explicacion),
    );
    li.append(detalles);
  }
  return li;
}

// Respuestas del alumno más la corrección
function informe() {
  const datos = cargar();
  const { detalle, ...resumen } = corregir(soluciones, datos.respuestas);
  return {
    ...datos,
    correccion: {
      ...resumen,
      detalle: detalle.map((d) => ({
        id: d.id,
        titulo: d.titulo,
        respuesta: d.respuesta?.opcion ?? null,
        correcta: d.respuesta ? d.correcta : null,
        resultado: { correctas: "correcta", incorrectas: "incorrecta", pendientes: "sin responder" }[d.estado],
      })),
    },
  };
}

function pintar() {
  const datos = cargar();
  const r = corregir(soluciones, datos.respuestas);
  for (const grupo of ["correctas", "incorrectas", "pendientes"]) {
    const fichas = r.detalle.filter((d) => d.estado === grupo);
    $(`[data-total="${grupo}"]`).textContent = fichas.length;
    $(`[data-lista="${grupo}"]`).replaceChildren(
      ...(fichas.length ? fichas.map(crearFicha) : [crear("li", "Ninguna.")]),
    );
  }
  $("#marcador").textContent =
    `${r.aciertos} de ${soluciones.length} correctas · Nota: ${r.nota} / 10` +
    (r.sinResponder ? ` · Faltan ${r.sinResponder} por responder` : "");
  $("#alumno").value = datos.alumno;
  $("#vista-json").textContent = JSON.stringify(informe(), null, 2);
  marcarRespondidos();
}

function descargar() {
  const blob = new Blob([JSON.stringify(informe(), null, 2)], { type: "application/json" });
  const enlace = crear("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = "respuestas.json";
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
}

async function iniciar() {
  try {
    const respuesta = await fetch(new URL("../../../data/soluciones.json", import.meta.url));
    if (!respuesta.ok) throw new Error(respuesta.statusText);
    soluciones = (await respuesta.json()).ejercicios;
  } catch {
    $("#marcador").textContent = "No se ha podido cargar el solucionario.";
    return;
  }

  pintar();
  $("#descargar").addEventListener("click", descargar);
  $("#alumno").addEventListener("change", (e) => { guardarAlumno(e.target.value.trim()); pintar(); });

  $("#importar").addEventListener("change", async (e) => {
    const [archivo] = e.target.files;
    if (!archivo) return;
    try {
      const ok = importar(await archivo.text());
      $("#estado").textContent = ok ? "Respuestas importadas." : "No se ha podido guardar.";
      pintar();
    } catch {
      $("#estado").textContent = "El archivo no es un JSON de respuestas válido.";
    }
    e.target.value = "";
  });

  $("#borrar").addEventListener("click", () => {
    if (!confirm("¿Borrar todas las respuestas guardadas?")) return;
    borrar();
    $("#estado").textContent = "Respuestas borradas.";
    pintar();
  });
}

iniciar();
