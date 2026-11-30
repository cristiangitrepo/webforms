// figuras.js — clase base (no hace falta modificarla)

export class Figura {
  constructor(nombre) {
    this.nombre = nombre;
  }

  area() {
    return 0; // cada clase hija debe sobrescribirlo
  }

  describir() {
    return `${this.nombre}: ${this.area().toFixed(2)}`;
  }
}
