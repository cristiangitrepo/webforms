import { multiplicar, PI } from "../comun/calculos.js";

// Perímetro de la circunferencia: 2 · π · radio
function calcularCircunferencia({ radio }) {
    return multiplicar(2, multiplicar(PI, radio));
}

export function iniciar({ radio }) {
    calcularCircunferencia({ radio });
}
