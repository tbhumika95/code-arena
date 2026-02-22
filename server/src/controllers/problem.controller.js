const asyncHandler = require("express-async-handler");
const Problem = require("../models/Problem");

// @desc    Get all problems
// @route   GET /api/problems
// @access  Public
const getProblems = asyncHandler(async (req, res) => {
    const { difficulty, tag, search } = req.query;
    const filter = {};

    if (difficulty) filter.difficulty = difficulty;
    if (tag) filter.tags = { $in: [tag] };
    if (search) filter.title = { $regex: search, $options: "i" };

    const problems = await Problem.find(filter)
        .select("title difficulty tags totalSubmissions acceptedSubmissions createdAt")
        .sort({ createdAt: -1 });

    res.json(problems);
});

// @desc    Get single problem by ID
// @route   GET /api/problems/:id
// @access  Public
const getProblem = asyncHandler(async (req, res) => {
    const problem = await Problem.findById(req.params.id).populate("createdBy", "name");

    if (!problem) {
        res.status(404);
        throw new Error("Problem not found");
    }

    // Hide hidden test cases from non-admin users
    if (!req.user || req.user.role !== "admin") {
        problem.testCases = problem.testCases.filter((tc) => !tc.isHidden);
    }

    res.json(problem);
});

// @desc    Create a new problem
// @route   POST /api/problems
// @access  Admin
const createProblem = asyncHandler(async (req, res) => {
    const { title, description, difficulty, tags, constraints, sampleInput, sampleOutput, testCases } = req.body;

    const problem = await Problem.create({
        title,
        description,
        difficulty,
        tags,
        constraints,
        sampleInput,
        sampleOutput,
        testCases,
        createdBy: req.user._id,
    });

    res.status(201).json(problem);
});

// @desc    Update a problem
// @route   PUT /api/problems/:id
// @access  Admin
const updateProblem = asyncHandler(async (req, res) => {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
        res.status(404);
        throw new Error("Problem not found");
    }

    const updated = await Problem.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    res.json(updated);
});

// @desc    Delete a problem
// @route   DELETE /api/problems/:id
// @access  Admin
const deleteProblem = asyncHandler(async (req, res) => {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
        res.status(404);
        throw new Error("Problem not found");
    }

    await problem.deleteOne();
    res.json({ message: "Problem removed" });
});

module.exports = { getProblems, getProblem, createProblem, updateProblem, deleteProblem };
