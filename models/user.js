import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    role: {
      type: DataTypes.ENUM("admin", "student", "company"),
      allowNull: false
    },

    email: {
      type: DataTypes.STRING(200),
      allowNull: false,
      unique: true
    },

    password: {
      type: DataTypes.STRING(250),
      allowNull: false
    },

    name: {
      type: DataTypes.STRING(200),
      allowNull: true
    },

    // optional references
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },

    companyId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  },
  {
    tableName: "users",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: false
  }
);

export default User;