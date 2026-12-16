/**
 * @file inscripcion-pruebas.js
 * Ejecuta la batería de pruebas erróneas contra los mismos validadores
 * del formulario de inscripción y guarda el informe en sessionStorage
 * para mostrarlo en pages/errores-de-validacion.html.
 *
 * Uso: abrir temas/formularios/pruebas/inscripcion-pruebas.html
 */

import { validarTexto } from "./validar/validarTexto.js";
import { validarDni } from "./validar/validarDni.js";
import { validarTelefono } from "./validar/validarTelefono.js";
import { validarCp } from "./validar/validarCp.js";
import { validarEmail } from "./validar/validarEmail.js";
import { validarIgual } from "./validar/validarIgual.js";
import { validarPassword } from "./validar/validarPassword.js";

const VALIDADORES = {
    "validar-texto": validarTexto,
    "validar-dni": validarDni,
    "validar-telefono": validarTelefono,
    "validar-cp": validarCp,
    "validar-email": validarEmail,
    "validar-igual": validarIgual,
    "validar-password": validarPassword,
};

/**
 * Crea un objeto con la forma mínima de un HTMLInputElement
 * para poder llamar a los validadores sin el formulario real.
 *
 * @param {object} caso - Caso de la batería JSON.
 * @returns {HTMLInputElement}
 */
function crearCampoSimulado(caso) {
    const attrs = caso.atributos || {};
    const input = document.createElement("input");

    input.id = caso.campo;
    input.name = caso.campo;
    input.value = caso.valor == null ? "" : String(caso.valor);
    input.required = Boolean(attrs.required);

    if (attrs.minLength != null) {
        input.minLength = attrs.minLength;
        input.setAttribute("minlength", String(attrs.minLength));
    }
    if (attrs.maxLength != null) {
        input.maxLength = attrs.maxLength;
        input.setAttribute("maxlength", String(attrs.maxLength));
    }
    if (attrs["data-igual"]) {
        input.dataset.igual = attrs["data-igual"];
    }

    return input;
}

/**
 * Inserta en el DOM campos de contexto (p. ej. #email o #password)
 * necesarios para validarIgual.
 *
 * @param {object} contexto - Mapa id -> valor.
 * @returns {HTMLElement[]} elementos creados (para limpiarlos después).
 */
function montarContexto(contexto) {
    const creados = [];
    if (!contexto) {
        return creados;
    }

    Object.keys(contexto).forEach(function (id) {
        let el = document.getElementById(id);
        if (!el) {
            el = document.createElement("input");
            el.id = id;
            el.type = "text";
            el.style.display = "none";
            document.body.appendChild(el);
            creados.push(el);
        }
        el.value = contexto[id];
    });

    return creados;
}

/**
 * Ejecuta un caso y devuelve el resultado comparado con mensajeEsperado.
 *
 * @param {object} caso
 * @returns {object}
 */
function ejecutarCaso(caso) {
    const validador = VALIDADORES[caso.clase];
    const resultado = {
        id: caso.id,
        campo: caso.campo,
        clase: caso.clase,
        descripcion: caso.descripcion,
        valor: caso.valor,
        mensajeEsperado: caso.mensajeEsperado,
        mensajeObtenido: "",
        ok: false,
        errorEjecucion: null,
    };

    if (!validador) {
        resultado.errorEjecucion = "No hay validador para la clase " + caso.clase;
        return resultado;
    }

    const extras = montarContexto(caso.contexto);
    try {
        const campo = crearCampoSimulado(caso);
        // validarIgual busca el original en document; el campo simulado debe estar en el DOM
        document.body.appendChild(campo);
        extras.push(campo);

        resultado.mensajeObtenido = validador(campo) || "";
        resultado.ok = resultado.mensajeObtenido === (caso.mensajeEsperado || "");
    } catch (err) {
        resultado.errorEjecucion = String(err && err.message ? err.message : err);
    } finally {
        extras.forEach(function (el) {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        });
    }

    return resultado;
}

/**
 * Carga el JSON, ejecuta todos los casos y guarda el informe.
 *
 * @returns {Promise<object>}
 */
export async function ejecutarBateria() {
    // JSON vive junto al formulario; este script está en assets/js/formularios/
    const url = new URL("./pruebas/inscripcion-pruebas-bateria.json", import.meta.url);
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error("No se pudo cargar inscripcion-pruebas-errores.json (" + respuesta.status + ")");
    }

    const bateria = await respuesta.json();
    const resultadosErroneos = (bateria.casos || []).map(ejecutarCaso);
    const resultadosControl = (bateria.casosPositivosControl || []).map(ejecutarCaso);

    const informe = {
        generado: new Date().toISOString(),
        meta: bateria.meta || {},
        total: resultadosErroneos.length + resultadosControl.length,
        aciertos: 0,
        fallos: 0,
        resultados: resultadosErroneos.concat(resultadosControl),
    };

    informe.resultados.forEach(function (r) {
        if (r.ok) {
            informe.aciertos += 1;
        } else {
            informe.fallos += 1;
        }
    });

    sessionStorage.setItem("informeValidacion", JSON.stringify(informe));
    return informe;
}

/**
 * Arranque desde la página ejecutar-bateria.html
 */
export async function iniciarYMostrar() {
    const estado = document.getElementById("estado-bateria");
    try {
        if (estado) {
            estado.textContent = "Ejecutando batería…";
        }
        const informe = await ejecutarBateria();
        if (estado) {
            estado.textContent = "Listo: " + informe.aciertos + " OK, " + informe.fallos + " KO de " + informe.total;
        }
        // Redirige a la página de informe (misma ruta relativa que el action del form)
        window.location.href = "../../../temas/formularios/pruebas/inscripcion-pruebas-informe.html";
    } catch (err) {
        if (estado) {
            estado.textContent = "Error: " + (err && err.message ? err.message : err);
        }
        console.error(err);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
        if (document.body.dataset.autoRun === "true") {
            iniciarYMostrar();
        }
    });
} else if (document.body && document.body.dataset.autoRun === "true") {
    iniciarYMostrar();
}
