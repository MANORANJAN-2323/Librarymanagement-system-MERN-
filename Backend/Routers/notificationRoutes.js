const express = require("express");
const router = express.Router();

const {
  addNotification,
  getNotifications,
} = require("../controllers/notificationController");

router.post("/add", addNotification);
router.get("/", getNotifications);

module.exports = router;