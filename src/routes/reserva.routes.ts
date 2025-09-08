import { Router } from "express";
import { ReservaController } from "../controllers/reserva.controller";

const router = Router();

router.get("/", ReservaController.getAllReservas);

export default router;
