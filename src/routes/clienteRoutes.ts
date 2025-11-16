import { Router } from "express";
import { ClienteController } from "../controllers/clienteController";

const router = Router();

router.post("/", ClienteController.crearCliente);
router.get("/", ClienteController.listarClientes);
router.put("/:id", ClienteController.actualizarCliente);
router.delete("/:id", ClienteController.eliminarCliente);

export default router;
