const {
  BookSet,
  BookSetItem,
  Book,
  Board,
  Medium,
  Class,
  AcademicYear,
} = require("../model");

exports.createBookSet = async (req, res) => {
  try {
    const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

    const newSet = await BookSet.create({
      board_id,
      medium_id,
      class_id,
      year_id,
      set_name,
    });

    if (books && books.length > 0) {
      const bookItems = books.map((book) => ({
        book_set_id: newSet.id,
        book_id: book.book_id,
        quantity: book.quantity,
      }));
      await BookSetItem.bulkCreate(bookItems);
    }

    res.status(201).json({ message: "Book Set created successfully", data: newSet });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating Book Set", error: error.message });
  }
};

exports.getAllBookSets = async (req, res) => {
  try {
    const { board_id, medium_id, class_id, year_id } = req.query;
    const whereClause = {};

    if (board_id) whereClause.board_id = board_id;
    if (medium_id) whereClause.medium_id = medium_id;
    if (class_id) whereClause.class_id = class_id;
    if (year_id) whereClause.year_id = year_id;

    const bookSets = await BookSet.findAll({
      where: whereClause,
      include: [
        { model: Board, attributes: ["name"] },
        { model: Medium, attributes: ["name"] },
        { model: Class, attributes: ["name"] },
        { model: AcademicYear, attributes: ["name"] },
        {
          model: Book,
          through: { attributes: ["quantity"] },
        },
      ],
    });

    res.status(200).json(bookSets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching Book Sets", error: error.message });
  }
};

exports.updateBookSet = async (req, res) => {
  try {
    const { id } = req.params;
    const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

    const bookSet = await BookSet.findByPk(id);
    if (!bookSet) {
      return res.status(404).json({ message: "Book Set not found" });
    }

    await bookSet.update({
      board_id,
      medium_id,
      class_id,
      year_id,
      set_name,
    });

    if (books) {
      await BookSetItem.destroy({ where: { book_set_id: id } });

      if (books.length > 0) {
        const bookItems = books.map((book) => ({
          book_set_id: id,
          book_id: book.book_id,
          quantity: book.quantity,
        }));
        await BookSetItem.bulkCreate(bookItems);
      }
    }

    res.status(200).json({ message: "Book Set updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating Book Set", error: error.message });
  }
};

exports.deleteBookSet = async (req, res) => {
  try {
    const { id } = req.params;
    const bookSet = await BookSet.findByPk(id);

    if (!bookSet) {
      return res.status(404).json({ message: "Book Set not found" });
    }

    await BookSetItem.destroy({ where: { book_set_id: id } });
    await bookSet.destroy();

    res.status(200).json({ message: "Book Set deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting Book Set", error: error.message });
  }
};

exports.getBookSetById = async (req, res) => {
  try {
    const { id } = req.params;
    const bookSet = await BookSet.findByPk(id, {
      include: [
        { model: Board },
        { model: Medium },
        { model: Class },
        { model: AcademicYear },
        {
          model: Book,
          through: { attributes: ["quantity"] },
        },
      ],
    });

    if (!bookSet) {
      return res.status(404).json({ message: "Book Set not found" });
    }

    res.status(200).json(bookSet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching Book Set", error: error.message });
  }
};
