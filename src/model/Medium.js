const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const Medium = sequelize.define(
  "Medium",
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
    tableName: "mediums",
  }
);

module.exports = Medium;
