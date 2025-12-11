const sequelize = require("../../config/db");
const Board = require("./Board");
const Medium = require("./Medium");
const Class = require("./Class");
const AcademicYear = require("./AcademicYear");
const Book = require("./Book");
const BookSet = require("./BookSet");
const BookSetItem = require("./BookSetItem");

BookSet.belongsTo(Board, { foreignKey: "board_id" });
Board.hasMany(BookSet, { foreignKey: "board_id" });

BookSet.belongsTo(Medium, { foreignKey: "medium_id" });
Medium.hasMany(BookSet, { foreignKey: "medium_id" });

BookSet.belongsTo(Class, { foreignKey: "class_id" });
Class.hasMany(BookSet, { foreignKey: "class_id" });

BookSet.belongsTo(AcademicYear, { foreignKey: "year_id" });
AcademicYear.hasMany(BookSet, { foreignKey: "year_id" });

BookSet.belongsToMany(Book, {
  through: BookSetItem,
  foreignKey: "book_set_id",
});
Book.belongsToMany(BookSet, { through: BookSetItem, foreignKey: "book_id" });

BookSet.hasMany(BookSetItem, { foreignKey: "book_set_id" });
BookSetItem.belongsTo(BookSet, { foreignKey: "book_set_id" });

Book.hasMany(BookSetItem, { foreignKey: "book_id" });
BookSetItem.belongsTo(Book, { foreignKey: "book_id" });

module.exports = {
  sequelize,
  Board,
  Medium,
  Class,
  AcademicYear,
  Book,
  BookSet,
  BookSetItem,
};
