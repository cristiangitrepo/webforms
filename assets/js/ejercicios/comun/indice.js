// indice.js — progreso en la portada de ejercicios
import { marcarRespondidos } from "./navegacion.js";

function actualizar() {
  const total = marcarRespondidos();
  const barra = document.querySelector("#progreso");
  barra.value = total;
  document.querySelector("#progreso-texto").textContent = `${total} de ${barra.max}`;
}

actualizar();
window.addEventListener("pageshow", actualizar); // al volver con «Atrás»
