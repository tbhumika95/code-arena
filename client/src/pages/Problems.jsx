import { useState, useEffect } from "react";
import { getProblems } from "../api/problemService";
import ProblemCard from "../components/ProblemCard";

const Problems = () => {
    const [problems, setProblems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ difficulty: "", search: "" });

    useEffect(() => {
        fetchProblems();
    }, [filter.difficulty]);

    const fetchProblems = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filter.difficulty) params.difficulty = filter.difficulty;
            if (filter.search) params.search = filter.search;

            const { data } = await getProblems(params);
            setProblems(data);
        } catch (err) {
            console.error("Failed to load problems:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProblems();
    };

    return (
        <div className="problems-page">
            <div className="page-header">
                <h1>Problems</h1>
                <p>Choose a problem, write your solution, and submit!</p>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="🔍 Search problems..."
                        value={filter.search}
                        onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                        className="search-input"
                    />
                    <button type="submit" className="btn btn-primary btn-sm">Search</button>
                </form>

                <div className="difficulty-filters">
                    {["", "Easy", "Medium", "Hard"].map((d) => (
                        <button
                            key={d}
                            onClick={() => setFilter({ ...filter, difficulty: d })}
                            className={`filter-btn ${filter.difficulty === d ? "active" : ""}`}
                        >
                            {d || "All"}
                        </button>
                    ))}
                </div>
            </div>

            {/* Problem List */}
            {loading ? (
                <div className="loading">Loading problems...</div>
            ) : problems.length === 0 ? (
                <div className="empty-state">
                    <p>No problems found. Check back later!</p>
                </div>
            ) : (
                <div className="problems-list">
                    {problems.map((problem) => (
                        <ProblemCard key={problem._id} problem={problem} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Problems;
