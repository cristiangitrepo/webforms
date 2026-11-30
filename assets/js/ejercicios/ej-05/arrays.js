// arrays.js — funciones pensadas para pasarlas a filter, map y reduce

export const estaAprobada = (nota) => nota >= 5;
export const subirPunto = (nota) => Math.min(nota + 1, 10);
export const acumular = (total, nota) => total + nota;
