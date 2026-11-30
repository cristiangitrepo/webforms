// navegacion.js — marca en los menús los ejercicios ya respondidos
import { cargar } from "./almacen.js";

export function marcarRespondidos() {
  const { respuestas } = cargar();
  for (const enlace of document.querySelectorAll("a[data-ejercicio]")) {
    const hecho = Boolean(respuestas[enlace.dataset.ejercicio]);
    enlace.classList.toggle("respondido", hecho);
    const marca = enlace.querySelector(".marca-estado");
    if (marca) marca.hidden = !hecho;
    else if (hecho) enlace.title = "Respondido";
  }
  return Object.keys(respuestas).length;
}
