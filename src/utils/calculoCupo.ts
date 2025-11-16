export function calcularCupoUtilizado(cupo_total: number, cupo_disponible: number) {
  return Math.max(0, cupo_total - cupo_disponible);
}
