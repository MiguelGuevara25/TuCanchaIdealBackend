import { Router } from "express";
import { UsuarioController } from "../controllers/usuario.controller";

const router = Router();

router.get("/", UsuarioController.getAllUsuarios);

export default router;
