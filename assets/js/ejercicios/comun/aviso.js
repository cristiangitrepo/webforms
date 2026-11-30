// Script clásico (no módulo): así se ejecuta incluso con file://
if (location.protocol === "file:") {
  document.getElementById("aviso-archivo").hidden = false;
}
