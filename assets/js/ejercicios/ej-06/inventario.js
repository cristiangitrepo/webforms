// inventario.js — datos y utilidades de la tienda

export const inventario = [
  { nombre: "Teclado", precio: 25, stock: 4 },
  { nombre: "Ratón", precio: 15, stock: 0 },
  { nombre: "Monitor", precio: 120, stock: 2 },
  { nombre: "Cable", precio: 5, stock: 10 },
];

export function valorStock({ precio, stock }) {
  return precio * stock;
}
