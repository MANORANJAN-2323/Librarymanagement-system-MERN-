const express = require("express");
const router = express.Router();

const {
  addFeedback,
  getAllFeedbacks,
} = require("../controllers/feedbackController");

router.post("/add", addFeedback);
router.get("/", getAllFeedbacks);

module.exports = router;