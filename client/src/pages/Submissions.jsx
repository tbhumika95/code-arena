import { useState, useEffect } from "react";
import { getMySubmissions } from "../api/submissionService";
import { Link } from "react-router-dom";

const statusColors = {
    Accepted: "status-accepted",
    "Wrong Answer": "status-wrong",
    "Time Limit Exceeded": "status-tle",
    "Runtime Error": "status-error",
    "Compilation Error": "status-error",
    Pending: "status-pending",
};

const Submissions = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const { data } = await getMySubmissions();
                setSubmissions(data);
            } catch (err) {
                console.error("Failed to load submissions:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSubmissions();
    }, []);

    if (loading) return <div className="loading">Loading submissions...</div>;

    return (
        <div className="submissions-page">
            <div className="page-header">
                <h1>My Submissions</h1>
                <p>Track all your code submissions and results</p>
            </div>

            {submissions.length === 0 ? (
                <div className="empty-state">
                    <p>No submissions yet. <Link to="/problems">Solve a problem!</Link></p>
                </div>
            ) : (
                <div className="submissions-table-wrapper">
                    <table className="submissions-table">
                        <thead>
                            <tr>
                                <th>Problem</th>
                                <th>Language</th>
                                <th>Status</th>
                                <th>Runtime</th>
                                <th>Submitted</th>
                            </tr>
                        </thead>
                        <tbody>
                            {submissions.map((sub) => (
                                <tr key={sub._id}>
                                    <td>
                                        <Link to={`/problems/${sub.problem?._id}`} className="table-link">
                                            {sub.problem?.title || "Deleted Problem"}
                                        </Link>
                                    </td>
                                    <td className="lang-badge">{sub.language}</td>
                                    <td>
                                        <span className={`status-badge ${statusColors[sub.status]}`}>
                                            {sub.status}
                                        </span>
                                    </td>
                                    <td>{sub.runtime ? `${sub.runtime}s` : "—"}</td>
                                    <td>{new Date(sub.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Submissions;
