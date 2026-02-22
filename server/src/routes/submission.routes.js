const express = require("express");
const router = express.Router();
const { submitCode, getMySubmissions, getSubmission } = require("../controllers/submission.controller");
const { protect } = require("../middleware/auth.middleware");

// All submission routes require authentication
router.post("/", protect, submitCode);
router.get("/", protect, getMySubmissions);
router.get("/:id", protect, getSubmission);

module.exports = router;
