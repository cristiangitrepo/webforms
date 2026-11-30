// dom.js — pequeñas utilidades para el DOM

export function leerElementos(selector, raiz = document) {
  return Array.from(raiz.querySelectorAll(selector));
}

export function escribir(selector, texto, raiz = document) {
  raiz.querySelector(selector).textContent = texto;
}
