import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProblem } from "../api/problemService";
import { submitCode } from "../api/submissionService";
import CodeEditor from "../components/CodeEditor";
import { useAuth } from "../context/AuthContext";

const ProblemDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [problem, setProblem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [code, setCode] = useState("");
    const [language, setLanguage] = useState("cpp");
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const fetchProblem = async () => {
            try {
                const { data } = await getProblem(id);
                setProblem(data);
            } catch (err) {
                console.error("Failed to load problem:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProblem();
    }, [id]);

    const handleSubmit = async () => {
        if (!user) {
            alert("Please login to submit code");
            return;
        }
        setSubmitting(true);
        setResult(null);
        try {
            const { data } = await submitCode({
                problemId: id,
                code,
                language,
            });
            setResult(data);
        } catch (err) {
            setResult({ error: err.response?.data?.message || "Submission failed" });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="loading">Loading problem...</div>;
    if (!problem) return <div className="empty-state">Problem not found</div>;

    const difficultyClass = {
        Easy: "badge-easy",
        Medium: "badge-medium",
        Hard: "badge-hard",
    };

    return (
        <div className="problem-detail-page">
            <div className="problem-detail-layout">
                {/* Left: Problem Description */}
                <div className="problem-description">
                    <div className="problem-detail-header">
                        <h1>{problem.title}</h1>
                        <span className={`badge ${difficultyClass[problem.difficulty]}`}>
                            {problem.difficulty}
                        </span>
                    </div>

                    <div className="problem-body">
                        <p>{problem.description}</p>

                        {problem.constraints && (
                            <div className="problem-section">
                                <h3>Constraints</h3>
                                <pre>{problem.constraints}</pre>
                            </div>
                        )}

                        {problem.sampleInput && (
                            <div className="problem-section">
                                <h3>Sample Input</h3>
                                <pre className="code-block">{problem.sampleInput}</pre>
                            </div>
                        )}

                        {problem.sampleOutput && (
                            <div className="problem-section">
                                <h3>Sample Output</h3>
                                <pre className="code-block">{problem.sampleOutput}</pre>
                            </div>
                        )}

                        {problem.tags?.length > 0 && (
                            <div className="problem-tags">
                                {problem.tags.map((tag, i) => (
                                    <span key={i} className="tag">{tag}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Code Editor */}
                <div className="problem-editor">
                    <CodeEditor
                        code={code}
                        setCode={setCode}
                        language={language}
                        setLanguage={setLanguage}
                        onSubmit={handleSubmit}
                        loading={submitting}
                    />

                    {/* Results */}
                    {result && (
                        <div className={`submission-result ${result.submission?.status === "Accepted" ? "result-accepted" : "result-failed"}`}>
                            {result.error ? (
                                <p className="result-error">❌ {result.error}</p>
                            ) : (
                                <>
                                    <h3>
                                        {result.submission?.status === "Accepted" ? "✅" : "❌"}{" "}
                                        {result.submission?.status}
                                    </h3>
                                    {result.testResults && (
                                        <p>
                                            Passed: {result.testResults.passed} / {result.testResults.total} test cases
                                        </p>
                                    )}
                                    {result.submission?.runtime && (
                                        <p>Runtime: {result.submission.runtime}s</p>
                                    )}
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProblemDetail;
