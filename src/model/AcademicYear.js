const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const AcademicYear = sequelize.define(
  "AcademicYear",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: "academic_years",
  }
);

module.exports = AcademicYear;
