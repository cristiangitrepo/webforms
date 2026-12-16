// Véase: https://github.com/robin-dela/hover-effect

const imageA1 = "../../assets/img/libertad-large.webp";
const imageA2 = "../../assets/img/chicago-origin.webp";
const displacementImageA = "../../assets/img/chicago-origin.webp";

const imageB1 = "../../assets/img/bilbao-large.webp";
const imageB2 = "../../assets/img/kuala-lumpur-large.webp";
const displacementImageB = "../../assets/img/chicago-origin.webp";

// Proporción de la foto (alto / ancho).
// Sin ella, hover-effect la trata como cuadrada y la deforma

const calcularProporcion = async (ruta) => {
    const foto = new Image();
    foto.src = ruta;
    await foto.decode();
    return foto.naturalHeight / foto.naturalWidth;
};

const crearEfecto = async (selector, image1, image2, displacementImage) => {
    const parent = document.querySelector(selector);

    new hoverEffect({
        parent,
        intensity: 0.3,
        imagesRatio: await calcularProporcion(image1),
        image1,
        image2,
        displacementImage,
    });
};

crearEfecto(".distorsion-1", imageA1, imageA2, displacementImageA);
crearEfecto(".distorsion-2", imageB1, imageB2, displacementImageB);
