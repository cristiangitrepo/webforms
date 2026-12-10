// formularios/inscripcion.js

// 1. Escribe aquí las funciones de cada campo

// 2. Funciones de ayuda (ya hechas)
function leer(id) {
    return document.querySelector(`#${id}`).value.trim();
}

function comprobar(id, correcto, mensaje) {
    const salida = document.querySelector(`#error-${id}`);

    if (!correcto && salida.textContent === "") {
        salida.textContent = mensaje;
    }
}

function limpiarErrores() {
    document.querySelectorAll("#form-inscripcion .error").forEach((salida) => {
        salida.textContent = "";
    });
}

function validarFormulario() {
    limpiarErrores();

    // Añade aquí las comprobaciones de cada campo
}

function iniciar() {
    const formulario = document.querySelector("#form-inscripcion");
    const otros = document.querySelector("#grupo-referencias-otros");

    formulario.addEventListener("submit", (evento) => {
        validarFormulario();

        // Si algún mensaje tiene texto, el formulario no se envía
        const errores = formulario.querySelectorAll(".error");
        if (Array.from(errores).some((salida) => salida.textContent !== "")) {
            evento.preventDefault();
        }
    });

    formulario.addEventListener("reset", () => {
        limpiarErrores();
        otros.hidden = true;
    });

    document.querySelector("#referencias").addEventListener("change", () => {
        otros.hidden = leer("referencias") !== "5";
    });
}

iniciar();