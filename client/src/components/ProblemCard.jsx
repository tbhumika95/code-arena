import { Link } from "react-router-dom";

const difficultyColors = {
    Easy: "badge-easy",
    Medium: "badge-medium",
    Hard: "badge-hard",
};

const ProblemCard = ({ problem }) => {
    const acceptRate =
        problem.totalSubmissions > 0
            ? ((problem.acceptedSubmissions / problem.totalSubmissions) * 100).toFixed(1)
            : "N/A";

    return (
        <Link to={`/problems/${problem._id}`} className="problem-card">
            <div className="problem-card-header">
                <h3 className="problem-title">{problem.title}</h3>
                <span className={`badge ${difficultyColors[problem.difficulty]}`}>
                    {problem.difficulty}
                </span>
            </div>
            <div className="problem-card-meta">
                <div className="problem-tags">
                    {problem.tags?.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                    ))}
                </div>
                <div className="problem-stats">
                    <span>📊 {acceptRate}% acceptance</span>
                    <span>📝 {problem.totalSubmissions} submissions</span>
                </div>
            </div>
        </Link>
    );
};

export default ProblemCard;
