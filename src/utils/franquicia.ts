export default function detectarFranquicia(numero: string): string {
  const n = numero.replace(/\s+/g, "");

  if (!/^\d{15,16}$/.test(n)) return "DESCONOCIDA";

  if (n.length === 16) {
    const two = parseInt(n.slice(0, 2), 10);
    if (two >= 51 && two <= 55) return "MASTERCARD";
    if (n[0] === "4") return "VISA";
  }

  if (n.length === 15) {
    const two = n.slice(0, 2);
    if (two === "34" || two === "37") return "AMEX";
  }

  return "DESCONOCIDA";
}
