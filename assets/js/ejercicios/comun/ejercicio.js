// ejercicio.js — guarda la respuesta de la página actual
import { cargar, guardarRespuesta } from "./almacen.js";
import { marcarRespondidos } from "./navegacion.js";

const formulario = document.querySelector("#formulario");
const estado = document.querySelector("#estado");
const id = formulario.dataset.ejercicio;

// Recupera la respuesta guardada
const anterior = cargar().respuestas[id];
if (anterior) {
  formulario.elements.respuesta.value = anterior.opcion;
  estado.textContent = `Respuesta guardada: ${anterior.opcion}). Puedes cambiarla.`;
}
marcarRespondidos();

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const marcada = formulario.querySelector("input[name='respuesta']:checked");
  const valor = marcada.closest("label").querySelector(".valor").textContent.trim();
  const correcto = guardarRespuesta(id, marcada.value, valor);
  estado.textContent = correcto
    ? `Guardada la opción ${marcada.value}). La corrección está en «Resultados».`
    : "No se ha podido guardar: revisa los permisos de almacenamiento del navegador.";
  marcarRespondidos();
});

formulario.addEventListener("change", () => {
  estado.textContent = "Cambios sin guardar.";
});
