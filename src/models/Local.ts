import { DataTypes } from "sequelize";
import { sequelize } from "../config/db";

const Locales = sequelize.define(
  "Locales",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    direccion: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    distrito: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    provincia: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    estado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "Locales",
    timestamps: true,
  }
);

export default Locales;
