const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const Board = sequelize.define(
  "Board",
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
    tableName: "boards",
  }
);

module.exports = Board;
