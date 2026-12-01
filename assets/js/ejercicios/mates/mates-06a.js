// ejercicios/mates6.js
import { sumar, restar, multiplicar, dividir, raizCuadrada } from "../comun/calculos.js";

// 1. Comprueba que cada lado sea menor que la suma de los otros dos
function esTriangulo(a, b, c) {
    return a < sumar(b, c) && b < sumar(a, c) && c < sumar(a, b);
}

// 2. Solo calcula
function calcularAreaHeron(a, b, c) {
    // Paso 1: semiperímetro
    const s = dividir(sumar(sumar(a, b), c), 2);

    // Paso 2: s · (s − a) · (s − b) · (s − c)
    const producto = multiplicar(multiplicar(s, restar(s, a)), multiplicar(restar(s, b), restar(s, c)));

    // Paso 3: raíz cuadrada
    return raizCuadrada(producto);
}

// 3. Lee los datos y muestra el resultado
function mostrarResultado() {
    const a = Number(document.querySelector("#heronA").value);
    const b = Number(document.querySelector("#heronB").value);
    const c = Number(document.querySelector("#heronC").value);
    const salida = document.querySelector("#mates-06");

    if (!esTriangulo(a, b, c)) {
        salida.textContent = "Con esos lados no se puede formar un triángulo";
        return;
    }

    const area = calcularAreaHeron(a, b, c);
    salida.textContent = `Área del triángulo: ${area.toFixed(2)} u²`;
}

function pedirLadosTriangulo() {
    const formulario = document.querySelector("#formHeron");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault(); // evita que se recargue la página
        mostrarResultado();
    });

    formulario.addEventListener("reset", () => {
        document.querySelector("#mates-06").textContent = "";
    });
}

// 4. Escucha los eventos del formulario
export function iniciar() {
    pedirLadosTriangulo();
}
