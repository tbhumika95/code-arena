const asyncHandler = require("express-async-handler");
const User = require("../models/User");

// @desc    Get leaderboard (users ranked by problems solved)
// @route   GET /api/leaderboard
// @access  Public
const getLeaderboard = asyncHandler(async (req, res) => {
    const users = await User.find({ role: "user" })
        .select("name solvedProblems createdAt")
        .populate("solvedProblems", "title difficulty")
        .sort({ "solvedProblems.length": -1 });

    // Sort by number of solved problems (descending)
    const ranked = users
        .map((user) => ({
            _id: user._id,
            name: user.name,
            solvedCount: user.solvedProblems.length,
            solvedProblems: user.solvedProblems,
            joinedAt: user.createdAt,
        }))
        .sort((a, b) => b.solvedCount - a.solvedCount);

    // Add rank
    ranked.forEach((user, index) => {
        user.rank = index + 1;
    });

    res.json(ranked);
});

module.exports = { getLeaderboard };
