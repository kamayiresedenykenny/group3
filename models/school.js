import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const School = sequelize.define(
  "School",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },

    location: {
      type: DataTypes.STRING(200)
    },

    contactEmail: {
      type: DataTypes.STRING(200),
      validate: {
        isEmail: true
      }
    }
  },
  {
    tableName: "schools",
    timestamps: true
  }
);

export default School;