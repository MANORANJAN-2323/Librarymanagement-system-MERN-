const express = require("express");
const router = express.Router();

const {
  addContact,
  getAllContacts,
} = require("../controllers/contactController");

router.post("/add", addContact);
router.get("/", getAllContacts);

module.exports = router;