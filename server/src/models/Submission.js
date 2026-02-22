const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        problem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Problem",
            required: true,
        },
        code: {
            type: String,
            required: [true, "Please add your code"],
        },
        language: {
            type: String,
            required: [true, "Please select a language"],
            enum: ["cpp", "c", "python", "java", "javascript"],
        },
        status: {
            type: String,
            enum: [
                "Pending",
                "Accepted",
                "Wrong Answer",
                "Time Limit Exceeded",
                "Runtime Error",
                "Compilation Error",
            ],
            default: "Pending",
        },
        runtime: {
            type: String,
            default: null,
        },
        memory: {
            type: String,
            default: null,
        },
        output: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);
