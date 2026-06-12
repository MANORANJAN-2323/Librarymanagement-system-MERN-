const Notification = require("../models/Notification");

const addNotification = async (req, res) => {
  try {
    const { bookReturned } = req.body;

    if (!bookReturned) {
      return res.status(400).json({
        success: false,
        message: "Book returned field is required",
      });
    }

    const newNotification = new Notification({
      bookReturned,
    });

    await newNotification.save();

    res.status(201).json({
      success: true,
      message: "Book returned notification saved successfully",
      data: newNotification,
    });
  } catch (error) {
    console.error("Notification Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = { addNotification, getNotifications };