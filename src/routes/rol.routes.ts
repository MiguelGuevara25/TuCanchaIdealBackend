import { Router } from "express";
import { RolController } from "../controllers/rol.controller";

const router = Router();

router.get("/", RolController.getAllRoles);

export default router;
