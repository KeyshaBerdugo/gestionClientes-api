import { Request, Response } from "express";
import { ClienteModel } from "../models/cliente";
import { TarjetaModel } from "../models/tarjeta";

export class ClienteController {
  static async crearCliente(req: Request, res: Response) {
    try {
      const { identificacion, nombre_completo, email } = req.body;

      if (!identificacion || !nombre_completo) {
        return res.status(400).json({ message: "Faltan campos obligatorios" });
      }

      const existente = await ClienteModel.findByIdentificacion(identificacion);
      if (existente) {
        return res.status(409).json({ message: "La identificación ya existe" });
      }

      const nuevo = await ClienteModel.create({
        identificacion,
        nombre_completo,
        email,
      });

      return res.status(201).json(nuevo);

    } catch (error) {
      return res.status(500).json({ message: "Error interno", error });
    }
  }

  static async listarClientes(req: Request, res: Response) {
    try {
      const clientes = await ClienteModel.findAll();

  
      for (let cliente of clientes) {
        const tarjetas = await TarjetaModel.findByCliente(cliente.id_cliente!);
        (cliente as any).tarjetas = tarjetas;
      }

      return res.status(200).json(clientes);

    } catch (error) {
      return res.status(500).json({ message: "Error listando clientes", error });
    }
  }
  static async actualizarCliente(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nombre_completo, email } = req.body;

      const actualizado = await ClienteModel.update(Number(id), { nombre_completo, email });
      return res.json(actualizado);

    } catch (error) {
      return res.status(500).json({ message: "Error actualizando cliente", error });
    }
  }

  static async eliminarCliente(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const eliminado = await ClienteModel.deleteLogical(Number(id));
      return res.json(eliminado);

    } catch (error) {
      return res.status(500).json({ message: "Error eliminando", error });
    }
  }
}
