import detectarFranquicia from "../utils/franquicia";

describe("Regla del negocio: Detección de franquicia", () => {
  test("Detecta VISA por iniciar con 4", () => {
    expect(detectarFranquicia("4111111111111111")).toBe("VISA");
  });

  test("Detecta MASTERCARD por rango 51-55", () => {
    expect(detectarFranquicia("5212345678901234")).toBe("MASTERCARD");
  });

  test("Detecta AMEX por iniciar con 34 o 37", () => {
    expect(detectarFranquicia("341234567890123")).toBe("AMEX");
    expect(detectarFranquicia("371111111111111")).toBe("AMEX");
  });

  test("Devuelve DESCONOCIDA si no cumple ninguna regla", () => {
    expect(detectarFranquicia("6011000990139424")).toBe("DESCONOCIDA");
  });
});
