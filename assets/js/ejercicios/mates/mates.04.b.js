// mates/mates-04a.js
import { multiplicar, PI } from "../comun/calculos.js";

export function iniciar({ radio }) {
    return multiplicar(2, multiplicar(PI, radio));
}
