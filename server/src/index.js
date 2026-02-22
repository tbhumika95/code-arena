const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { errorHandler } = require("./middleware/error.middleware");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// --------------- Middleware ---------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// --------------- Routes ---------------
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/problems", require("./routes/problem.routes"));
app.use("/api/submissions", require("./routes/submission.routes"));
app.use("/api/leaderboard", require("./routes/leaderboard.routes"));

// Health check
app.get("/", (req, res) => {
  res.json({ message: "🚀 Online Judge API is running" });
});

// --------------- Error Handler ---------------
app.use(errorHandler);

// --------------- Start Server ---------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
