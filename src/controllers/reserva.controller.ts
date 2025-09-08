import type { Request, Response } from "express";
import Reservas from "../models/Reserva";

export class ReservaController {
  static getAllReservas = async (req: Request, res: Response) => {
    try {
      const reservas = await Reservas.findAll();
      res.json(reservas);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al obtener las reservas" });
    }
  };
}
