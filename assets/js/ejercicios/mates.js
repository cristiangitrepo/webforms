import { iniciar as mates01 } from "./mates/mates-01a.js";
import { iniciar as mates02 } from "./mates/mates-02a.js";
import { iniciar as mates03 } from "./mates/mates-03a.js";
import { iniciar as mates05 } from "./mates/mates-05a.js";
import { iniciar as circunferencia } from "./mates/mates-04.js";
import { iniciar as mates06 } from "./mates/mates-06a.js";

mates01();
mates02();
mates03();
mates05();
mates06();

// circunferencia y heron NO se llaman aquí: se usan dentro de conectar()

/**
 * Asocia el evento submit de un formulario con su cálculo.
 * @param {string} id         id del formulario
 * @param {Function} calcular recibe la función leer(nombre) y devuelve el texto a mostrar
 */
function conectar(id, calcular) {
    const formulario = document.getElementById(id);

    // Si el formulario no existe en el HTML, avisa y no detiene el script
    if (!formulario) {
        console.warn(`No existe ningún formulario con id="${id}"`);
        return;
    }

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
    // aquí solo quitamos el estilo de error
    formulario.addEventListener("reset", () => salida.classList.remove("error"));
}

// 4.- Perímetro de la circunferencia
conectar("formCircunferencia", (leer) => {
    const radio = leer("radioCircunferencia");
    const perimetro = circunferencia({ radio });

    return `El perímetro de una circunferencia de radio ${radio} es ${formatear(perimetro)}`;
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
