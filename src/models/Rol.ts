import { DataTypes } from "sequelize";
import { sequelize } from "../config/db";

const Roles = sequelize.define(
  "Roles",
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

    descripcion: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "Roles",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["nombre"],
      },
    ],
  }
);

export default Roles;
