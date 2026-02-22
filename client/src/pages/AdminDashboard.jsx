import { useState } from "react";
import { createProblem } from "../api/problemService";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const AdminDashboard = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        difficulty: "Easy",
        tags: "",
        constraints: "",
        sampleInput: "",
        sampleOutput: "",
        testCases: [{ input: "", expectedOutput: "", isHidden: false }],
    });
    const [message, setMessage] = useState({ type: "", text: "" });
    const [loading, setLoading] = useState(false);

    // Redirect non-admin users
    if (!user || user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTestCaseChange = (index, field, value) => {
        const updated = [...formData.testCases];
        updated[index][field] = field === "isHidden" ? value === "true" : value;
        setFormData({ ...formData, testCases: updated });
    };

    const addTestCase = () => {
        setFormData({
            ...formData,
            testCases: [...formData.testCases, { input: "", expectedOutput: "", isHidden: false }],
        });
    };

    const removeTestCase = (index) => {
        const updated = formData.testCases.filter((_, i) => i !== index);
        setFormData({ ...formData, testCases: updated });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: "", text: "" });

        try {
            const payload = {
                ...formData,
                tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
            };
            await createProblem(payload);
            setMessage({ type: "success", text: "✅ Problem created successfully!" });
            setFormData({
                title: "",
                description: "",
                difficulty: "Easy",
                tags: "",
                constraints: "",
                sampleInput: "",
                sampleOutput: "",
                testCases: [{ input: "", expectedOutput: "", isHidden: false }],
            });
        } catch (err) {
            setMessage({ type: "error", text: err.response?.data?.message || "Failed to create problem" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h1>🛠️ Admin Dashboard</h1>
                <p>Create and manage coding problems</p>
            </div>

            <div className="admin-card">
                <h2>Create New Problem</h2>

                {message.text && (
                    <div className={`alert ${message.type === "success" ? "alert-success" : "alert-error"}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="title">Title</label>
                            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="difficulty">Difficulty</label>
                            <select id="difficulty" name="difficulty" value={formData.difficulty} onChange={handleChange}>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="5" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="tags">Tags (comma-separated)</label>
                        <input type="text" id="tags" name="tags" value={formData.tags} onChange={handleChange} placeholder="Array, Two Pointers, Hash Map" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="constraints">Constraints</label>
                        <textarea id="constraints" name="constraints" value={formData.constraints} onChange={handleChange} rows="2" />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="sampleInput">Sample Input</label>
                            <textarea id="sampleInput" name="sampleInput" value={formData.sampleInput} onChange={handleChange} rows="3" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="sampleOutput">Sample Output</label>
                            <textarea id="sampleOutput" name="sampleOutput" value={formData.sampleOutput} onChange={handleChange} rows="3" />
                        </div>
                    </div>

                    {/* Test Cases */}
                    <div className="test-cases-section">
                        <div className="test-cases-header">
                            <h3>Test Cases</h3>
                            <button type="button" onClick={addTestCase} className="btn btn-outline btn-sm">
                                + Add Test Case
                            </button>
                        </div>

                        {formData.testCases.map((tc, index) => (
                            <div key={index} className="test-case-row">
                                <div className="form-group">
                                    <label>Input</label>
                                    <textarea value={tc.input} onChange={(e) => handleTestCaseChange(index, "input", e.target.value)} rows="2" />
                                </div>
                                <div className="form-group">
                                    <label>Expected Output</label>
                                    <textarea value={tc.expectedOutput} onChange={(e) => handleTestCaseChange(index, "expectedOutput", e.target.value)} rows="2" />
                                </div>
                                <div className="form-group tc-options">
                                    <label>
                                        <input type="checkbox" checked={tc.isHidden} onChange={(e) => handleTestCaseChange(index, "isHidden", e.target.checked ? "true" : "false")} />
                                        Hidden
                                    </label>
                                    {formData.testCases.length > 1 && (
                                        <button type="button" onClick={() => removeTestCase(index)} className="btn btn-danger btn-sm">
                                            Remove
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? "Creating..." : "Create Problem"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;
