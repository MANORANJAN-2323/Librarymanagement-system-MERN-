const Book = require("../models/Book");

const addBook = async (req, res) => {
  try {
    const { title, author, category } = req.body;

    if (!title || !author || !category) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newBook = new Book({
      title,
      author,
      category,
    });

    await newBook.save();

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: newBook,
    });
  } catch (error) {
    console.error("Add Book Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    console.error("Get Books Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
const searchBooks = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const books = await Book.find({
      title: { $regex: query, $options: "i" },
    });

    res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    console.error("Search Books Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = { addBook, getAllBooks, searchBooks };