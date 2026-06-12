const express = require("express");
const router = express.Router();

const { addBook, getAllBooks, searchBooks } = require("../controllers/bookController");

router.post("/add", addBook);
router.get("/search", searchBooks);
router.get("/", getAllBooks);

module.exports = router;