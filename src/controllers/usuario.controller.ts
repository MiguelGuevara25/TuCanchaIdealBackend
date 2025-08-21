import type { Request, Response } from "express";
import Usuarios from "../models/Usuario";

export class UsuarioController {
  static getAllUsuarios = async (req: Request, res: Response) => {
    try {
      const usuarios = await Usuarios.findAll();
      res.json(usuarios);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al obtener los usuarios" });
    }
  };
}
