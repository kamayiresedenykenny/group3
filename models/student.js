import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Student = sequelize.define(
  "Student",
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

    phone: {
      type: DataTypes.STRING(50)
    },

    fieldOfStudy: {
      type: DataTypes.STRING(200)
    },

    cv: {
      type: DataTypes.STRING(500)
    },

    schoolId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: "students",
    timestamps: true
  }
);

export default Student;