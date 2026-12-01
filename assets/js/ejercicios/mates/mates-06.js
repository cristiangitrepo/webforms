// mates/mates-06a.js
import { sumar, restar, multiplicar, dividir, raizCuadrada } from "../comun/calculos.js";

export function iniciar({ a, b, c }) {
    // Paso 1: semiperímetro
    const s = dividir(sumar(sumar(a, b), c), 2);

    // Paso 2: s · (s − a) · (s − b) · (s − c)
    const producto = multiplicar(multiplicar(s, restar(s, a)), multiplicar(restar(s, b), restar(s, c)));

    // Paso 3: raíz cuadrada
    return raizCuadrada(producto);
}
