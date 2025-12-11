const { Board, Medium, Class, AcademicYear, Book } = require("../model");

exports.getAllBoards = async (req, res) => {
  try {
    const boards = await Board.findAll();
    res.json(boards);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllMediums = async (req, res) => {
  try {
    const mediums = await Medium.findAll();
    res.json(mediums);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllClasses = async (req, res) => {
  try {
    const classes = await Class.findAll();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllYears = async (req, res) => {
  try {
    const years = await AcademicYear.findAll();
    res.json(years);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.seedData = async (req, res) => {
  try {
    const boardCount = await Board.count();
    if (boardCount === 0) {
      await Board.bulkCreate([
        { name: "CBSE" },
        { name: "ICSE" },
        { name: "State Board" },
      ]);
    }

    const mediumCount = await Medium.count();
    if (mediumCount === 0) {
      await Medium.bulkCreate([
        { name: "English" },
        { name: "Hindi" },
        { name: "Gujarati" },
      ]);
    }

    const classCount = await Class.count();
    if (classCount === 0) {
      const classes = Array.from({ length: 12 }, (_, i) => ({
        name: `Class ${i + 1}`,
      }));
      await Class.bulkCreate(classes);
    }

    const yearCount = await AcademicYear.count();
    if (yearCount === 0) {
      await AcademicYear.bulkCreate([
        { name: "2024-2025" },
        { name: "2025-2026" },
      ]);
    }

    const bookCount = await Book.count();
    if (bookCount === 0) {
      await Book.bulkCreate([
        { book_name: "Maths Magic", subject: "Maths", publisher: "NCERT" },
        { book_name: "Marigold", subject: "English", publisher: "NCERT" },
        {
          book_name: "Science Connect",
          subject: "Science",
          publisher: "Oxford",
        },
        {
          book_name: "History of World",
          subject: "Social Science",
          publisher: "Cambridge",
        },
      ]);
    }

    res.json({ message: "Seed data created successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
