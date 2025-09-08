import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import rolRoutes from "./routes/rol.routes";
import localRoutes from "./routes/local.routes";
import usuarioRoutes from "./routes/usuario.routes";
import reservaRoutes from "./routes/reserva.routes";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.use("/api/roles", rolRoutes);
app.use("/api/locales", localRoutes);
app.use("/api/canchas", usuarioRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/reservas", reservaRoutes);

export default app;
