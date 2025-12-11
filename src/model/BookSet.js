const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const BookSet = sequelize.define(
  "BookSet",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    set_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    tableName: "book_sets",
  }
);

module.exports = BookSet;
