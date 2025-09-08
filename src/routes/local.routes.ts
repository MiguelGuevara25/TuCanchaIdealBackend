import { Router } from "express";
import { LocalController } from "../controllers/local.controller";

const router = Router();

router.get("/", LocalController.getAllLocales);

export default router;
