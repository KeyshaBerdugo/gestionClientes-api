import { calcularCupoUtilizado } from "../utils/calculoCupo";

describe("Regla del negocio: Cálculo de cupo utilizado", () => {
  test("Calcula correctamente cupo_total - cupo_disponible", () => {
    expect(calcularCupoUtilizado(1000000, 200000)).toBe(800000);
  });

  test("Devuelve 0 si el cupo disponible supera el total (no debería pasar)", () => {
    expect(calcularCupoUtilizado(500000, 600000)).toBe(0);
  });

  test("Cupo totalmente usado", () => {
    expect(calcularCupoUtilizado(1_000_000, 0)).toBe(1_000_000);
  });
});
