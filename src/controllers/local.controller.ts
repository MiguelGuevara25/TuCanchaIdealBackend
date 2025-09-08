import type { Request, Response } from "express";
import Locales from "../models/Local";

export class LocalController {
  static getAllLocales = async (req: Request, res: Response) => {
    try {
      const locales = await Locales.findAll();
      res.json(locales);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al obtener los locales" });
    }
  };
}
