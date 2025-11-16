import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import clienteRoutes from "./routes/clienteRoutes";
import tarjetaRoutes from "./routes/tarjetaRoutes";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/clientes", clienteRoutes);
app.use("/api/tarjetas", tarjetaRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto", PORT);
});
