// Véase: https://github.com/robin-dela/hover-effect

const imageA1 = "../../assets/img/libertad-large.webp";
const imageA2 = "../../assets/img/chicago-origin.webp";
const displacementImageA = "../../assets/img/chicago-origin.webp";

const imageB1 = "../../assets/img/bilbao-large.webp";
const imageB2 = "../../assets/img/kuala-lumpur-large.webp";
const displacementImageB = "../../assets/img/chicago-origin.webp";

new hoverEffect({
    parent: document.querySelector(".distorsion-1"),
    intensity: 0.3,
    image1: imageA1,
    image2: imageA2,
    displacementImage: displacementImageA,
});

new hoverEffect({
    parent: document.querySelector(".distorsion-2"),
    intensity: 0.3,
    image1: imageB1,
    image2: imageB2,
    displacementImage: displacementImageB,
});
