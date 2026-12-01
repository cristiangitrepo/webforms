import { sumar, multiplicar, potencia } from "../comun/calculos.js";

function calcularInteresCompuesto() {
    let P = Number(document.querySelector("#capitalInicial").value);
    let r = Number(document.querySelector("#tipoInteres").value);
    let t = Number(document.querySelector("#tiempo").value);

    let message = "";
    let base = 0;
    let elevado = 0;
    let acumulado = 0;

    // Paso 1: Calcular 1 + r
    base = sumar(1, r);

    // Paso 2: Calcular (1 + r) elevado a t
    elevado = potencia(base, t);

    // Paso 3: Multiplicar por el capital inicial
    acumulado = multiplicar(P, elevado);

    message = `A = ${P} · (1 + ${r})^${t} = ${acumulado.toFixed(2)} €`;

    document.querySelector("#mates-05").textContent = message;
}

function pedirDatosInteresCompuesto() {
    let formulario = document.querySelector("#formInteresCompuesto");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        calcularInteresCompuesto();
    });

    formulario.addEventListener("reset", () => {
        document.querySelector("#mates-05").textContent = "";
    });
}

// Iniciar el formulario
export function iniciar() {
    pedirDatosInteresCompuesto();
}
