import { Router } from "express";
import { TarjetaController } from "../controllers/tarjetaController";

const router = Router();

router.post("/", TarjetaController.crearTarjeta);
router.get("/", TarjetaController.listarTarjetas);
router.put("/:id/cupo", TarjetaController.actualizarCupo);
router.delete("/:id", TarjetaController.eliminarTarjeta);

export default router;
