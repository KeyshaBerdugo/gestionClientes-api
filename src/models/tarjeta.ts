import { db } from "../config/db";
import { ICliente } from "./cliente";
import detectarFranquicia from "../utils/franquicia";

export interface ITarjeta {
  id_tarjeta?: number;
  cliente_id: number;
  numero_card: string;
  fecha_vencimiento: string;
  franquicia?: string;
  estado?: "ACTIVO" | "INACTIVO";
  cupo_total: number;
  cupo_disponible: number;
  cupo_utilizado: number;
  fecha_creacion?: Date;
}

export class TarjetaModel {

  /** Crear Tarjeta */
  static async create(data: ITarjeta) {
    const franquicia = detectarFranquicia(data.numero_card);

    const [result]: any = await db.query(
      `INSERT INTO tarjeta (
        cliente_id, numero_card, fecha_vencimiento, franquicia,
        estado, cupo_total, cupo_disponible, cupo_utilizado
      ) VALUES (?, ?, ?, ?, "ACTIVO", ?, ?, ?)`,
      [
        data.cliente_id,
        data.numero_card,
        data.fecha_vencimiento,
        franquicia,
        data.cupo_total,
        data.cupo_total, // cupo_disponible = total
        0                // cupo_utilizado
      ]
    );

    return this.findById(result.insertId);
  }

  /** Listar todas */
  static async findAll() {
    const [rows] = await db.query("SELECT * FROM tarjeta");
    return rows as ITarjeta[];
  }

  /** Buscar por ID */
  static async findById(id: number) {
    const [rows]: any = await db.query(
      "SELECT * FROM tarjeta WHERE id_tarjeta = ?",
      [id]
    );
    return rows[0] || null;
  }
  static async findByCliente(cliente_id: number) {
  const [rows]: any = await db.query(
    "SELECT * FROM tarjeta WHERE cliente_id = ?",
    [cliente_id]
  );
  return rows;
}


  /** Buscar por número */
  static async findByNumero(numero: string) {
    const [rows]: any = await db.query(
      "SELECT * FROM tarjeta WHERE numero_card = ?",
      [numero]
    );
    return rows[0] || null;
  }

  /** Actualizar solo cupo_total */
  static async updateCupo(id: number, nuevoCupo: number) {
    const tarjeta = await this.findById(id);
    if (!tarjeta) return null;

    const utilizado = tarjeta.cupo_utilizado;
    const nuevoDisponible = Math.max(0, nuevoCupo - utilizado);

    await db.query(
      `UPDATE tarjeta
       SET cupo_total = ?, cupo_disponible = ?, cupo_utilizado = ?
       WHERE id_tarjeta = ?`,
      [nuevoCupo, nuevoDisponible, nuevoCupo - nuevoDisponible, id]
    );

    return this.findById(id);
  }

  /** Eliminación lógica */
  static async deleteLogical(id: number) {
    await db.query(
      `UPDATE tarjeta SET estado = "INACTIVO"
       WHERE id_tarjeta = ?`,
      [id]
    );
    return this.findById(id);
  }
}
