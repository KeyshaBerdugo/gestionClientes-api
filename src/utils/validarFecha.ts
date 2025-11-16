export default function validarFecha(fecha: string): boolean {
  const regex = /^(0[1-9]|1[0-2])\/\d{4}$/;
  return regex.test(fecha);
}
