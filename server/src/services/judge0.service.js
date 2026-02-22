const axios = require("axios");

// Language ID mapping for Judge0
const LANGUAGE_IDS = {
    cpp: 54,       // C++ (GCC 9.2.0)
    c: 50,         // C (GCC 9.2.0)
    python: 71,    // Python (3.8.1)
    java: 62,      // Java (OpenJDK 13.0.1)
    javascript: 63, // JavaScript (Node.js 12.14.0)
};

/**
 * Submit code to Judge0 API for execution
 * @param {string} sourceCode - The source code to execute
 * @param {string} language - Programming language (cpp, c, python, java, javascript)
 * @param {string} stdin - Standard input for the program
 * @returns {object} - { stdout, stderr, status, time, memory }
 */
const submitToJudge0 = async (sourceCode, language, stdin = "") => {
    const languageId = LANGUAGE_IDS[language];

    if (!languageId) {
        throw new Error(`Unsupported language: ${language}`);
    }

    try {
        // Create a submission
        const submitResponse = await axios.post(
            `${process.env.JUDGE0_API_URL}/submissions?base64_encoded=false&wait=true`,
            {
                source_code: sourceCode,
                language_id: languageId,
                stdin: stdin,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-RapidAPI-Key": process.env.JUDGE0_API_KEY,
                    "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
                },
            }
        );

        const result = submitResponse.data;

        return {
            stdout: result.stdout || null,
            stderr: result.stderr || null,
            compileOutput: result.compile_output || null,
            status: result.status?.description || "Unknown",
            time: result.time || null,
            memory: result.memory || null,
        };
    } catch (error) {
        console.error("Judge0 API error:", error.message);
        throw new Error("Failed to execute code. Please try again later.");
    }
};

/**
 * Run code against multiple test cases
 * @param {string} sourceCode
 * @param {string} language
 * @param {Array} testCases - Array of { input, expectedOutput }
 * @returns {object} - { passed, total, results }
 */
const runTestCases = async (sourceCode, language, testCases) => {
    const results = [];
    let passed = 0;

    for (const testCase of testCases) {
        const result = await submitToJudge0(sourceCode, language, testCase.input);

        const actualOutput = (result.stdout || "").trim();
        const expectedOutput = testCase.expectedOutput.trim();
        const isPassed = actualOutput === expectedOutput;

        if (isPassed) passed++;

        results.push({
            input: testCase.input,
            expectedOutput,
            actualOutput,
            passed: isPassed,
            status: result.status,
            time: result.time,
            memory: result.memory,
            error: result.stderr || result.compileOutput || null,
        });
    }

    return {
        passed,
        total: testCases.length,
        allPassed: passed === testCases.length,
        results,
    };
};

module.exports = { submitToJudge0, runTestCases, LANGUAGE_IDS };
