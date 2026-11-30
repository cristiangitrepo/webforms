// corrector.js — compara las respuestas con el solucionario (sin tocar el DOM)

export function corregir(soluciones, respuestas) {
  const detalle = soluciones.map((s) => {
    const r = respuestas[s.id];
    let estado = "pendientes";
    if (r) estado = r.opcion === s.correcta ? "correctas" : "incorrectas";
    return { ...s, estado, respuesta: r ?? null };
  });
  const contar = (estado) => detalle.filter((d) => d.estado === estado).length;
  const aciertos = contar("correctas");
  return {
    aciertos,
    fallos: contar("incorrectas"),
    sinResponder: contar("pendientes"),
    nota: Number(((aciertos / soluciones.length) * 10).toFixed(2)),
    detalle,
  };
}
