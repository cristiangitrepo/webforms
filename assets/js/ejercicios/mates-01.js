import { sumar, multiplicar, potencia, raizCuadrada, PI } from "./comun/calculos.js";

function calcularAreaCirculo() {
    let radio = Number(document.querySelector("#radio").value);
    let message = "El area de un círculo de radio " + radio + " es ";
    let resultado = 0;

    resultado = potencia(radio, 2);
    resultado = multiplicar(PI, resultado);

    message += resultado;

    document.querySelector("#mates-01").textContent = message;
}

function pedirRadioCirculo() {
    let botonArea = document.querySelector("#areaCirculo");
    botonArea.addEventListener("click", calcularAreaCirculo);
}

// pedirRadioCirculo();

function calcularTeoremaPitagoras() {
    let a = Number(document.querySelector("#catetoA").value);
    let b = Number(document.querySelector("#catetoB").value);
    let message = "El área de un triángulo rectánculo de ";
    let resultado = 0;
    let aa = 0;
    let bb = 0;
    let suma = 0;

    aa = potencia(a, 2);
    bb = potencia(b, 2);
    suma = sumar(aa, bb);
    resultado = raizCuadrada(suma);

    message = `message ${a} x ${b} es ${resultado}`;

    document.querySelector("#mates-02").textContent = message;
}

function pedirCatetos() {
    let botonTeoremaPitagoras = document.querySelector("#teoremaPitagoras");
    botonTeoremaPitagoras.addEventListener("click", calcularTeoremaPitagoras);
}

pedirCatetos();
