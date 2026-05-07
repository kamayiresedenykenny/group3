import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Application = sequelize.define(
  "Application",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "students",
        key: "id"
      },
      onDelete: "CASCADE"
    },

    internshipId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "internships",
        key: "id"
      },
      onDelete: "CASCADE"
    },

    status: {
      type: DataTypes.ENUM("pending", "accepted", "rejected"),
      defaultValue: "pending"
    },

    cv: {
      type: DataTypes.STRING(500)
    },

    coverLetter: {
      type: DataTypes.TEXT
    },

    appliedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    tableName: "applications",
    timestamps: false
  }
);

export default Application;