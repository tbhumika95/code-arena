const express = require("express");
const router = express.Router();
const { getLeaderboard } = require("../controllers/leaderboard.controller");

// Public route
router.get("/", getLeaderboard);

module.exports = router;
