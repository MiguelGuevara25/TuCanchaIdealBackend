import type { Request, Response } from "express";
import Roles from "../models/Rol";

export class RolController {
  static getAllRoles = async (req: Request, res: Response) => {
    try {
      const roles = await Roles.findAll();
      res.json(roles);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al obtener los roles" });
    }
  };
}
