import { iniciar as mates01 } from "./mates/mates-01a.js";
import { iniciar as mates02 } from "./mates/mates-02a.js";
import { iniciar as mates03 } from "./mates/mates-03a.js";
import { iniciar as mates04 } from "./mates/mates-04a.js";
import { iniciar as mates05 } from "./mates/mates-05a.js";
import { iniciar as heron } from "./mates/mates-06.js";

mates01();
mates02();
mates03();
mates04();
mates05();

// Comprueba que cada lado sea menor que la suma de los otros dos
function esTriangulo(a, b, c) {
    return a < b + c && b < a + c && c < a + b;
}

/** Convierte un resultado numérico en texto con formato español */
function formatear(numero, decimales = 2) {
    if (!Number.isFinite(numero)) {
        throw new Error("iniciar() todavía no devuelve un número válido");
    }
    return numero.toLocaleString("es-ES", { maximumFractionDigits: decimales });
}

/**
 * Asocia el evento submit de un formulario con su cálculo.
 * @param {string} id         id del formulario
 * @param {Function} calcular recibe la función leer(nombre) y devuelve el texto a mostrar
 */
function conectar(id, calcular) {
    const formulario = document.getElementById(id);
    const salida = formulario.querySelector("output");

    formulario.addEventListener("submit", (evento) => {
        // evita que se recargue la página
        evento.preventDefault();

        const datos = new FormData(formulario);
        const leer = (nombre) => Number(datos.get(nombre));

        try {
            salida.value = calcular(leer);
            salida.classList.remove("error");
        } catch (error) {
            salida.value = `Error: ${error.message}`;
            salida.classList.add("error");
        }
    });

    // El botón "Borrar" ya vacía los campos y el <output>;
    // Aquí solo quitamos el estilo de error
    formulario.addEventListener("reset", () => salida.classList.remove("error"));
}

conectar("formHeron", (leer) => {
    const a = leer("heronA");
    const b = leer("heronB");
    const c = leer("heronC");

    // Cada lado debe ser menor que la suma de los otros dos
    if (!esTriangulo(a, b, c)) {
        throw new Error("con esos lados no se puede formar un triángulo");
    }

    return `Área del triángulo: ${formatear(heron({ a, b, c }), 4)} u²`;
});

/*
conectar("formGauss", (leer) => {
    const densidad = gauss({
        x: leer("gaussX"),
        media: leer("gaussMedia"),
        desviacion: leer("gaussDesviacion"),
    });
    return `f(x) = ${formatear(densidad, 8)}`;
});
*/
