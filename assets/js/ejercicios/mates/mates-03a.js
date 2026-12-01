import { sumar, restar, multiplicar, dividir, potencia, raizCuadrada } from "../comun/calculos.v0.js";

function calcularEcuacionGrado2() {
    let a = Number(document.querySelector("#ecuacionA").value);
    let b = Number(document.querySelector("#ecuacionB").value);
    let c = Number(document.querySelector("#ecuacionC").value);

    let divisor = multiplicar(2, a);
    let d2a = potencia(b, 2);
    let d2b = multiplicar(4, multiplicar(a, c));

    let d2 = restar(d2a, d2b);
    d2 = raizCuadrada(d2);

    let d1 = multiplicar(-1, b);

    let dividendo = sumar(d1, d2);

    let resultado = dividir(dividendo, divisor);

    let message = `x = ${resultado}`;

    document.querySelector("#mates-03").textContent = message;
}

function pedirVariablesEcuacionGrado2() {
    let formulario = document.querySelector("#ecuacion2Grado");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularEcuacionGrado2();
    });
}

export function iniciar() {
    pedirVariablesEcuacionGrado2();
}
