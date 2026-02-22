import { useState, useEffect } from "react";
import { getLeaderboard } from "../api/leaderboardService";

const Leaderboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const { data } = await getLeaderboard();
                setUsers(data);
            } catch (err) {
                console.error("Failed to load leaderboard:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    const getRankEmoji = (rank) => {
        if (rank === 1) return "🥇";
        if (rank === 2) return "🥈";
        if (rank === 3) return "🥉";
        return `#${rank}`;
    };

    if (loading) return <div className="loading">Loading leaderboard...</div>;

    return (
        <div className="leaderboard-page">
            <div className="page-header">
                <h1>🏆 Leaderboard</h1>
                <p>Top problem solvers on CodeArena</p>
            </div>

            {users.length === 0 ? (
                <div className="empty-state">
                    <p>No rankings yet. Be the first to solve a problem!</p>
                </div>
            ) : (
                <div className="leaderboard-list">
                    {users.map((user) => (
                        <div
                            key={user._id}
                            className={`leaderboard-card ${user.rank <= 3 ? "top-three" : ""}`}
                        >
                            <div className="rank">{getRankEmoji(user.rank)}</div>
                            <div className="user-info">
                                <h3>{user.name}</h3>
                                <p>{user.solvedCount} problems solved</p>
                            </div>
                            <div className="solved-badge">{user.solvedCount}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Leaderboard;
