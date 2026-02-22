const express = require("express");
const router = express.Router();
const {
    getProblems,
    getProblem,
    createProblem,
    updateProblem,
    deleteProblem,
} = require("../controllers/problem.controller");
const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");

// Public routes
router.get("/", getProblems);
router.get("/:id", getProblem);

// Admin-only routes
router.post("/", protect, authorize("admin"), createProblem);
router.put("/:id", protect, authorize("admin"), updateProblem);
router.delete("/:id", protect, authorize("admin"), deleteProblem);

module.exports = router;
