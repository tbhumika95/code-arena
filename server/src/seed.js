/**
 * Seed script — Adds sample problems + an admin user to the database.
 * Run:  node src/seed.js
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Problem = require("./models/Problem");

dotenv.config();

const sampleProblems = [
    {
        title: "Two Sum",
        description:
            "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
        difficulty: "Easy",
        tags: ["Array", "Hash Map"],
        constraints: "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9",
        sampleInput: "nums = [2,7,11,15], target = 9",
        sampleOutput: "[0,1]",
        testCases: [
            { input: "4\n2 7 11 15\n9", expectedOutput: "0 1", isHidden: false },
            { input: "3\n3 2 4\n6", expectedOutput: "1 2", isHidden: false },
            { input: "2\n3 3\n6", expectedOutput: "0 1", isHidden: true },
        ],
    },
    {
        title: "Reverse String",
        description:
            "Write a function that reverses a string. The input string is given as an array of characters.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.",
        difficulty: "Easy",
        tags: ["String", "Two Pointers"],
        constraints: '1 <= s.length <= 10^5\ns[i] is a printable ASCII character.',
        sampleInput: 'hello',
        sampleOutput: 'olleh',
        testCases: [
            { input: "hello", expectedOutput: "olleh", isHidden: false },
            { input: "Hannah", expectedOutput: "hannaH", isHidden: false },
            { input: "a", expectedOutput: "a", isHidden: true },
        ],
    },
    {
        title: "Valid Parentheses",
        description:
            "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
        difficulty: "Easy",
        tags: ["Stack", "String"],
        constraints: "1 <= s.length <= 10^4\ns consists of parentheses only '()[]{}'.",
        sampleInput: "()",
        sampleOutput: "true",
        testCases: [
            { input: "()", expectedOutput: "true", isHidden: false },
            { input: "()[]{}", expectedOutput: "true", isHidden: false },
            { input: "(]", expectedOutput: "false", isHidden: false },
            { input: "([)]", expectedOutput: "false", isHidden: true },
        ],
    },
    {
        title: "Longest Substring Without Repeating Characters",
        description:
            "Given a string s, find the length of the longest substring without repeating characters.",
        difficulty: "Medium",
        tags: ["String", "Sliding Window", "Hash Map"],
        constraints: "0 <= s.length <= 5 * 10^4\ns consists of English letters, digits, symbols and spaces.",
        sampleInput: "abcabcbb",
        sampleOutput: "3",
        testCases: [
            { input: "abcabcbb", expectedOutput: "3", isHidden: false },
            { input: "bbbbb", expectedOutput: "1", isHidden: false },
            { input: "pwwkew", expectedOutput: "3", isHidden: true },
        ],
    },
    {
        title: "Merge Two Sorted Lists",
        description:
            "You are given the heads of two sorted linked lists list1 and list2.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.",
        difficulty: "Easy",
        tags: ["Linked List", "Recursion"],
        constraints: "The number of nodes in both lists is in the range [0, 50].\n-100 <= Node.val <= 100",
        sampleInput: "list1 = [1,2,4], list2 = [1,3,4]",
        sampleOutput: "[1,1,2,3,4,4]",
        testCases: [
            { input: "1 2 4\n1 3 4", expectedOutput: "1 1 2 3 4 4", isHidden: false },
            { input: "\n0", expectedOutput: "0", isHidden: false },
            { input: "\n", expectedOutput: "", isHidden: true },
        ],
    },
    {
        title: "Container With Most Water",
        description:
            "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.",
        difficulty: "Medium",
        tags: ["Array", "Two Pointers", "Greedy"],
        constraints: "n == height.length\n2 <= n <= 10^5\n0 <= height[i] <= 10^4",
        sampleInput: "height = [1,8,6,2,5,4,8,3,7]",
        sampleOutput: "49",
        testCases: [
            { input: "9\n1 8 6 2 5 4 8 3 7", expectedOutput: "49", isHidden: false },
            { input: "2\n1 1", expectedOutput: "1", isHidden: false },
        ],
    },
    {
        title: "Trapping Rain Water",
        description:
            "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
        difficulty: "Hard",
        tags: ["Array", "Two Pointers", "Stack", "Dynamic Programming"],
        constraints: "n == height.length\n1 <= n <= 2 * 10^4\n0 <= height[i] <= 10^5",
        sampleInput: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        sampleOutput: "6",
        testCases: [
            { input: "12\n0 1 0 2 1 0 1 3 2 1 2 1", expectedOutput: "6", isHidden: false },
            { input: "6\n4 2 0 3 2 5", expectedOutput: "9", isHidden: false },
        ],
    },
    {
        title: "Median of Two Sorted Arrays",
        description:
            "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).",
        difficulty: "Hard",
        tags: ["Array", "Binary Search", "Divide and Conquer"],
        constraints: "nums1.length == m\nnums2.length == n\n0 <= m <= 1000\n0 <= n <= 1000\n1 <= m + n <= 2000",
        sampleInput: "nums1 = [1,3], nums2 = [2]",
        sampleOutput: "2.0",
        testCases: [
            { input: "1 3\n2", expectedOutput: "2.0", isHidden: false },
            { input: "1 2\n3 4", expectedOutput: "2.5", isHidden: false },
        ],
    },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Connected to MongoDB");

        // Create admin user (if not exists)
        let admin = await User.findOne({ email: "admin@codearena.com" });
        if (!admin) {
            admin = await User.create({
                name: "Admin",
                email: "admin@codearena.com",
                password: "admin123",
                role: "admin",
            });
            console.log("✅ Admin user created (admin@codearena.com / admin123)");
        } else {
            console.log("ℹ️  Admin user already exists");
        }

        // Seed problems
        const existingCount = await Problem.countDocuments();
        if (existingCount > 0) {
            console.log(`ℹ️  ${existingCount} problems already exist. Skipping seed.`);
        } else {
            const problemsWithAdmin = sampleProblems.map((p) => ({
                ...p,
                createdBy: admin._id,
            }));
            await Problem.insertMany(problemsWithAdmin);
            console.log(`✅ ${sampleProblems.length} sample problems seeded`);
        }

        console.log("\n🎉 Seed complete!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seed error:", error.message);
        process.exit(1);
    }
};

seedDB();
