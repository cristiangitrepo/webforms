// mates/mates-04a.js
import { multiplicar, PI } from "../comun/calculos.js";

// 1. Solo calcula (ya no lleva export, porque solo se usa en este archivo)
function circunferencia({ radio }) {
    return multiplicar(2, multiplicar(PI, radio));
}

// 2. Prepara el formulario: es lo que llama mates.js con mates04()
export function iniciar() {
    const formCirculo = document.querySelector("#formCircunferencia");
    const salidaCirculo = formCirculo.querySelector("output");

    formCirculo.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const datos = new FormData(formCirculo);
        const radio = Number(datos.get("radioCirculo"));
        const resultado = circunferencia({ radio });

        salidaCirculo.value = `El perímetro de una circunferencia de radio ${radio} es ${resultado.toFixed(2)}`;
    });
}
