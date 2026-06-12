const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/Db");
const bookRoutes = require("./Routers/bookRoutes");
const feedbackRoutes = require("./Routers/feedbackRoutes");
const contactRoutes = require("./Routers/contactRoutes");
const notificationRoutes = require("./routers/notificationRoutes");

dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/books", bookRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/notification", notificationRoutes);




// Test Route
app.get("/", (req, res) => {
  res.send("Library API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});