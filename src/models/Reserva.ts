import { DataTypes } from "sequelize";
import { sequelize } from "../config/db";

const Reservas = sequelize.define(
  "Reservas",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    fecha_reserva: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    hora_inicio: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    hora_fin: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    estado: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: true,
    },

    precio_total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: "Reservas",
    timestamps: true,
  }
);

export default Reservas;
