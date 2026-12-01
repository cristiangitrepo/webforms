function generarUsuario({ nombre, apellido }) {
    // Elimina los espacios en blanco antes y después de nombre
    const nombreLimpio = nombre.trim();
    // Elimina los espacios en blanco antes y después de apellido
    const apellidoLimpio = apellido.trim();

    // Captura la primera letra del array nombreLimpio
    const inicialNombre = nombreLimpio.charAt(0);
    // Captura la primera letra del array apellidoLimpio
    const inicialApellido = apellidoLimpio.charAt(0);

    const iniciales = `${inicialNombre}.${inicialApellido}.`.toUpperCase();

    const apellidoJunto = apellidoLimpio.replaceAll(" ", "");

    const usuario = `${inicialNombre}${apellidoJunto}`.toLocaleLowerCase();

    const longitudNombre = usuario.length;

    return { iniciales, usuario, longitudNombre };
}

// Paso 2.- Iniciar y buscar el formulario en el DOM
export function iniciar() {
    const formUsuario = document.querySelector("#formUsuario");
    const salidaUsuario = formUsuario.querySelector("output");

    let message = "";

    // Paso 3.- A  la escucha de enviar el formulario
    formUsuario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const datos = new FormData(formUsuario);

        // Paso 4.- Leer lo introducido en el formulario
        const nombre = datos.get("usuarioNombre");
        const apellido = datos.get("usuarioApellido");

        const resultado = generarUsuario({ nombre, apellido });

        message = `Iniciales: ${resultado.iniciales}`;
        message += ` | `;
        message += `Usuario: ${resultado.usuario}`;
        message += ` `;
        message += `(Longitud: ${resultado.longitudNombre})`;

        salidaUsuario.value = message;
    });
}
