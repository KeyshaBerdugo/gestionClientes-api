import { db } from "../config/db";

export interface ICliente {
  id_cliente?: number;
  identificacion: string;
  nombre_completo: string;
  email?: string;
  estado?: "ACTIVO" | "INACTIVO";
  fecha_creacion?: Date;
}

export class ClienteModel {

  static async create(data: ICliente) {
    const [result]: any = await db.query(
      `INSERT INTO cliente (identificacion, nombre_completo, email, estado)
       VALUES (?, ?, ?, "ACTIVO")`,
      [data.identificacion, data.nombre_completo, data.email]
    );

    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await db.query("SELECT * FROM cliente");
    return rows as ICliente[];
  }

  static async findById(id: number) {
    const [rows]: any = await db.query(
      "SELECT * FROM cliente WHERE id_cliente = ?",
      [id]
    );
    return rows[0] || null;
  }

  static async findByIdentificacion(identificacion: string) {
    const [rows]: any = await db.query(
      "SELECT * FROM cliente WHERE identificacion = ?",
      [identificacion]
    );
    return rows[0] || null;
  }

  static async update(id: number, data: Partial<ICliente>) {
    await db.query(
      `UPDATE cliente SET nombre_completo = ?, email = ?
       WHERE id_cliente = ?`,
      [data.nombre_completo, data.email, id]
    );

    return this.findById(id);
  }

  static async deleteLogical(id: number) {
    await db.query(
      `UPDATE cliente SET estado = "INACTIVO"
       WHERE id_cliente = ?`,
      [id]
    );

    return this.findById(id);
  }
}
