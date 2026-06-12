const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    bookReturned: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);