// calculos.js — caja de herramientas matemáticas (no hace falta modificarlo)

export function sumar(a, b) { return a + b; }
export function restar(a, b) { return a - b; }
export function multiplicar(a, b) { return a * b; }

export function dividir(a, b) {
  if (b === 0) return 0; // evitamos dividir entre cero
  return a / b;
}

export function cuadrado(n) { return multiplicar(n, n); }
export function potencia(base, exponente) { return Math.pow(base, exponente); }
export function raizCuadrada(n) { return Math.sqrt(n); }
export function valorAbsoluto(n) { return Math.abs(n); }

// Redondea n al número de decimales indicado
export function redondear(n, decimales) {
  const factor = potencia(10, decimales);
  return Math.round(multiplicar(n, factor)) / factor;
}
