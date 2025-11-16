import validarFecha from "../utils/validarFecha";


describe("Regla del negocio: Validación de fecha MM/YYYY", () => {
  test("Acepta fechas válidas", () => {
    expect(validarFecha("01/2025")).toBe(true);
    expect(validarFecha("12/2030")).toBe(true);
  });

  test("Rechaza fechas con mes fuera de rango", () => {
    expect(validarFecha("00/2025")).toBe(false);
    expect(validarFecha("13/2025")).toBe(false);
  });

  test("Rechaza formato incorrecto", () => {
    expect(validarFecha("5/2025")).toBe(false);
    expect(validarFecha("2025/01")).toBe(false);
  });
});
