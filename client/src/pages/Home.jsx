import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-glow"></div>
                <div className="hero-content">
                    <h1 className="hero-title">
                        Master Coding with
                        <span className="gradient-text"> CodeArena</span>
                    </h1>
                    <p className="hero-subtitle">
                        Solve challenging problems, submit your code, get instant results,
                        and climb the leaderboard. Your journey to becoming a better
                        programmer starts here.
                    </p>
                    <div className="hero-actions">
                        {user ? (
                            <Link to="/problems" className="btn btn-primary btn-lg">
                                🚀 Start Solving
                            </Link>
                        ) : (
                            <>
                                <Link to="/register" className="btn btn-primary btn-lg">
                                    Get Started Free
                                </Link>
                                <Link to="/problems" className="btn btn-outline btn-lg">
                                    Browse Problems
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <h2 className="section-title">Why CodeArena?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🧩</div>
                        <h3>Curated Problems</h3>
                        <p>
                            Practice with problems ranging from Easy to Hard across multiple
                            topics and data structures.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Instant Execution</h3>
                        <p>
                            Submit code in C++, Python, Java, JavaScript, or C and get instant
                            results powered by Judge0.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🏆</div>
                        <h3>Leaderboard</h3>
                        <p>
                            Compete with other developers. Track your progress and climb the
                            global rankings.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h3>Submission History</h3>
                        <p>
                            Review all your past submissions, see what worked, and learn from
                            your mistakes.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
