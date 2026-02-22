const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema({
    input: { type: String, required: true },
    expectedOutput: { type: String, required: true },
    isHidden: { type: Boolean, default: false }, // Hidden test cases not shown to users
});

const problemSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please add a title"],
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            required: [true, "Please add a description"],
        },
        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: [true, "Please add a difficulty level"],
        },
        tags: [
            {
                type: String,
                trim: true,
            },
        ],
        constraints: {
            type: String,
            default: "",
        },
        sampleInput: {
            type: String,
            default: "",
        },
        sampleOutput: {
            type: String,
            default: "",
        },
        testCases: [testCaseSchema],
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        totalSubmissions: { type: Number, default: 0 },
        acceptedSubmissions: { type: Number, default: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Problem", problemSchema);
