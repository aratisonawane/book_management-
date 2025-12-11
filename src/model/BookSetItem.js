const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const BookSetItem = sequelize.define(
  "BookSetItem",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    quantity: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
  },
  {
    timestamps: false,
    tableName: "book_set_items",
  }
);

module.exports = BookSetItem;
