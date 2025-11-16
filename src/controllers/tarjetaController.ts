import { Request, Response } from "express";
import { TarjetaModel } from "../models/tarjeta";
import { ClienteModel } from "../models/cliente";
import detectarFranquicia from "../utils/franquicia";

export class TarjetaController {

  /** Crear Tarjeta */
  static async crearTarjeta(req: Request, res: Response) {
    try {
      const { cliente_id, numero_card, fecha_vencimiento, cupo_total } = req.body;

      if (!cliente_id || !numero_card || !fecha_vencimiento || !cupo_total) {
        return res.status(400).json({ message: "Faltan datos obligatorios" });
      }

      // Validar cliente
      const cliente = await ClienteModel.findById(cliente_id);
      if (!cliente) {
        return res.status(404).json({ message: "Cliente no encontrado" });
      }

      // Validar duplicado
      const duplicada = await TarjetaModel.findByNumero(numero_card);
      if (duplicada) {
        return res.status(409).json({ message: "La tarjeta ya existe" });
      }

      // Validar fecha mm/yyyy
      if (!/^(0[1-9]|1[0-2])\/\d{4}$/.test(fecha_vencimiento)) {
        return res.status(400).json({ message: "Formato fecha inválido (MM/YYYY)" });
      }

  
      const nueva = await TarjetaModel.create({
        cliente_id,
        numero_card,
        fecha_vencimiento,
        cupo_total,
        cupo_disponible: cupo_total,
        cupo_utilizado: 0
      });

      return res.status(201).json(nueva);

    } catch (error) {
      return res.status(500).json({ message: "Error creando tarjeta", error });
    }
  }

  /** Listar todas */
  static async listarTarjetas(req: Request, res: Response) {
    try {
      const tarjetas = await TarjetaModel.findAll();
      return res.json(tarjetas);

    } catch (error) {
      return res.status(500).json({ message: "Error listando tarjetas", error });
    }
  }

  /** Actualizar cupo */
  static async actualizarCupo(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { cupo_total } = req.body;

      if (!cupo_total) {
        return res.status(400).json({ message: "Cupo total requerido" });
      }

      const tarjeta = await TarjetaModel.updateCupo(Number(id), Number(cupo_total));

      if (!tarjeta) {
        return res.status(404).json({ message: "Tarjeta no encontrada" });
      }

      return res.json(tarjeta);

    } catch (error) {
      return res.status(500).json({ message: "Error actualizando cupo", error });
    }
  }

  /** Eliminación*/
  static async eliminarTarjeta(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const tarjeta = await TarjetaModel.deleteLogical(Number(id));

      if (!tarjeta) {
        return res.status(404).json({ message: "Tarjeta no encontrada" });
      }

      return res.json(tarjeta);

    } catch (error) {
      return res.status(500).json({ message: "Error eliminando tarjeta", error });
    }
  }
}
