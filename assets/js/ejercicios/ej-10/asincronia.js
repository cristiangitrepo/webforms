// asincronia.js — utilidades para observar el orden de ejecución

export function crearRegistro() {
  const letras = [];
  return {
    anotar: (letra) => { letras.push(letra); },
    leer: () => letras.join(""),
  };
}

export function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}
