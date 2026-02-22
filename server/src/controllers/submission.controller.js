const asyncHandler = require("express-async-handler");
const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const User = require("../models/User");
const { runTestCases } = require("../services/judge0.service");

// @desc    Submit code for a problem
// @route   POST /api/submissions
// @access  Private
const submitCode = asyncHandler(async (req, res) => {
    const { problemId, code, language } = req.body;

    // Find the problem
    const problem = await Problem.findById(problemId);
    if (!problem) {
        res.status(404);
        throw new Error("Problem not found");
    }

    // Create submission record
    const submission = await Submission.create({
        user: req.user._id,
        problem: problemId,
        code,
        language,
        status: "Pending",
    });

    try {
        // Run code against test cases via Judge0
        const result = await runTestCases(code, language, problem.testCases);

        // Update submission with results
        submission.status = result.allPassed ? "Accepted" : "Wrong Answer";
        submission.runtime = result.results[0]?.time || null;
        submission.memory = result.results[0]?.memory || null;

        // Check for errors
        const errorResult = result.results.find((r) => r.error);
        if (errorResult) {
            if (errorResult.status === "Compilation Error") {
                submission.status = "Compilation Error";
            } else if (errorResult.status === "Time Limit Exceeded") {
                submission.status = "Time Limit Exceeded";
            } else if (errorResult.error) {
                submission.status = "Runtime Error";
            }
        }

        await submission.save();

        // Update problem stats
        problem.totalSubmissions += 1;
        if (result.allPassed) {
            problem.acceptedSubmissions += 1;

            // Add to user's solved problems (if not already solved)
            await User.findByIdAndUpdate(req.user._id, {
                $addToSet: { solvedProblems: problemId },
            });
        }
        await problem.save();

        res.status(201).json({
            submission,
            testResults: result,
        });
    } catch (error) {
        submission.status = "Runtime Error";
        submission.output = error.message;
        await submission.save();

        res.status(201).json({
            submission,
            testResults: null,
            error: error.message,
        });
    }
});

// @desc    Get user's submissions (history)
// @route   GET /api/submissions
// @access  Private
const getMySubmissions = asyncHandler(async (req, res) => {
    const { problemId } = req.query;
    const filter = { user: req.user._id };

    if (problemId) filter.problem = problemId;

    const submissions = await Submission.find(filter)
        .populate("problem", "title difficulty")
        .sort({ createdAt: -1 });

    res.json(submissions);
});

// @desc    Get a single submission
// @route   GET /api/submissions/:id
// @access  Private
const getSubmission = asyncHandler(async (req, res) => {
    const submission = await Submission.findById(req.params.id).populate("problem", "title difficulty");

    if (!submission) {
        res.status(404);
        throw new Error("Submission not found");
    }

    // Only allow owner or admin to view
    if (submission.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
        res.status(403);
        throw new Error("Not authorized to view this submission");
    }

    res.json(submission);
});

module.exports = { submitCode, getMySubmissions, getSubmission };
