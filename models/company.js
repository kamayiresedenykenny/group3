import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Company = sequelize.define(
  "Company",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },

    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },

    description: {
      type: DataTypes.TEXT
    },

    location: {
      type: DataTypes.STRING(200)
    },

    isApproved: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    tableName: "companies",
    timestamps: true
  }
);

export default Company;