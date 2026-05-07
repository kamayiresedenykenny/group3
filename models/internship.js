import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Internship = sequelize.define(
  "Internship",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    title: {
      type: DataTypes.STRING(200),
      allowNull: false
    },

    description: {
      type: DataTypes.TEXT
    },

    requirements: {
      type: DataTypes.TEXT
    },

    location: {
      type: DataTypes.STRING(200)
    },

    duration: {
      type: DataTypes.STRING(100)
    },

    deadline: {
      type: DataTypes.DATE
    },

    status: {
      type: DataTypes.ENUM("active", "closed"),
      defaultValue: "active"
    },

    companyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "companies",
        key: "id"
      },
      onDelete: "CASCADE"
    }
  },
  {
    tableName: "internships",
    timestamps: true
  }
);

export default Internship;